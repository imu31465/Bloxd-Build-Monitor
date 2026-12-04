# Changed — Bundle Modifications Report (Part 171 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `171 / 235` (**429** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 170](part-170.md) · [Part 172 →](part-172.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (5915 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 5234. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35960` → after: `L35349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35349) · [Before (L35960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35960)

```diff
-         if (null !== uF.amount && uF.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${uF.name} with amount ${uF.amount}`).stack), AF;
+         if (null !== bs.amount && bs.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${bs.name} with amount ${bs.amount}`).stack), Ys;
```

#### 5235. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35970` → after: `L35359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35359) · [Before (L35970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35970)

```diff
-                 console.error(new Error(`moveItemIntoIdxs found item ${FF.name} with amount ${FF.amount}`).stack);
+                 console.error(new Error(`moveItemIntoIdxs found item ${ss.name} with amount ${ss.amount}`).stack);
```

#### 5236. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35974` → after: `L35363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35363) · [Before (L35974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35974)

```diff
-               if (FF.amount + rF <= sF.g.maxItemStackSize) return FF.amount += rF, uF.amount -= rF, uF.amount <= 0 && (this.setItemAtIdx(IF, null), uF.amount < 0 && !(this.inCreative && !this.uc && IF >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
+               if (ss.amount + zs <= as.f.maxItemStackSize) return ss.amount += zs, bs.amount -= zs, bs.amount <= 0 && (this.setItemAtIdx(qs, null), bs.amount < 0 && !(this.inCreative && !this.BM && qs >= this.playerInventory.numSlots) && console.error(new Error("Moved too much it … [truncated]
```

#### 5237. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35978-L35979` → after: `L35367-L35368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35367-L35368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35367-L35368) · [Before (L35978-L35979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35978-L35979)

```diff
-               if (FF.amount < sF.g.maxItemStackSize) {
-                 const cF = sF.g.maxItemStackSize - FF.amount;
+               if (ss.amount < as.f.maxItemStackSize) {
+                 const Ms = as.f.maxItemStackSize - ss.amount;
```

#### 5238. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35991-L35992` → after: `L35380-L35381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35380-L35381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35380-L35381) · [Before (L35991-L35992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35991-L35992)

```diff
-             attributes: (0, iF.e)(uF.attributes)
-           }), uF.amount -= rF, uF.amount <= 0 && (this.setItemAtIdx(IF, null), uF.amount < 0 && !(this.inCreative && !this.uc && IF >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${rF} ${uF.name} from slot ${IF} that had ${FF} ${u … [truncated]
+             attributes: (0, gs.f)(bs.attributes)
+           }), bs.amount -= zs, bs.amount <= 0 && (this.setItemAtIdx(qs, null), bs.amount < 0 && !(this.inCreative && !this.BM && qs >= this.playerInventory.numSlots) && console.error(new Error(`Moved too much item: tried to move ${zs} ${bs.name} from slot ${qs} that had ${ss} ${b … [truncated]
```

#### 5239. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L35997` → after: `L35386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35386) · [Before (L35997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L35997)

```diff
-         return this.update(), null === oF ? AF : {
+         return this.update(), null === Fs ? Ys : {
```

#### 5240. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36003` → after: `L35392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35392) · [Before (L36003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36003)

```diff
-         const IF = this.playerInventory.numSlots + (this.uc ? this.uc.numSlots : 0);
+         const qs = this.playerInventory.numSlots + (this.BM ? this.BM.numSlots : 0);
```

#### 5241. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36008` → after: `L35397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35397) · [Before (L36008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36008)

```diff
-       setItemSlot(FF, cF, IF, sF) {
+       setItemSlot(ss, Ms, qs, as) {
```

#### 5242. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36010` → after: `L35399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35399) · [Before (L36010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36010)

```diff
-           if (this.uc) this.uc.setItemSlot(FF - this.playerInventory.numSlots, cF, IF, sF);
+           if (this.BM) this.BM.setItemSlot(ss - this.playerInventory.numSlots, Ms, qs, as);
```

#### 5243. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36014-L36016` → after: `L35403-L35405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35403-L35405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35403-L35405) · [Before (L36014-L36016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36014-L36016)

```diff
-           if ("Air" !== cF && (0, oF.Mb)(cF) !== KF.e[AF]) throw new Error(`Attempting to put invalid item ${cF} ${IF} ${sF} \t\t\t\t\tinto armour inven slot idx ${FF}`);
-           this.playerInventory.setItemSlot(FF, cF, IF, sF)
-         } else this.playerInventory.setItemSlot(FF, cF, IF, sF);
+           if ("Air" !== Ms && (0, Fs.Tb)(Ms) !== Ps.e[Ys]) throw new Error(`Attempting to put invalid item ${Ms} ${qs} ${as} \t\t\t\t\tinto armour inven slot idx ${ss}`);
+           this.playerInventory.setItemSlot(ss, Ms, qs, as)
+         } else this.playerInventory.setItemSlot(ss, Ms, qs, as);
```

#### 5244. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36020-L36021` → after: `L35409-L35410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35409-L35410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35409-L35410) · [Before (L36020-L36021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36020-L36021)

```diff
-         if (cF && null !== cF.amount && (cF.amount < 0 || cF.amount > sF.g.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${FF} with invalid amount ${cF.amount}. Slot will be set to null instead`).stack), cF = null), FF >= this.playerInventory.numSlots) {
-           if (this.uc) this.uc.items[FF - this.playerInventory.numSlots] = cF;
+         if (Ms && null !== Ms.amount && (Ms.amount < 0 || Ms.amount > as.f.maxItemStackSize) && (console.error(new Error(`Tried to setItemAtIdx ${ss} with invalid amount ${Ms.amount}. Slot will be set to null instead`).stack), Ms = null), ss >= this.playerInventory.numSlots) {
+           if (this.BM) this.BM.items[ss - this.playerInventory.numSlots] = Ms;
```

#### 5245. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36024` → after: `L35413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35413) · [Before (L36024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36024)

```diff
-           const sF = FF - this.playerInventory.numSlots + KF.e.length;
+           const as = ss - this.playerInventory.numSlots + Ps.e.length;
```

#### 5246. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36026` → after: `L35415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35415) · [Before (L36026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36026)

```diff
-           if (cF && (0, oF.Mb)(cF.name) !== KF.e[sF]) throw new Error(`Attempting to put invalid item ${null===(IF=cF)||void 0===IF?void 0:IF.name} ${null===(AF=cF)||void 0===AF?void 0:AF.amount} ${JSON.stringify(null!==(uF=null===(iF=cF)||void 0===iF?void 0:iF.attributes)&&void  … [truncated]
+           if (Ms && (0, Fs.Tb)(Ms.name) !== Ps.e[as]) throw new Error(`Attempting to put invalid item ${null===(qs=Ms)||void 0===qs?void 0:qs.name} ${null===(Ys=Ms)||void 0===Ys?void 0:Ys.amount} ${JSON.stringify(null!==(bs=null===(gs=Ms)||void 0===gs?void 0:gs.attributes)&&void  … [truncated]
```

#### 5247. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36032` → after: `L35421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35421) · [Before (L36032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36032)

```diff
-           if (this.uc) return this.uc.items[FF - this.playerInventory.numSlots];
+           if (this.BM) return this.BM.items[ss - this.playerInventory.numSlots];
```

#### 5248. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36034-L36036` → after: `L35423-L35425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35423-L35425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35423-L35425) · [Before (L36034-L36036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36034-L36036)

```diff
-             const cF = AF.c[FF - this.playerInventory.numSlots],
-               IF = this.Nk.bloxd.getItemTypeObj(cF);
-             if (!IF) throw new Error(`item ${cF} defined in creativeItems but not elsewhere`);
+             const Ms = Ys.b[ss - this.playerInventory.numSlots],
+               qs = this.Wd.bloxd.getItemTypeObj(Ms);
+             if (!qs) throw new Error(`item ${Ms} defined in creativeItems but not elsewhere`);
```

#### 5249. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36044` → after: `L35433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35433) · [Before (L36044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36044)

```diff
-           return this.Nk.mz(`Attempting to get item in high idx ${FF} when not in chest or creative`, new Error(`Attempting to get item in high idx ${FF} when not in chest or creative`)), null
+           return this.Wd.kO(`Attempting to get item in high idx ${ss} when not in chest or creative`, new Error(`Attempting to get item in high idx ${ss} when not in chest or creative`)), null
```

#### 5250. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36054` → after: `L35443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35443) · [Before (L36054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36054)

```diff
-         this.playerInventory.update(!0), null === (FF = this.uc) || void 0 === FF || FF.update(!0)
+         this.playerInventory.update(!0), null === (ss = this.BM) || void 0 === ss || ss.update(!0)
```

#### 5251. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36067` → after: `L35456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35456) · [Before (L36067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36067)

```diff
-         this.uc && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.uc) && (this.uc.holdUpdates(), this.chestsWithUpdatesHeld.add(this.uc))
+         this.BM && this.chestsWithUpdatesHeld && !this.chestsWithUpdatesHeld.has(this.BM) && (this.BM.holdUpdates(), this.chestsWithUpdatesHeld.add(this.BM))
```

#### 5252. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36071-L36075` → after: `L35460-L35464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35460-L35464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35460-L35464) · [Before (L36071-L36075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36071-L36075)

```diff
-           Ac: this.playerInventory.stringify(),
-           uc: this.uc ? this.uc.stringify() : null,
-           bc: this.bc,
-           oc: JSON.stringify(this.oc),
-           rc: this.uc ? this.uc.numSlots : null
+           oM: this.playerInventory.stringify(),
+           BM: this.BM ? this.BM.stringify() : null,
+           OM: this.OM,
+           JM: JSON.stringify(this.JM),
+           iM: this.BM ? this.BM.numSlots : null
```

#### 5253. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36080-L36084` → after: `L35469-L35473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35469-L35473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35469-L35473) · [Before (L36080-L36084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36080-L36084)

```diff
-           Ac: cF,
-           uc: IF,
-           bc: KF,
-           oc: sF,
-           rc: AF
+           oM: Ms,
+           BM: qs,
+           OM: Ps,
+           JM: as,
+           iM: Ys
```

#### 5254. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36086` → after: `L35475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35475) · [Before (L36086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36086)

```diff
-         this.playerInventory.loadFromString(cF), IF ? (this.loadOpenChestFromStr(IF, null !== AF && void 0 !== AF ? AF : uF.j), this.bc = KF || null, this.oc = JSON.parse(sF) || null) : (this.uc = null, this.bc = null, this.oc = null)
+         this.playerInventory.loadFromString(Ms), qs ? (this.loadOpenChestFromStr(qs, null !== Ys && void 0 !== Ys ? Ys : bs.j), this.OM = Ps || null, this.JM = JSON.parse(as) || null) : (this.BM = null, this.OM = null, this.JM = null)
```

#### 5255. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36090` → after: `L35479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35479) · [Before (L36090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36090)

```diff
-         return this.uc = (0, iF.l)(this.Nk, this.playerInventory.state.TE, (FF => {
+         return this.BM = (0, gs.k)(this.Wd, this.playerInventory.state.KV, (ss => {
```

#### 5256. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36093` → after: `L35482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35482) · [Before (L36093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36093)

```diff
-         }), cF), this.holdChestUpdates(), this.uc.loadFromString(FF), this.uc
+         }), Ms), this.holdChestUpdates(), this.BM.loadFromString(ss), this.BM
```

#### 5257. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36097` → after: `L35486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35486) · [Before (L36097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36097)

```diff
-   41462: (FF, cF, IF) => {
+   41514: (ss, Ms, qs) => {
```

#### 5258. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36101-L36102` → after: `L35489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35489) · [Before (L36101-L36102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36101-L36102)

```diff
-       d: () => QF,
-       g: () => rF,
+       f: () => Bs,
```

#### 5259. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36104-L36105` → after: `L35491-L35494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35491-L35494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35491-L35494) · [Before (L36104-L36105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36104-L36105)

```diff
-       i: () => GF,
-       m: () => uF
+       l: () => zs,
+       p: () => ds,
+       r: () => Xs,
+       u: () => bs
```

#### 5260. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36107-L36109` → after: `L35496-L35498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35496-L35498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35496-L35498) · [Before (L36107-L36109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36107-L36109)

```diff
-     var KF = IF(2240),
-       sF = IF(5006),
-       AF = IF(3444);
+     var Ps = qs(2326),
+       as = qs(5035),
+       Ys = qs(3482);
```

#### 5261. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36125-L36126` → after: `L35514-L35515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R35514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L35514-L35515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L35514-L35515) · [Before (L36125-L36126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36125-L36126)

```diff
-         numTexturesInAtlas: sF.b,
-         textureOffsets: AF.b,
+         numTexturesInAtlas: as.d,
+         textureOffsets: Ys.d,
```

#### 5262. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36802` → after: `L36191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36191) · [Before (L36802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36802)

```diff
-   41471: (FF, cF, IF) => {
+   41520: (ss, Ms, qs) => {
```

#### 5263. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36804` → after: `L36193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36193) · [Before (L36804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36804)

```diff
-       c: () => AF,
+       e: () => Ys,
```

#### 5264. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36807-L36808` → after: `L36196-L36197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36196-L36197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36196-L36197) · [Before (L36807-L36808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36807-L36808)

```diff
-     var KF = IF(879),
-       sF = IF(40643);
+     var Ps = qs(902),
+       as = qs(40692);
```

#### 5265. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36822-L36823` → after: `L36211-L36212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36211-L36212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36211-L36212) · [Before (L36822-L36823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36822-L36823)

```diff
-         Cu: .5,
-         MsF: !1
+         Wb: .5,
+         sYs: !1
```

#### 5266. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36836-L36837` → after: `L36225-L36226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36225-L36226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36225-L36226) · [Before (L36836-L36837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36836-L36837)

```diff
-         Cu: .5,
-         MsF: !1
+         Wb: .5,
+         sYs: !1
```

#### 5267. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36841-L36842` → after: `L36230-L36231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36230-L36231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36230-L36231) · [Before (L36841-L36842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36841-L36842)

```diff
-           width: KF.g.fJ,
-           height: KF.g.MJ
+           width: Ps.f.oi,
+           height: Ps.f.Bi
```

#### 5268. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36845-L36846` → after: `L36234-L36235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36234-L36235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36234-L36235) · [Before (L36845-L36846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36845-L36846)

```diff
-           width: KF.g.fJ + .4,
-           height: KF.g.MJ + .6
+           width: Ps.f.oi + .4,
+           height: Ps.f.Bi + .6
```

#### 5269. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36848-L36851` → after: `L36237-L36240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36237-L36240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36237-L36240) · [Before (L36848-L36851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36848-L36851)

```diff
-         eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
-         rideHeight: KF.g.MJ - .3,
-         Cu: .5,
-         MsF: !1
+         eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
+         rideHeight: Ps.f.Bi - .3,
+         Wb: .5,
+         sYs: !1
```

#### 5270. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36864-L36865` → after: `L36253-L36254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36253-L36254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36253-L36254) · [Before (L36864-L36865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36864-L36865)

```diff
-         Cu: .5,
-         MsF: !1
+         Wb: .5,
+         sYs: !1
```

#### 5271. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36878-L36879` → after: `L36267-L36268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36267-L36268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36267-L36268) · [Before (L36878-L36879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36878-L36879)

```diff
-         Cu: .5,
-         MsF: !1
+         Wb: .5,
+         sYs: !1
```

#### 5272. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36892-L36893` → after: `L36281-L36282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36281-L36282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36281-L36282) · [Before (L36892-L36893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36892-L36893)

```diff
-         Cu: .5,
-         MsF: !1
+         Wb: .5,
+         sYs: !1
```

#### 5273. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36906-L36907` → after: `L36295-L36296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36295-L36296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36295-L36296) · [Before (L36906-L36907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36906-L36907)

```diff
-         Cu: .5,
-         MsF: !1
+         Wb: .5,
+         sYs: !1
```

#### 5274. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36913-L36914` → after: `L36302-L36303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36302-L36303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36302-L36303) · [Before (L36913-L36914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36913-L36914)

```diff
-             width: KF.g.fJ,
-             height: KF.g.MJ
+             width: Ps.f.oi,
+             height: Ps.f.Bi
```

#### 5275. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36917-L36918` → after: `L36306-L36307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36306-L36307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36306-L36307) · [Before (L36917-L36918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36917-L36918)

```diff
-             width: KF.g.fJ + .4,
-             height: KF.g.MJ + .6
+             width: Ps.f.oi + .4,
+             height: Ps.f.Bi + .6
```

#### 5276. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36920-L36923` → after: `L36309-L36312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36309-L36312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36309-L36312) · [Before (L36920-L36923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36920-L36923)

```diff
-           eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
-           rideHeight: KF.g.MJ - .1,
-           Cu: sF.i.Cu,
-           MsF: !0
+           eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
+           rideHeight: Ps.f.Bi - .1,
+           Wb: as.f.Wb,
+           sYs: !0
```

#### 5277. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36939-L36940` → after: `L36328-L36329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36328-L36329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36328-L36329) · [Before (L36939-L36940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36939-L36940)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5278. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36953-L36954` → after: `L36342-L36343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36342-L36343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36342-L36343) · [Before (L36953-L36954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36953-L36954)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5279. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36967-L36968` → after: `L36356-L36357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36356-L36357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36356-L36357) · [Before (L36967-L36968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36967-L36968)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5280. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36981-L36982` → after: `L36370-L36371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36370-L36371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36370-L36371) · [Before (L36981-L36982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36981-L36982)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5281. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L36996-L36997` → after: `L36385-L36386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36385-L36386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36385-L36386) · [Before (L36996-L36997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L36996-L36997)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5282. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37010-L37011` → after: `L36399-L36400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36399-L36400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36399-L36400) · [Before (L37010-L37011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37010-L37011)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5283. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37027-L37028` → after: `L36416-L36417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36416-L36417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36416-L36417) · [Before (L37027-L37028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37027-L37028)

```diff
-             width: KF.g.fJ,
-             height: KF.g.MJ
+             width: Ps.f.oi,
+             height: Ps.f.Bi
```

#### 5284. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37031` → after: `L36420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36420) · [Before (L37031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37031)

```diff
-             width: KF.g.fJ + .4,
+             width: Ps.f.oi + .4,
```

#### 5285. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37036-L37037` → after: `L36425-L36426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36425-L36426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36425-L36426) · [Before (L37036-L37037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37036-L37037)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5286. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37052-L37053` → after: `L36441-L36442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36441-L36442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36441-L36442) · [Before (L37052-L37053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37052-L37053)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5287. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37067-L37068` → after: `L36456-L36457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36456-L36457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36456-L36457) · [Before (L37067-L37068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37067-L37068)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5288. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37082-L37083` → after: `L36471-L36472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36471-L36472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36471-L36472) · [Before (L37082-L37083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37082-L37083)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5289. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37103-L37104` → after: `L36492-L36493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36492-L36493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36492-L36493) · [Before (L37103-L37104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37103-L37104)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5290. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37118-L37119` → after: `L36507-L36508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36507-L36508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36507-L36508) · [Before (L37118-L37119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37118-L37119)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5291. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37132-L37133` → after: `L36521-L36522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36521-L36522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36521-L36522) · [Before (L37132-L37133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37132-L37133)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5292. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37137-L37138` → after: `L36526-L36527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36526-L36527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36526-L36527) · [Before (L37137-L37138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37137-L37138)

```diff
-             width: KF.g.fJ,
-             height: KF.g.MJ
+             width: Ps.f.oi,
+             height: Ps.f.Bi
```

#### 5293. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37141-L37142` → after: `L36530-L36531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36530-L36531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36530-L36531) · [Before (L37141-L37142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37141-L37142)

```diff
-             width: KF.g.fJ + .4,
-             height: KF.g.MJ + .6
+             width: Ps.f.oi + .4,
+             height: Ps.f.Bi + .6
```

#### 5294. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37144-L37147` → after: `L36533-L36536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36533-L36536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36533-L36536) · [Before (L37144-L37147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37144-L37147)

```diff
-           eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
-           rideHeight: KF.g.MJ - .1,
-           Cu: .5,
-           MsF: !1
+           eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
+           rideHeight: Ps.f.Bi - .1,
+           Wb: .5,
+           sYs: !1
```

#### 5295. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37160-L37161` → after: `L36549-L36550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36549-L36550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36549-L36550) · [Before (L37160-L37161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37160-L37161)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5296. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37165-L37166` → after: `L36554-L36555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36554-L36555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36554-L36555) · [Before (L37165-L37166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37165-L37166)

```diff
-             width: KF.g.fJ,
-             height: KF.g.MJ
+             width: Ps.f.oi,
+             height: Ps.f.Bi
```

#### 5297. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37169-L37170` → after: `L36558-L36559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36558-L36559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36558-L36559) · [Before (L37169-L37170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37169-L37170)

```diff
-             width: KF.g.fJ + .4,
-             height: KF.g.MJ + .6
+             width: Ps.f.oi + .4,
+             height: Ps.f.Bi + .6
```

#### 5298. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37172-L37175` → after: `L36561-L36564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36561-L36564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36561-L36564) · [Before (L37172-L37175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37172-L37175)

```diff
-           eyeHeight: KF.g.MJ * KF.g.playerEyeToHeightRatio,
-           rideHeight: KF.g.MJ - .1,
-           Cu: .5,
-           MsF: !1
+           eyeHeight: Ps.f.Bi * Ps.f.playerEyeToHeightRatio,
+           rideHeight: Ps.f.Bi - .1,
+           Wb: .5,
+           sYs: !1
```

#### 5299. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37188-L37189` → after: `L36577-L36578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36577-L36578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36577-L36578) · [Before (L37188-L37189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37188-L37189)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5300. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37202-L37203` → after: `L36591-L36592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36591-L36592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36591-L36592) · [Before (L37202-L37203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37202-L37203)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5301. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37216-L37217` → after: `L36605-L36606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36605-L36606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36605-L36606) · [Before (L37216-L37217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37216-L37217)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5302. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37230-L37231` → after: `L36619-L36620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36619-L36620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36619-L36620) · [Before (L37230-L37231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37230-L37231)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5303. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37244-L37245` → after: `L36633-L36634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36633-L36634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36633-L36634) · [Before (L37244-L37245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37244-L37245)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5304. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37258-L37259` → after: `L36647-L36648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36647-L36648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36647-L36648) · [Before (L37258-L37259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37258-L37259)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5305. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37272-L37273` → after: `L36661-L36662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36661-L36662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36661-L36662) · [Before (L37272-L37273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37272-L37273)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5306. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37286-L37287` → after: `L36675-L36676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36675-L36676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36675-L36676) · [Before (L37286-L37287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37286-L37287)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5307. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37309-L37310` → after: `L36698-L36699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36698-L36699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36698-L36699) · [Before (L37309-L37310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37309-L37310)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5308. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37323-L37324` → after: `L36712-L36713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36712-L36713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36712-L36713) · [Before (L37323-L37324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37323-L37324)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5309. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37337-L37338` → after: `L36726-L36727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36726-L36727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36726-L36727) · [Before (L37337-L37338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37337-L37338)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5310. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37351-L37352` → after: `L36740-L36741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36740-L36741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36740-L36741) · [Before (L37351-L37352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37351-L37352)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5311. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37365-L37366` → after: `L36754-L36755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36754-L36755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36754-L36755) · [Before (L37365-L37366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37365-L37366)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5312. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37380-L37381` → after: `L36769-L36770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36769-L36770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36769-L36770) · [Before (L37380-L37381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37380-L37381)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5313. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37403-L37404` → after: `L36792-L36793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36792-L36793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36792-L36793) · [Before (L37403-L37404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37403-L37404)

```diff
-           Cu: .5,
-           MsF: !1
+           Wb: .5,
+           sYs: !1
```

#### 5314. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37412` → after: `L36801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36801) · [Before (L37412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37412)

```diff
-   40141: (FF, cF, IF) => {
+   40150: (ss, Ms, qs) => {
```

#### 5315. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37414` → after: `L36803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36803) · [Before (L37414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37414)

```diff
-       e: () => sF
+       c: () => as
```

#### 5316. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37436` → after: `L36825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36825) · [Before (L37436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37436)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 5317. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37438` → after: `L36827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36827) · [Before (L37438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37438)

```diff
-       return null !== (cF = uF[FF]) && void 0 !== cF ? cF : null
+       return null !== (Ms = bs[ss]) && void 0 !== Ms ? Ms : null
```

#### 5318. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37504` → after: `L36893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36893) · [Before (L37504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37504)

```diff
-         children: sF
+         children: as
```

#### 5319. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37506-L37507` → after: `L36895-L36896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36895-L36896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36895-L36896) · [Before (L37506-L37507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37506-L37507)

```diff
-       if (KF && (cF[IF] = KF), sF)
-         for (const AF of sF) bF(AF, cF)
+       if (Ps && (Ms[qs] = Ps), as)
+         for (const Ys of as) vs(Ys, Ms)
```

#### 5320. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37510` → after: `L36899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36899) · [Before (L37510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37510)

```diff
-   41459: (FF, cF, IF) => {
+   41510: (ss, Ms, qs) => {
```

#### 5321. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L37512` → after: `L36901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R36901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L36901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L36901) · [Before (L37512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L37512)

```diff
-       c: () => sF
+       e: () => as
```

#### 5322. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38294` → after: `L37683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37683) · [Before (L38294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38294)

```diff
-     function sF(FF, cF) {
+     function as(ss, Ms) {
```

#### 5323. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38298` → after: `L37687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37687) · [Before (L38298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38298)

```diff
-   41118: (FF, cF, IF) => {
+   41181: (ss, Ms, qs) => {
```

#### 5324. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38300` → after: `L37689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37689) · [Before (L38300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38300)

```diff
-       b: () => KF
+       e: () => Ps
```

#### 5325. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38304` → after: `L37693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37693) · [Before (L38304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38304)

```diff
-   40662: (FF, cF, IF) => {
+   40707: (ss, Ms, qs) => {
```

#### 5326. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38306-L38308` → after: `L37695-L37697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37695-L37697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37695-L37697) · [Before (L38306-L38308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38306-L38308)

```diff
-       e: () => bF,
-       i: () => EF,
-       m: () => OF
+       b: () => vs,
+       c: () => rs,
+       d: () => Rs
```

#### 5327. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38310-L38311` → after: `L37699-L37700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37699-L37700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37699-L37700) · [Before (L38310-L38311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38310-L38311)

```diff
-     var KF = IF(879),
-       sF = IF(11284),
+     var Ps = qs(902),
+       as = qs(11282),
```

#### 5328. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38313` → after: `L37702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37702) · [Before (L38313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38313)

```diff
-       uF = IF(40666),
+       bs = qs(40716),
```

#### 5329. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38318-L38319` → after: `L37707-L37708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37707-L37708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37707-L37708) · [Before (L38318-L38319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38318-L38319)

```diff
-       return (0, uF.i)((KF => {
-         const sF = cF(),
+       return (0, bs.l)((Ps => {
+         const as = Ms(),
```

#### 5330. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38321` → after: `L37710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37710) · [Before (L38321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38321)

```diff
-         return KF === AF.dD.P_(AF.lN) ? function(FF, cF) {
+         return Ps === Ys.pE.j_(Ys.iN) ? function(ss, Ms) {
```

#### 5331. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38325` → after: `L37714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37714) · [Before (L38325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38325)

```diff
-             if (!FF.bFF(cF[0], cF[1], cF[2])) return !0
+             if (!ss.Oss(Ms[0], Ms[1], Ms[2])) return !0
```

#### 5332. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38328` → after: `L37717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37717) · [Before (L38328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38328)

```diff
-         }(sF, KF) : (IF[0] = Math.floor((KF.Hk.base[0] + KF.Hk.max[0]) / 2), IF[1] = Math.floor(KF.Hk.base[1]), IF[2] = Math.floor((KF.Hk.base[2] + KF.Hk.max[2]) / 2), sF.gFF(IF, IF), !sF.bFF(IF[0], IF[1], IF[2]))
+         }(as, Ps) : (qs[0] = Math.floor((Ps.Od.base[0] + Ps.Od.max[0]) / 2), qs[1] = Math.floor(Ps.Od.base[1]), qs[2] = Math.floor((Ps.Od.base[2] + Ps.Od.max[2]) / 2), as.FMs(qs, qs), !as.Oss(qs[0], qs[1], qs[2]))
```

#### 5333. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38333-L38336` → after: `L37722-L37725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37722-L37725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37722-L37725) · [Before (L38333-L38336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38333-L38336)

```diff
-       GF = [...iF.dd.map((FF => sF.g[FF].id)), sF.g.Vines.id, sF.g["Maple Trapdoor"].id, sF.g["Pine Trapdoor"].id, sF.g["Plum Trapdoor"].id, sF.g["Cedar Trapdoor"].id, sF.g["Aspen Trapdoor"].id, sF.g["Jungle Trapdoor"].id, sF.g["Palm Trapdoor"].id, sF.g["Pear Trapdoor"].id, sF.g[ … [truncated]
-       kF = [sF.g.Cobweb.id, sF.g.Net.id],
-       QF = [sF.g["Fat Brown Mushroom"].id, sF.g["Fat Red Mushroom"].id],
-       YF = Object.keys(sF.g).filter((FF => sF.g[FF].HQ)).map((FF => sF.g[FF].id)),
+       Xs = [...gs.jd.map((ss => as.i[ss].id)), as.i.Vines.id, as.i["Maple Trapdoor"].id, as.i["Pine Trapdoor"].id, as.i["Plum Trapdoor"].id, as.i["Cedar Trapdoor"].id, as.i["Aspen Trapdoor"].id, as.i["Jungle Trapdoor"].id, as.i["Palm Trapdoor"].id, as.i["Pear Trapdoor"].id, as.i[ … [truncated]
+       ds = [as.i.Cobweb.id, as.i.Net.id],
+       os = [as.i["Fat Brown Mushroom"].id, as.i["Fat Red Mushroom"].id],
+       Bs = Object.keys(as.i).filter((ss => as.i[ss].Eo)).map((ss => as.i[ss].id)),
```

#### 5334. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38339-L38341` → after: `L37728-L37730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37728-L37730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37728-L37730) · [Before (L38339-L38341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38339-L38341)

```diff
-     for (const [Ic, Kc] of Object.entries(AF.gc)) {
-       const FF = sF.g[Ic];
-       if (!FF) throw new Error(`Jump pad "${Ic}" not found in blockMetadata`);
+     for (const [aM, YM] of Object.entries(Ys.Wb)) {
+       const ss = as.i[aM];
+       if (!ss) throw new Error(`Jump pad "${aM}" not found in blockMetadata`);
```

#### 5335. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38349-L38350` → after: `L37738-L37739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37738-L37739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37738-L37739) · [Before (L38349-L38350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38349-L38350)

```diff
-     for (const Ic of Object.keys(sF.g)) {
-       const FF = sF.g[Ic],
+     for (const aM of Object.keys(as.i)) {
+       const ss = as.i[aM],
```

#### 5336. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38354-L38355` → after: `L37743-L37744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37743-L37744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37743-L37744) · [Before (L38354-L38355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38354-L38355)

```diff
-       let IF = FF.aB ? 0 : 1;
-       for (let KF = 4; FF.aB && KF < FF.aB.length; KF += 6) IF = Math.max(IF, FF.aB[KF]);
+       let qs = ss.ZJ ? 0 : 1;
+       for (let Ps = 4; ss.ZJ && Ps < ss.ZJ.length; Ps += 6) qs = Math.max(qs, ss.ZJ[Ps]);
```

#### 5337. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38360` → after: `L37749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37749) · [Before (L38360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38360)

```diff
-       return FF[FF.bounceable = 1] = "bounceable", FF[FF.wallClimbable = 2] = "wallClimbable", FF[FF.ceilingClimbable = 4] = "ceilingClimbable", FF[FF.cobweb = 8] = "cobweb", FF[FF.HQ = 16] = "HQ", FF[FF.jumpPad = 32] = "jumpPad", FF[FF.conveyor = 64] = "conveyor", FF
+       return ss[ss.bounceable = 1] = "bounceable", ss[ss.wallClimbable = 2] = "wallClimbable", ss[ss.ceilingClimbable = 4] = "ceilingClimbable", ss[ss.cobweb = 8] = "cobweb", ss[ss.Eo = 16] = "Eo", ss[ss.jumpPad = 32] = "jumpPad", ss[ss.conveyor = 64] = "conveyor", ss
```

#### 5338. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38362` → after: `L37751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37751) · [Before (L38362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38362)

```diff
-     const MF = (0, iF.hb)(sF.g, (FF => {
+     const Es = (0, gs.eb)(as.i, (ss => {
```

#### 5339. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38365` → after: `L37754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37754) · [Before (L38365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38365)

```diff
-       return QF.includes(FF) && (IF |= fF.bounceable), GF.includes(FF) && (IF |= fF.wallClimbable), null !== (cF = sF.g[FF]) && void 0 !== cF && cF.climbableInside && (IF |= fF.ceilingClimbable), kF.includes(FF) && (IF |= fF.cobweb), YF.includes(FF) && (IF |= fF.HQ), zF.includes( … [truncated]
+       return os.includes(ss) && (qs |= Ws.bounceable), Xs.includes(ss) && (qs |= Ws.wallClimbable), null !== (Ms = as.i[ss]) && void 0 !== Ms && Ms.climbableInside && (qs |= Ws.ceilingClimbable), ds.includes(ss) && (qs |= Ws.cobweb), Bs.includes(ss) && (qs |= Ws.Eo), Os.includes( … [truncated]
```

#### 5340. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38372-L38373` → after: `L37761-L37762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37761-L37762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37761-L37762) · [Before (L38372-L38373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38372-L38373)

```diff
-     const aF = (0, iF.hb)(sF.g, (FF => {
-       const cF = sF.g[FF];
+     const ns = (0, gs.eb)(as.i, (ss => {
+       const Ms = as.i[ss];
```

#### 5341. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38379` → after: `L37768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37768) · [Before (L38379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38379)

```diff
-       return 1 === cF || 2 === cF ? 1 === cF : "trapdoor" === sF.g[FF].model
+       return 1 === Ms || 2 === Ms ? 1 === Ms : "trapdoor" === as.i[ss].model
```

#### 5342. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38383` → after: `L37772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37772) · [Before (L38383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38383)

```diff
-       const cF = FF.DG;
+       const Ms = ss.MX;
```

#### 5343. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38390-L38391` → after: `L37779-L37780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37779-L37780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37779-L37780) · [Before (L38390-L38391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38390-L38391)

```diff
-           sF = null === IF || void 0 === IF ? void 0 : IF.rot;
-         IF && Number.isInteger(IF.rootId) && !(Math.abs(IF.rootId) > 2147483647) && (null == sF || Number.isInteger(sF) && sF >= 0 && sF <= 127) && (DF[KF] = 1, LF[KF] = IF.rootId, CF[KF] = null !== sF && void 0 !== sF ? sF : 0, xF[KF] = IF.open ? 1 : 0)
+           as = null === qs || void 0 === qs ? void 0 : qs.rot;
+         qs && Number.isInteger(qs.rootId) && !(Math.abs(qs.rootId) > 2147483647) && (null == as || Number.isInteger(as) && as >= 0 && as <= 127) && (Ss[Ps] = 1, ps[Ps] = qs.rootId, Hs[Ps] = null !== as && void 0 !== as ? as : 0, Ks[Ps] = qs.open ? 1 : 0)
```

#### 5344. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38414-L38415` → after: `L37803-L37804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37803-L37804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37803-L37804) · [Before (L38414-L38415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38414-L38415)

```diff
-       FF.DG !== eF && PF(FF);
-       const sF = FF.Nk.dD.fFF(cF).WKF,
+       ss.MX !== cs && ks(ss);
+       const as = ss.Wd.pE.Iss(Ms).tas,
```

#### 5345. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38418` → after: `L37807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37807) · [Before (L38418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38418)

```diff
-         iF = FF.gFF(sF, yF),
+         gs = ss.FMs(as, ls),
```

#### 5346. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38422-L38423` → after: `L37811-L37812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37811-L37812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37811-L37812) · [Before (L38422-L38423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38422-L38423)

```diff
-         QF = GF + KF.g.MJ,
-         YF = .5 * (IF.Hk.max[0] - IF.Hk.base[0]),
+         os = Xs + Ps.f.Bi,
+         Bs = .5 * (qs.Od.max[0] - qs.Od.base[0]),
```

#### 5347. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38442-L38445` → after: `L37831-L37834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37831-L37834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37831-L37834) · [Before (L38442-L38445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38442-L38445)

```diff
-         const sF = uF[KF],
-           oF = sF[0],
-           rF = sF[1],
-           VF = sF[2],
+         const as = bs[Ps],
+           Fs = as[0],
+           zs = as[1],
+           Gs = as[2],
```

#### 5348. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38467-L38468` → after: `L37856-L37857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37856-L37857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37856-L37857) · [Before (L38467-L38468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38467-L38468)

```diff
-           let cF, KF, sF;
-           if (1 === DF[tF]) cF = LF[tF], KF = CF[tF], sF = 1 === xF[tF];
+           let Ms, Ps, as;
+           if (1 === Ss[Zs]) Ms = ps[Zs], Ps = Hs[Zs], as = 1 === Ks[Zs];
```

#### 5349. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38471` → after: `L37860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37860) · [Before (L38471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38471)

```diff
-             cF = IF.rootId, KF = IF.rot, sF = !!IF.open
+             Ms = qs.rootId, Ps = qs.rot, as = !!qs.open
```

#### 5350. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38480-L38482` → after: `L37869-L37871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37869-L37871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37869-L37871) · [Before (L38480-L38482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38480-L38482)

```diff
-           if ((eF & fF.wallClimbable || AF & fF.wallClimbable) && (!qF(cF) || sF)) {
-             let FF, sF, AF, uF;
-             1 === KF || 3 === KF ? (FF = 2, AF = 0, uF = oF + .5, sF = 1 === KF ? VF : VF + 1) : (FF = 0, AF = 2, uF = VF + .5, sF = 2 === KF ? oF : oF + 1), Math.abs(iF[FF] - sF) < OF && Math.abs(iF[AF] - uF) - .499 < YF && (ZF = !0, 0 !== IF.resting[FF] && (XF[FF] = cF))
+           if ((cs & Ws.wallClimbable || Ys & Ws.wallClimbable) && (!Is(Ms) || as)) {
+             let ss, as, Ys, bs;
+             1 === Ps || 3 === Ps ? (ss = 2, Ys = 0, bs = Fs + .5, as = 1 === Ps ? Gs : Gs + 1) : (ss = 0, Ys = 2, bs = Gs + .5, as = 2 === Ps ? Fs : Fs + 1), Math.abs(gs[ss] - as) < Rs && Math.abs(gs[Ys] - bs) - .499 < Bs && (Ns = !0, 0 !== qs.resting[ss] && (Ts[ss] = Ms))
```

#### 5351. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38485` → after: `L37874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37874) · [Before (L38485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38485)

```diff
-             !(bF - SF > oF + 1 || bF + SF < oF || kF - SF > VF + 1 || kF + SF < VF) && (wF || (wF = !!(eF & fF.cobweb)), EF || (EF = !!(eF & fF.HQ)))
+             !(vs - ts > Fs + 1 || vs + ts < Fs || ds - ts > Gs + 1 || ds + ts < Gs) && (ws || (ws = !!(cs & Ws.cobweb)), rs || (rs = !!(cs & Ws.Eo)))
```

#### 5352. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38496-L38497` → after: `L37885-L37886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37885-L37886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37885-L37886) · [Before (L38496-L38497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38496-L38497)

```diff
-       const sF = cF.Hk.base,
-         AF = cF.Hk.max,
+       const as = Ms.Od.base,
+         Ys = Ms.Od.max,
```

#### 5353. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38499` → after: `L37888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37888) · [Before (L38499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38499)

```diff
-       return uF[0] = sF[0] - IF, uF[1] = sF[1] - KF, uF[2] = sF[2] - IF, uF[3] = AF[0] + IF, uF[4] = AF[1] + KF, uF[5] = AF[2] + IF, NF(FF.Nk, uF)
+       return bs[0] = as[0] - qs, bs[1] = as[1] - Ps, bs[2] = as[2] - qs, bs[3] = Ys[0] + qs, bs[4] = Ys[1] + Ps, bs[5] = Ys[2] + qs, Vs(ss.Wd, bs)
```

#### 5354. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38507` → after: `L37896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37896) · [Before (L38507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38507)

```diff
-       const IF = FF.rQ;
+       const qs = ss.Cd;
```

#### 5355. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38509` → after: `L37898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37898) · [Before (L38509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38509)

```diff
-       const sF = cc(cF),
+       const as = PM(Ms),
```

#### 5356. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38518` → after: `L37907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37907) · [Before (L38518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38518)

```diff
-         const FF = sF[kF],
+         const ss = as[ds],
```

#### 5357. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38535-L38537` → after: `L37924-L37926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37924-L37926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37924-L37926) · [Before (L38535-L38537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38535-L38537)

```diff
-         var sF;
-         const AF = FF.dD.fFF(cF),
-           uF = FF.dD.P_(cF);
+         var as;
+         const Ys = ss.pE.Iss(Ms),
+           bs = ss.pE.j_(Ms);
```

#### 5358. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38539-L38540` → after: `L37928-L37929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37928-L37929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37928-L37929) · [Before (L38539-L38540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38539-L38540)

```diff
-         const iF = AF.CAF,
-           bF = null !== (sF = AF.rQ) && void 0 !== sF ? sF : FF.rQ,
+         const gs = Ys.Mbs,
+           vs = null !== (as = Ys.Cd) && void 0 !== as ? as : ss.Cd,
```

#### 5359. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38546-L38548` → after: `L37935-L37937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37935-L37937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37935-L37937) · [Before (L38546-L38548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38546-L38548)

```diff
-             sF = GF[YF],
-             uF = sF[0],
-             iF = sF[1];
+             as = Xs[Bs],
+             bs = as[0],
+             gs = as[1];
```

#### 5360. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38551-L38552` → after: `L37940-L37941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37940-L37941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37940-L37941) · [Before (L38551-L38552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38551-L38552)

```diff
-           const kF = FF.kS(cF);
-           if (FF.DG.uFF(kF)) {
+           const ds = ss.vG(Ms);
+           if (ss.MX.dss(ds)) {
```

#### 5361. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38588` → after: `L37977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37977) · [Before (L38588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38588)

```diff
-   41425: (FF, cF, IF) => {
+   41480: (ss, Ms, qs) => {
```

#### 5362. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38590-L38592` → after: `L37979-L37980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37979-L37980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37979-L37980) · [Before (L38590-L38592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38590-L38592)

```diff
-       B: () => tF,
-       C: () => kF,
-       G: () => zF,
+       D: () => os,
+       F: () => Qs,
```

#### 5363. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38594-L38595` → after: `L37982-L37987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37982-L37987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37982-L37987) · [Before (L38594-L38595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38594-L38595)

```diff
-       K: () => sF,
-       b: () => rF,
+       L: () => Us,
+       O: () => Zs,
+       S: () => ds,
+       T: () => Os,
+       U: () => Ds,
+       V: () => as,
```

#### 5364. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38597-L38600` → after: `L37989-L37990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37989-L37990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37989-L37990) · [Before (L38597-L38600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38597-L38600)

```diff
-       f: () => VF,
-       i: () => oF,
-       j: () => iF,
-       n: () => uF,
+       h: () => vs,
+       l: () => Gs,
```

#### 5365. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38605` → after: `L37994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37994) · [Before (L38605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38605)

```diff
-       y: () => RF
+       z: () => Ys
```

#### 5366. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38607` → after: `L37996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37996) · [Before (L38607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38607)

```diff
-     var KF = IF(11373);
+     var Ps = qs(11363);
```

#### 5367. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38609` → after: `L37998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R37998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L37998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L37998) · [Before (L38609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38609)

```diff
-     function sF(FF) {
+     function as(ss) {
```

#### 5368. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38622` → after: `L38011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38011) · [Before (L38622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38622)

```diff
-       return (0, KF.h)(cF) ? cF === KF.c ? "cryo" : "water" : null
+       return (0, Ps.k)(Ms) ? Ms === Ps.b ? "cryo" : "water" : null
```

#### 5369. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38638-L38639` → after: `L38027-L38028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38027-L38028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38027-L38028) · [Before (L38638-L38639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38638-L38639)

```diff
-           let [sF, AF, uF] = KF;
-           return sF === FF && AF === cF && uF === IF
+           let [as, Ys, bs] = Ps;
+           return as === ss && Ys === Ms && bs === qs
```

#### 5370. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38718` → after: `L38107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38107) · [Before (L38718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38718)

```diff
-       return 1e3 * (null !== cF && void 0 !== cF ? cF : 0) / FF.opMs
+       return 1e3 * (null !== Ms && void 0 !== Ms ? Ms : 0) / ss.opMs
```

#### 5371. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38729` → after: `L38118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38118) · [Before (L38729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38729)

```diff
-   40040: (FF, cF, IF) => {
+   40030: (ss, Ms, qs) => {
```

#### 5372. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38893` → after: `L38282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38282) · [Before (L38893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38893)

```diff
-   40970: (FF, cF, IF) => {
+   41023: (ss, Ms, qs) => {
```

#### 5373. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38895-L38896` → after: `L38284-L38285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38284-L38285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38284-L38285) · [Before (L38895-L38896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38895-L38896)

```diff
-       d: () => sF,
-       h: () => AF
+       b: () => as,
+       f: () => Ys
```

#### 5374. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38898` → after: `L38287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38287) · [Before (L38898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38898)

```diff
-     var KF = IF(11284);
+     var Ps = qs(11282);
```

#### 5375. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38900` → after: `L38289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38289) · [Before (L38900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38900)

```diff
-     function sF(FF, cF) {
+     function as(ss, Ms) {
```

#### 5376. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38911` → after: `L38300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38300) · [Before (L38911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38911)

```diff
-         sF = KF.g[FF].soundType,
+         as = Ps.i[ss].soundType,
```

#### 5377. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38913` → after: `L38302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38302) · [Before (L38913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38913)

```diff
-       if (void 0 !== (null === sF || void 0 === sF ? void 0 : sF[AF])) return sF[AF];
+       if (void 0 !== (null === as || void 0 === as ? void 0 : as[Ys])) return as[Ys];
```

#### 5378. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38915-L38916` → after: `L38304-L38305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38304-L38305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38304-L38305) · [Before (L38915-L38916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38915-L38916)

```diff
-         const sF = KF.g[FF].harvestType;
-         return void 0 === sF ? (console.error("no harvest type for block", KF.g[FF], KF.g[FF].name, cF), "stone") : IF[sF]
+         const as = Ps.i[ss].harvestType;
+         return void 0 === as ? (console.error("no harvest type for block", Ps.i[ss], Ps.i[ss].name, Ms), "stone") : qs[as]
```

#### 5379. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38927` → after: `L38316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38316) · [Before (L38927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38927)

```diff
-   40541: (FF, cF, IF) => {
+   40560: (ss, Ms, qs) => {
```

#### 5380. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38929-L38931` → after: `L38318-L38321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38318-L38321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38318-L38321) · [Before (L38929-L38931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38929-L38931)

```diff
-       d: () => KF,
-       g: () => sF,
-       i: () => bF,
+       e: () => Ps,
+       f: () => as,
+       h: () => vs,
+       l: () => gs,
```

#### 5381. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38933-L38934` → after: `L38323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38323) · [Before (L38933-L38934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38933-L38934)

```diff
-       q: () => uF,
-       u: () => AF
+       o: () => Ys
```

#### 5382. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38937` → after: `L38326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38326) · [Before (L38937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38937)

```diff
-       sF = "*",
+       as = "*",
```

#### 5383. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38945` → after: `L38334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38334) · [Before (L38945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38945)

```diff
-   40560: (FF, cF, IF) => {
+   40590: (ss, Ms, qs) => {
```

#### 5384. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38947` → after: `L38336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38336) · [Before (L38947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38947)

```diff
-       e: () => CF,
+       d: () => Hs,
```

#### 5385. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38951-L38952` → after: `L38340-L38341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38340-L38341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38340-L38341) · [Before (L38951-L38952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38951-L38952)

```diff
-     var KF = IF(40553);
-     const sF = /\b(?:variable|v)\.([a-z_][a-z0-9_]*)/gi;
+     var Ps = qs(40576);
+     const as = /\b(?:variable|v)\.([a-z_][a-z0-9_]*)/gi;
```

#### 5386. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L38970` → after: `L38359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38359) · [Before (L38970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L38970)

```diff
-         for (const cF of FF.matchAll(sF)) {
+         for (const Ms of ss.matchAll(as)) {
```

#### 5387. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39001-L39002` → after: `L38390-L38391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38390-L38391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38390-L38391) · [Before (L39001-L39002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39001-L39002)

```diff
-       if (FF.loop === KF.e.Loop || null !== FF.animTimeUpdate) return 1 / 0;
-       if (FF.loop === KF.e.Hold && FF.lengthSeconds > 0) return FF.startDelaySeconds + FF.lengthSeconds;
+       if (ss.loop === Ps.j.Loop || null !== ss.animTimeUpdate) return 1 / 0;
+       if (ss.loop === Ps.j.Hold && ss.lengthSeconds > 0) return ss.startDelaySeconds + ss.lengthSeconds;
```

#### 5388. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39004` → after: `L38393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38393) · [Before (L39004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39004)

```diff
-       return IF ? 1 / 0 : FF.startDelaySeconds + cF + 2 * KF.f
+       return qs ? 1 / 0 : ss.startDelaySeconds + Ms + 2 * Ps.k
```

#### 5389. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39026` → after: `L38415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38415) · [Before (L39026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39026)

```diff
-       return "number" === typeof FF ? FF : FF.constant
+       return "number" === typeof ss ? ss : ss.constant
```

#### 5390. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39028-L39030` → after: `L38417-L38419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38417-L38419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38417-L38419) · [Before (L39028-L39030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39028-L39030)

```diff
-     var QF = IF(40565),
-       YF = IF(40544),
-       zF = IF(40556);
+     var os = qs(40599),
+       Bs = qs(40568),
+       Os = qs(40585);
```

#### 5391. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39036-L39038` → after: `L38425-L38427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38425-L38427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38425-L38427) · [Before (L39036-L39038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39036-L39038)

```diff
-         ["rotation", KF.c.Rotation],
-         ["position", KF.c.Position],
-         ["scale", KF.c.Scale]
+         ["rotation", Ps.f.Rotation],
+         ["position", Ps.f.Position],
+         ["scale", Ps.f.Scale]
```

#### 5392. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39044` → after: `L38433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38433) · [Before (L39044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39044)

```diff
-       if (FF.length > JF) return MF(cF, `file is ${FF.length} characters, over the 524288 limit`);
+       if (ss.length > Ds) return Es(Ms, `file is ${ss.length} characters, over the 524288 limit`);
```

#### 5393. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39048-L39049` → after: `L38437-L38438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38437-L38438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38437-L38438) · [Before (L39048-L39049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39048-L39049)

```diff
-       } catch (sF) {
-         return MF(cF, `invalid JSON: ${sF.message}`)
+       } catch (as) {
+         return Es(Ms, `invalid JSON: ${as.message}`)
```

#### 5394. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39053-L39054` → after: `L38442-L38443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38442-L38443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38442-L38443) · [Before (L39053-L39054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39053-L39054)

```diff
-       } catch (sF) {
-         return MF(cF, `could not be loaded: ${sF.message}`)
+       } catch (as) {
+         return Es(Ms, `could not be loaded: ${as.message}`)
```

#### 5395. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39062` → after: `L38451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38451) · [Before (L39062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39062)

```diff
-           severity: KF.b.Error,
+           severity: Ps.c.Error,
```

#### 5396. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39075` → after: `L38464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38464) · [Before (L39075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39075)

```diff
-         if ("string" !== typeof cF || !BF.includes(cF)) return MF(this.source, `unsupported format_version ${JSON.stringify(cF)}; expected one of ${BF.join(", ")}`);
+         if ("string" !== typeof Ms || !is.includes(Ms)) return Es(this.source, `unsupported format_version ${JSON.stringify(Ms)}; expected one of ${is.join(", ")}`);
```

#### 5397. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39078-L39079` → after: `L38467-L38468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38467-L38468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38467-L38468) · [Before (L39078-L39079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39078-L39079)

```diff
-         const sF = Object.keys(IF);
-         if (sF.length > 128) return MF(this.source, `${sF.length} animations, over the 128 limit`);
+         const as = Object.keys(qs);
+         if (as.length > 128) return Es(this.source, `${as.length} animations, over the 128 limit`);
```

#### 5398. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39081` → after: `L38470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38470) · [Before (L39081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39081)

```diff
-         for (const iF of sF) try {
+         for (const gs of as) try {
```

#### 5399. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39085` → after: `L38474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38474) · [Before (L39085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39085)

```diff
-           this.MG(KF.b.Error, `${iF}: ${uF.message}`)
+           this.mz(Ps.c.Error, `${gs}: ${bs.message}`)
```

#### 5400. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39088` → after: `L38477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38477) · [Before (L39088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39088)

```diff
-           severity: KF.b.Warning,
+           severity: Ps.c.Warning,
```

#### 5401. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39097` → after: `L38486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38486) · [Before (L39097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39097)

```diff
-         var IF, sF;
+         var qs, as;
```

#### 5402. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39103-L39104` → after: `L38492-L38493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38492-L38493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38492-L38493) · [Before (L39103-L39104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39103-L39104)

```diff
-         iF.length > 0 && this.MG(KF.b.Warning, `${FF}: ${iF.join(", ")} not supported and ignored`), bF.length > 0 && this.MG(KF.b.Warning, `${FF}: unknown keys ignored: ${bF.slice(0,5).join(", ")}${bF.length>5?", ...":""}`);
-         const oF = null !== (IF = cF.bones) && void 0 !== IF ? IF : {};
+         gs.length > 0 && this.mz(Ps.c.Warning, `${ss}: ${gs.join(", ")} not supported and ignored`), vs.length > 0 && this.mz(Ps.c.Warning, `${ss}: unknown keys ignored: ${vs.slice(0,5).join(", ")}${vs.length>5?", ...":""}`);
+         const Fs = null !== (qs = Ms.bones) && void 0 !== qs ? qs : {};
```

#### 5403. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39107` → after: `L38496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38496) · [Before (L39107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39107)

```diff
-         if (rF.length > 128) throw new YF.d(`${rF.length} bones, over the 128 limit`);
+         if (zs.length > 128) throw new Bs.d(`${zs.length} bones, over the 128 limit`);
```

#### 5404. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39114` → after: `L38503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38503) · [Before (L39114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39114)

```diff
-           if (kF.has(FF)) throw new YF.d(`bone "${KF}" appears twice (bone names are case-insensitive)`);
+           if (ds.has(ss)) throw new Bs.d(`bone "${Ps}" appears twice (bone names are case-insensitive)`);
```

#### 5405. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39125` → after: `L38514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38514) · [Before (L39125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39125)

```diff
-           if ("number" !== typeof BF || !Number.isFinite(BF) || BF < 0 || BF > YF.h) throw new YF.d(`animation_length must be a number from 0 to ${YF.h}`);
+           if ("number" !== typeof is || !Number.isFinite(is) || is < 0 || is > Bs.f) throw new Bs.d(`animation_length must be a number from 0 to ${Bs.f}`);
```

#### 5406. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39128` → after: `L38517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38517) · [Before (L39128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39128)

```diff
-         const SF = null !== (sF = cF.override_previous_animation) && void 0 !== sF && sF;
+         const ts = null !== (as = Ms.override_previous_animation) && void 0 !== as && as;
```

#### 5407. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39145-L39146` → after: `L38534-L38535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38534-L38535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38534-L38535) · [Before (L39145-L39146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39145-L39146)

```diff
-           MF = (0, QF.m)(fF);
-         if (MF > QF.e) throw new YF.d(`costs ${MF} to play each frame, over the ${QF.e} limit: animate fewer bones or simplify its Molang`);
+           Es = (0, os.k)(Ws);
+         if (Es > os.g) throw new Bs.d(`costs ${Es} to play each frame, over the ${os.g} limit: animate fewer bones or simplify its Molang`);
```

#### 5408. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39150` → after: `L38539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38539) · [Before (L39150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39150)

```diff
-         if (!(0, YF.m)(cF)) throw new YF.d(`bone "${FF}" is not an object`);
+         if (!(0, Bs.m)(Ms)) throw new Bs.d(`bone "${ss}" is not an object`);
```

#### 5409. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39152-L39154` → after: `L38541-L38543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38541-L38543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38541-L38543) · [Before (L39152-L39154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39152-L39154)

```diff
-           [KF.c.Rotation]: null,
-           [KF.c.Position]: null,
-           [KF.c.Scale]: null
+           [Ps.f.Rotation]: null,
+           [Ps.f.Position]: null,
+           [Ps.f.Scale]: null
```

#### 5410. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39157-L39159` → after: `L38546-L38548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38546-L38548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38546-L38548) · [Before (L39157-L39159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39157-L39159)

```diff
-           const sF = tF.get(KF);
-           if (void 0 === sF) throw new YF.d(`bone "${FF}": "${KF}" is not supported (only rotation, position and scale)`);
-           IF[sF] = this.compileChannel(cF[KF], sF, `${FF}.${KF}`)
+           const as = Zs.get(Ps);
+           if (void 0 === as) throw new Bs.d(`bone "${ss}": "${Ps}" is not supported (only rotation, position and scale)`);
+           qs[as] = this.compileChannel(Ms[Ps], as, `${ss}.${Ps}`)
```

#### 5411. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39163-L39165` → after: `L38552-L38554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38552-L38554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38552-L38554) · [Before (L39163-L39165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39163-L39165)

```diff
-           rotation: IF[KF.c.Rotation],
-           position: IF[KF.c.Position],
-           scale: IF[KF.c.Scale]
+           rotation: qs[Ps.f.Rotation],
+           position: qs[Ps.f.Position],
+           scale: qs[Ps.f.Scale]
```

#### 5412. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39169-L39170` → after: `L38558-L38559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38558-L38559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38558-L38559) · [Before (L39169-L39170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39169-L39170)

```diff
-         const sF = [];
-         if ("number" === typeof FF || "string" === typeof FF || Array.isArray(FF)) sF.push({
+         const as = [];
+         if ("number" === typeof ss || "string" === typeof ss || Array.isArray(ss)) as.push({
```

#### 5413. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39176` → after: `L38565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38565) · [Before (L39176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39176)

```diff
-         else if ((0, YF.m)(FF) && FF.post) sF.push({
+         else if ((0, Bs.m)(ss) && ss.post) as.push({
```

#### 5414. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39179` → after: `L38568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38568) · [Before (L39179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39179)

```diff
-           catmullRom: (0, YF.y)(FF, IF),
+           catmullRom: (0, Bs.u)(ss, qs),
```

#### 5415. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39183` → after: `L38572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38572) · [Before (L39183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39183)

```diff
-           if (!(0, YF.m)(FF)) throw new YF.d(`${IF} must be a value, an array or a map of keyframes`);
+           if (!(0, Bs.m)(ss)) throw new Bs.d(`${qs} must be a value, an array or a map of keyframes`);
```

#### 5416. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39186` → after: `L38575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38575) · [Before (L39186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39186)

```diff
-             if (KF.length > 2048) throw new YF.d(`${IF} has ${KF.length} keyframes, over the 2048 limit`);
+             if (Ps.length > 2048) throw new Bs.d(`${qs} has ${Ps.length} keyframes, over the 2048 limit`);
```

#### 5417. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39189-L39191` → after: `L38578-L38580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38578-L38580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38578-L38580) · [Before (L39189-L39191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39189-L39191)

```diff
-                 uF = `${IF}@${AF}`;
-               sF.push({
-                 time: (0, YF.u)(AF, IF),
+                 bs = `${qs}@${Ys}`;
+               as.push({
+                 time: (0, Bs.r)(Ys, qs),
```

#### 5418. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39193` → after: `L38582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38582) · [Before (L39193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39193)

```diff
-                 catmullRom: !!(0, YF.m)(KF) && (0, YF.y)(KF, uF),
+                 catmullRom: !!(0, Bs.m)(Ps) && (0, Bs.u)(Ps, bs),
```

#### 5419. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39199-L39205` → after: `L38588-L38594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38588-L38594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38588-L38594) · [Before (L39199-L39205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39199-L39205)

```diff
-         if (0 === sF.length) throw new YF.d(`${IF} has no keyframes`);
-         if (this.keyframeCount += sF.length, this.keyframeCount > 2e4) throw new YF.d("the file has over 20000 keyframes");
-         sF.sort(((FF, cF) => FF.time - cF.time));
-         for (let AF = 1; AF < sF.length; AF++)
-           if (sF[AF].time - sF[AF - 1].time < KF.f) throw new YF.d(`${IF} has two keyframes at ${sF[AF].time}s`);
-         return (0, YF.j)(sF), {
-           keyframes: sF.map((FF => this.compileKeyframe(FF, IF)))
+         if (0 === as.length) throw new Bs.d(`${qs} has no keyframes`);
+         if (this.keyframeCount += as.length, this.keyframeCount > 2e4) throw new Bs.d("the file has over 20000 keyframes");
+         as.sort(((ss, Ms) => ss.time - Ms.time));
+         for (let Ys = 1; Ys < as.length; Ys++)
+           if (as[Ys].time - as[Ys - 1].time < Ps.k) throw new Bs.d(`${qs} has two keyframes at ${as[Ys].time}s`);
+         return (0, Bs.i)(as), {
+           keyframes: as.map((ss => this.compileKeyframe(ss, qs)))
```

#### 5420. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39230` → after: `L38619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38619) · [Before (L39230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39230)

```diff
-         return null !== (IF = KF.constant) && void 0 !== IF ? IF : KF
+         return null !== (qs = Ps.constant) && void 0 !== qs ? qs : Ps
```

#### 5421. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39233-L39234` → after: `L38622-L38623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38622-L38623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38622-L38623) · [Before (L39233-L39234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39233-L39234)

```diff
-         if ("number" === typeof FF) return (0, zF.l)(DF(FF, cF));
-         if ("string" !== typeof FF) throw new YF.d(`${cF}: expected a number or a Molang string`);
+         if ("number" === typeof ss) return (0, Os.h)(Ss(ss, Ms));
+         if ("string" !== typeof ss) throw new Bs.d(`${Ms}: expected a number or a Molang string`);
```

#### 5422. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39236-L39237` → after: `L38625-L38626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38625-L38626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38625-L38626) · [Before (L39236-L39237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39236-L39237)

```diff
-         if (!this.variables.reserve(FF)) throw new YF.d(`${cF}: the pack reads too many different variables`);
-         const IF = (0, zF.j)(FF, {
+         if (!this.variables.reserve(ss)) throw new Bs.d(`${Ms}: the pack reads too many different variables`);
+         const qs = (0, Os.f)(ss, {
```

#### 5423. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39240-L39241` → after: `L38629-L38630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38629-L38630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38629-L38630) · [Before (L39240-L39241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39240-L39241)

```diff
-         if (!IF.ok) throw new YF.d(`${cF}: ${IF.error}`);
-         return null === IF.value.constant ? IF.value : (0, zF.l)(DF(IF.value.constant, cF))
+         if (!qs.ok) throw new Bs.d(`${Ms}: ${qs.error}`);
+         return null === qs.value.constant ? qs.value : (0, Os.h)(Ss(qs.value.constant, Ms))
```

#### 5424. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39246` → after: `L38635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38635) · [Before (L39246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39246)

```diff
-         if (null === IF || IF < 0 || IF > YF.h) throw new YF.d(`${cF} must be a constant number of seconds from 0 to ${YF.h}`);
+         if (null === qs || qs < 0 || qs > Bs.f) throw new Bs.d(`${Ms} must be a constant number of seconds from 0 to ${Bs.f}`);
```

#### 5425. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39259` → after: `L38648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38648) · [Before (L39259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39259)

```diff
-       if (!Number.isFinite(FF) || Math.abs(FF) > SF) throw new YF.d(`${cF}: ${FF} is not a finite number within \xb11000000`);
+       if (!Number.isFinite(ss) || Math.abs(ss) > ts) throw new Bs.d(`${Ms}: ${ss} is not a finite number within \xb11000000`);
```

#### 5426. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39264-L39267` → after: `L38653-L38656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38653-L38656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38653-L38656) · [Before (L39264-L39267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39264-L39267)

```diff
-       if (void 0 === FF || !1 === FF) return KF.e.Once;
-       if (!0 === FF) return KF.e.Loop;
-       if ("hold_on_last_frame" === FF) return KF.e.Hold;
-       throw new YF.d(`loop ${JSON.stringify(FF)} is not supported (true, false or "hold_on_last_frame")`)
+       if (void 0 === ss || !1 === ss) return Ps.j.Once;
+       if (!0 === ss) return Ps.j.Loop;
+       if ("hold_on_last_frame" === ss) return Ps.j.Hold;
+       throw new Bs.d(`loop ${JSON.stringify(ss)} is not supported (true, false or "hold_on_last_frame")`)
```

#### 5427. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39276-L39277` → after: `L38665-L38666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38665-L38666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38665-L38666) · [Before (L39276-L39277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39276-L39277)

```diff
-           for (const sF of FF.clips) {
-             const FF = this.fileById.get(sF.id);
+           for (const as of ss.clips) {
+             const ss = this.fileById.get(as.id);
```

#### 5428. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39281` → after: `L38670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38670) · [Before (L39281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39281)

```diff
-                 severity: KF.b.Error,
+                 severity: Ps.c.Error,
```

#### 5429. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39283` → after: `L38672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38672) · [Before (L39283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39283)

```diff
-                 message: `${sF.id} is already defined by another file; the first definition is kept`
+                 message: `${as.id} is already defined by another file; the first definition is kept`
```

#### 5430. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39287-L39289` → after: `L38676-L38678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38676-L38678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38676-L38678) · [Before (L39287-L39289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39287-L39289)

```diff
-             this.byId.set(sF.id, sF), this.fileById.set(sF.id, IF.name);
-             const AF = aF(sF.id);
-             this.byShortName.set(AF, this.byShortName.has(AF) ? null : sF)
+             this.byId.set(as.id, as), this.fileById.set(as.id, qs.name);
+             const Ys = ns(as.id);
+             this.byShortName.set(Ys, this.byShortName.has(Ys) ? null : as)
```

#### 5431. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39295` → after: `L38684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38684) · [Before (L39295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39295)

```diff
-         return null !== (cF = null !== (IF = this.byId.get(FF)) && void 0 !== IF ? IF : this.byShortName.get(FF)) && void 0 !== cF ? cF : null
+         return null !== (Ms = null !== (qs = this.byId.get(ss)) && void 0 !== qs ? qs : this.byShortName.get(ss)) && void 0 !== Ms ? Ms : null
```

#### 5432. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39318` → after: `L38707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38707) · [Before (L39318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39318)

```diff
-   40583: (FF, cF, IF) => {
+   40620: (ss, Ms, qs) => {
```

#### 5433. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39320-L39322` → after: `L38709-L38711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38709-L38711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38709-L38711) · [Before (L39320-L39322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39320-L39322)

```diff
-       b: () => rF,
-       f: () => AF,
-       j: () => uF
+       c: () => zs,
+       d: () => Ys,
+       f: () => bs
```

#### 5434. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39324-L39325` → after: `L38713-L38714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38713-L38714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38713-L38714) · [Before (L39324-L39325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39324-L39325)

```diff
-     var KF = IF(40553);
-     const sF = .001;
+     var Ps = qs(40576);
+     const as = .001;
```

#### 5435. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39333` → after: `L38722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38722) · [Before (L39333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39333)

```diff
-         case KF.e.Once:
+         case Ps.j.Once:
```

#### 5436. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39335` → after: `L38724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38724) · [Before (L39335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39335)

```diff
-         case KF.e.Hold:
+         case Ps.j.Hold:
```

#### 5437. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39337` → after: `L38726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38726) · [Before (L39337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39337)

```diff
-         case KF.e.Loop: {
+         case Ps.j.Loop: {
```

#### 5438. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39339` → after: `L38728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38728) · [Before (L39339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39339)

```diff
-           return Math.min((IF - sF) % cF + sF, AF)
+           return Math.min((qs - as) % Ms + as, Ys)
```

#### 5439. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39344` → after: `L38733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38733) · [Before (L39344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39344)

```diff
-     function uF(FF, cF, IF, sF, AF) {
+     function bs(ss, Ms, qs, as, Ys) {
```

#### 5440. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39346` → after: `L38735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38735) · [Before (L39346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39346)

```diff
-       if (1 === uF.length) return void oF(uF[0], cF, sF, AF);
+       if (1 === bs.length) return void Fs(bs[0], Ms, as, Ys);
```

#### 5441. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39351-L39352` → after: `L38740-L38741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38740-L38741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38740-L38741) · [Before (L39351-L39352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39351-L39352)

```diff
-             const sF = IF + KF >>> 1;
-             FF[sF].time < cF ? IF = sF + 1 : KF = sF
+             const as = qs + Ps >>> 1;
+             ss[as].time < Ms ? qs = as + 1 : Ps = as
```

#### 5442. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39360` → after: `L38749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38749) · [Before (L39360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39360)

```diff
-       if (null !== kF && Math.abs(kF.time - cF) < KF.f ? YF = kF : null !== QF && Math.abs(QF.time - cF) < KF.f ? YF = QF : null === kF || !kF.step && null !== QF ? null !== QF && null === kF && (YF = QF) : YF = kF, null !== YF) return void oF(YF, cF, sF, AF);
+       if (null !== ds && Math.abs(ds.time - Ms) < Ps.k ? Bs = ds : null !== os && Math.abs(os.time - Ms) < Ps.k ? Bs = os : null === ds || !ds.step && null !== os ? null !== os && null === ds && (Bs = os) : Bs = ds, null !== Bs) return void Fs(Bs, Ms, as, Ys);
```

#### 5443. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39364-L39365` → after: `L38753-L38754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38753-L38754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38753-L38754) · [Before (L39364-L39365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39364-L39365)

```diff
-           const cF = rF(kF.post[FF], sF);
-           AF[FF] = cF + (rF(QF.pre[FF], sF) - cF) * zF
+           const Ms = zs(ds.post[ss], as);
+           Ys[ss] = Ms + (zs(os.pre[ss], as) - Ms) * Os
```

#### 5444. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39372` → after: `L38761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38761) · [Before (L39372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39372)

```diff
-       for (let KF = 0; KF < 3; KF++) AF[KF] = bF(BF, kF, QF, JF, KF, zF, sF)
+       for (let Ps = 0; Ps < 3; Ps++) Ys[Ps] = vs(is, ds, os, Ds, Ps, Os, as)
```

#### 5445. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39376` → after: `L38765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38765) · [Before (L39376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39376)

```diff
-     function bF(FF, cF, IF, KF, sF, AF, uF) {
+     function vs(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 5446. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39379` → after: `L38768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38768) · [Before (L39379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39379)

```diff
-       void 0 === FF || cF.hasPrePost || (bF[oF++] = rF(FF.post[sF], uF)), bF[oF++] = rF(cF.post[sF], uF), bF[oF++] = rF(IF.pre[sF], uF), void 0 === KF || IF.hasPrePost || (bF[oF++] = rF(KF.pre[sF], uF));
+       void 0 === ss || Ms.hasPrePost || (vs[Fs++] = zs(ss.post[as], bs)), vs[Fs++] = zs(Ms.post[as], bs), vs[Fs++] = zs(qs.pre[as], bs), void 0 === Ps || qs.hasPrePost || (vs[Fs++] = zs(Ps.pre[as], bs));
```

#### 5447. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39382-L39387` → after: `L38771-L38776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38771-L38776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38771-L38776) · [Before (L39382-L39387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39382-L39387)

```diff
-           sF = Math.min(Math.floor(KF), cF - 1),
-           AF = KF - sF,
-           uF = FF[0 === sF ? sF : sF - 1],
-           iF = FF[sF],
-           bF = FF[sF > cF - 2 ? cF - 1 : sF + 1],
-           oF = FF[sF > cF - 3 ? cF - 1 : sF + 2],
+           as = Math.min(Math.floor(Ps), Ms - 1),
+           Ys = Ps - as,
+           bs = ss[0 === as ? as : as - 1],
+           gs = ss[as],
+           vs = ss[as > Ms - 2 ? Ms - 1 : as + 1],
+           Fs = ss[as > Ms - 3 ? Ms - 1 : as + 2],
```

#### 5448. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39395` → after: `L38784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38784) · [Before (L39395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39395)

```diff
-     function oF(FF, cF, IF, sF) {
+     function Fs(ss, Ms, qs, as) {
```

#### 5449. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39398` → after: `L38787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38787) · [Before (L39398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39398)

```diff
-       }(FF.time > cF || Math.abs(FF.time - cF) < KF.f ? FF.pre : FF.post, IF, sF)
+       }(ss.time > Ms || Math.abs(ss.time - Ms) < Ps.k ? ss.pre : ss.post, qs, as)
```

#### 5450. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39402` → after: `L38791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38791) · [Before (L39402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39402)

```diff
-       return "number" === typeof FF ? FF : FF.evaluate(cF)
+       return "number" === typeof ss ? ss : ss.evaluate(Ms)
```

#### 5451. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39405` → after: `L38794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38794) · [Before (L39405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39405)

```diff
-   40553: (FF, cF, IF) => {
+   40576: (ss, Ms, qs) => {
```

#### 5452. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39409-L39410` → after: `L38797-L38799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38797-L38799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38797-L38799) · [Before (L39409-L39410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39409-L39410)

```diff
-       e: () => AF,
-       f: () => KF
+       f: () => as,
+       j: () => Ys,
+       k: () => Ps
```

#### 5453. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39413` → after: `L38802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38802) · [Before (L39413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39413)

```diff
-     let sF = function(FF) {
+     let as = function(ss) {
```

#### 5454. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39423` → after: `L38812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38812) · [Before (L39423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39423)

```diff
-   40565: (FF, cF, IF) => {
+   40599: (ss, Ms, qs) => {
```

#### 5455. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39425-L39428` → after: `L38814-L38817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38814-L38817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38814-L38817) · [Before (L39425-L39428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39425-L39428)

```diff
-       b: () => sF,
-       e: () => KF,
-       i: () => zF,
-       m: () => GF
+       e: () => as,
+       g: () => Ps,
+       j: () => Os,
+       k: () => Xs
```

#### 5456. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39431` → after: `L38820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38820) · [Before (L39431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39431)

```diff
-       sF = 8192,
+       as = 8192,
```

#### 5457. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39443` → after: `L38832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38832) · [Before (L39443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39443)

```diff
-         cF = YF(FF.blendWeight) + (null !== (IF = null === (KF = FF.animTimeUpdate) || void 0 === KF ? void 0 : KF.cost) && void 0 !== IF ? IF : 0);
+         Ms = Bs(ss.blendWeight) + (null !== (qs = null === (Ps = ss.animTimeUpdate) || void 0 === Ps ? void 0 : Ps.cost) && void 0 !== qs ? qs : 0);
```

#### 5458. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39456-L39457` → after: `L38845-L38846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38845-L38846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38845-L38846) · [Before (L39456-L39457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39456-L39457)

```diff
-         sF = Math.ceil(Math.log2(KF));
-       return IF && KF > 1 ? uF + sF + (KF >= 3 ? bF : KF) * cF : AF + sF + Math.min(iF, KF) * cF
+         as = Math.ceil(Math.log2(Ps));
+       return qs && Ps > 1 ? bs + as + (Ps >= 3 ? vs : Ps) * Ms : Ys + as + Math.min(gs, Ps) * Ms
```

#### 5459. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39488` → after: `L38877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38877) · [Before (L39488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39488)

```diff
-   40567: (FF, cF, IF) => {
+   40608: (ss, Ms, qs) => {
```

#### 5460. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39491` → after: `L38880-L38881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38880-L38881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38880-L38881) · [Before (L39491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39491)

```diff
-       e: () => AF,
+       d: () => Ys,
+       g: () => as,
```

#### 5461. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39493-L39494` → after: `L38883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38883) · [Before (L39493-L39494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39493-L39494)

```diff
-       l: () => oF,
-       p: () => bF
+       k: () => vs
```

#### 5462. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39496-L39497` → after: `L38885-L38886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38885-L38886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38885-L38886) · [Before (L39496-L39497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39496-L39497)

```diff
-     var KF = IF(40556);
-     let sF = function(FF) {
+     var Ps = qs(40585);
+     let as = function(ss) {
```

#### 5463. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39501-L39511` → after: `L38890-L38900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38890-L38900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38890-L38900) · [Before (L39501-L39511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39501-L39511)

```diff
-         ["groundSpeed", sF.GroundSpeed],
-         ["forwardSpeed", sF.ForwardSpeed],
-         ["intentSpeed", sF.IntentSpeed],
-         ["verticalSpeed", sF.VerticalSpeed],
-         ["turnRate", sF.TurnRate],
-         ["occupied", sF.Occupied],
-         ["onGround", sF.OnGround],
-         ["inFluid", sF.InFluid],
-         ["crouching", sF.Crouching],
-         ["aiming", sF.Aiming],
-         ["hitAngle", sF.HitAngle]
+         ["groundSpeed", as.GroundSpeed],
+         ["forwardSpeed", as.ForwardSpeed],
+         ["intentSpeed", as.IntentSpeed],
+         ["verticalSpeed", as.VerticalSpeed],
+         ["turnRate", as.TurnRate],
+         ["occupied", as.Occupied],
+         ["onGround", as.OnGround],
+         ["inFluid", as.InFluid],
+         ["crouching", as.Crouching],
+         ["aiming", as.Aiming],
+         ["hitAngle", as.HitAngle]
```

#### 5464. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39513` → after: `L38902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38902) · [Before (L39513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39513)

```diff
-       uF = [sF.HitAngle],
+       bs = [as.HitAngle],
```

#### 5465. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39518` → after: `L38907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38907) · [Before (L39518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39518)

```diff
-       bF[KF.g.LifeTime] = IF, bF[KF.g.DeltaTime] = AF, bF[KF.g.GroundSpeed] = cF[sF.GroundSpeed], bF[KF.g.ModifiedMoveSpeed] = cF[sF.GroundSpeed], bF[KF.g.ModifiedDistanceMoved] = uF, bF[KF.g.VerticalSpeed] = cF[sF.VerticalSpeed], bF[KF.g.IsOnGround] = cF[sF.OnGround], bF[KF.g.Is … [truncated]
+       vs[Ps.e.LifeTime] = qs, vs[Ps.e.DeltaTime] = Ys, vs[Ps.e.GroundSpeed] = Ms[as.GroundSpeed], vs[Ps.e.ModifiedMoveSpeed] = Ms[as.GroundSpeed], vs[Ps.e.ModifiedDistanceMoved] = bs, vs[Ps.e.VerticalSpeed] = Ms[as.VerticalSpeed], vs[Ps.e.IsOnGround] = Ms[as.OnGround], vs[Ps.e.Is … [truncated]
```

#### 5466. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39527` → after: `L38916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38916) · [Before (L39527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39527)

```diff
-   40116: (FF, cF, IF) => {
+   40123: (ss, Ms, qs) => {
```

#### 5467. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39531` → after: `L38920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38920) · [Before (L39531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39531)

```diff
-       j: () => rF,
+       i: () => zs,
```

#### 5468. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39533-L39534` → after: `L38922-L38923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38922-L38923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38922-L38923) · [Before (L39533-L39534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39533-L39534)

```diff
-       n: () => AF,
-       r: () => GF
+       o: () => Ys,
+       p: () => Xs
```

#### 5469. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39537` → after: `L38926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38926) · [Before (L39537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39537)

```diff
-       sF = 180 / Math.PI;
+       as = 180 / Math.PI;
```

#### 5470. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39539` → after: `L38928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38928) · [Before (L39539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39539)

```diff
-     function AF(FF, cF, IF, sF) {
+     function Ys(ss, Ms, qs, as) {
```

#### 5471. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39543` → after: `L38932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38932) · [Before (L39543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39543)

```diff
-       iF(Math.cos(AF), Math.sin(AF), Math.cos(uF), Math.sin(uF), Math.cos(bF), Math.sin(bF), sF)
+       gs(Math.cos(Ys), Math.sin(Ys), Math.cos(bs), Math.sin(bs), Math.cos(vs), Math.sin(vs), as)
```

#### 5472. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39546-L39547` → after: `L38935-L38936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38935-L38936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38935-L38936) · [Before (L39546-L39547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39546-L39547)

```diff
-     function uF(FF, cF, IF, KF, sF) {
-       bF(KF, 0, FF), bF(KF, 3, cF), bF(KF, 6, IF), iF(KF[1], KF[2], KF[4], KF[5], KF[7], KF[8], sF)
+     function bs(ss, Ms, qs, Ps, as) {
+       vs(Ps, 0, ss), vs(Ps, 3, Ms), vs(Ps, 6, qs), gs(Ps[1], Ps[2], Ps[4], Ps[5], Ps[7], Ps[8], as)
```

#### 5473. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39550-L39551` → after: `L38939-L38940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38939-L38940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38939-L38940) · [Before (L39550-L39551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39550-L39551)

```diff
-     function iF(FF, cF, IF, KF, sF, AF, uF) {
-       uF[0] = cF * IF * sF - FF * KF * AF, uF[1] = FF * KF * sF + cF * IF * AF, uF[2] = FF * IF * AF - cF * KF * sF, uF[3] = FF * IF * sF + cF * KF * AF
+     function gs(ss, Ms, qs, Ps, as, Ys, bs) {
+       bs[0] = Ms * qs * as - ss * Ps * Ys, bs[1] = ss * Ps * as + Ms * qs * Ys, bs[2] = ss * qs * Ys - Ms * Ps * as, bs[3] = ss * qs * as + Ms * Ps * Ys
```

#### 5474. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39556-L39557` → after: `L38945-L38946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38945-L38946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38945-L38946) · [Before (L39556-L39557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39556-L39557)

```diff
-         const sF = IF * KF * .5;
-         FF[cF] = IF, FF[cF + 1] = Math.cos(sF), FF[cF + 2] = Math.sin(sF)
+         const as = qs * Ps * .5;
+         ss[Ms] = qs, ss[Ms + 1] = Math.cos(as), ss[Ms + 2] = Math.sin(as)
```

#### 5475. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39569` → after: `L38958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38958) · [Before (L39569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39569)

```diff
-       AF[1] = Math.asin(-Math.min(1, Math.max(-1, rF))) * sF, Math.abs(rF) < .9999999 ? (AF[0] = Math.atan2(GF, kF) * sF, AF[2] = Math.atan2(bF, uF) * sF) : (AF[0] = 0, AF[2] = Math.atan2(-iF, oF) * sF)
+       Ys[1] = Math.asin(-Math.min(1, Math.max(-1, zs))) * as, Math.abs(zs) < .9999999 ? (Ys[0] = Math.atan2(Xs, ds) * as, Ys[2] = Math.atan2(vs, bs) * as) : (Ys[0] = 0, Ys[2] = Math.atan2(-gs, Fs) * as)
```

#### 5476. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39574` → after: `L38963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38963) · [Before (L39574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39574)

```diff
-         sF = FF[1],
+         as = ss[1],
```

#### 5477. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39581` → after: `L38970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38970) · [Before (L39581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39581)

```diff
-       IF[0] = uF * iF + KF * rF + sF * oF - AF * bF, IF[1] = uF * bF - KF * oF + sF * rF + AF * iF, IF[2] = uF * oF + KF * bF - sF * iF + AF * rF, IF[3] = uF * rF - KF * iF - sF * bF - AF * oF
+       qs[0] = bs * gs + Ps * zs + as * Fs - Ys * vs, qs[1] = bs * vs - Ps * Fs + as * zs + Ys * gs, qs[2] = bs * Fs + Ps * vs - as * gs + Ys * zs, qs[3] = bs * zs - Ps * gs - as * vs - Ys * Fs
```

#### 5478. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39588` → after: `L38977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38977) · [Before (L39588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39588)

```diff
-   40536: (FF, cF, IF) => {
+   40551: (ss, Ms, qs) => {
```

#### 5479. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39591` → after: `L38980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38980) · [Before (L39591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39591)

```diff
-       d: () => TF,
+       e: () => xs,
```

#### 5480. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39594` → after: `L38983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38983) · [Before (L39594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39594)

```diff
-       h: () => NF,
+       i: () => Vs,
```

#### 5481. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39596` → after: `L38985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38985) · [Before (L39596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39596)

```diff
-       m: () => mF,
+       k: () => es,
```

#### 5482. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39599-L39603` → after: `L38988-L38992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R38988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L38988-L38992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L38988-L38992) · [Before (L39599-L39603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39599-L39603)

```diff
-     var KF = IF(736),
-       sF = IF(730),
-       AF = IF(40029),
-       uF = IF(40541),
-       iF = IF(40544);
+     var Ps = qs(763),
+       as = qs(758),
+       Ys = qs(40024),
+       bs = qs(40560),
+       gs = qs(40568);
```

#### 5483. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39618-L39620` → after: `L39007-L39009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39007-L39009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39007-L39009) · [Before (L39618-L39620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39618-L39620)

```diff
-       if (void 0 === FF || "add" === FF) return uF.i.Add;
-       if ("override" === FF) return uF.i.Override;
-       throw new bF(`${cF} must be "add" or "override"`)
+       if (void 0 === ss || "add" === ss) return bs.h.Add;
+       if ("override" === ss) return bs.h.Override;
+       throw new vs(`${Ms} must be "add" or "override"`)
```

#### 5484. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39625` → after: `L39014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39014) · [Before (L39625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39625)

```diff
-       if (!Array.isArray(FF) || 0 === FF.length || FF.length > 128) throw new bF(`${cF} must list 1-128 bone names`);
+       if (!Array.isArray(ss) || 0 === ss.length || ss.length > 128) throw new vs(`${Ms} must list 1-128 bone names`);
```

#### 5485. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39627` → after: `L39016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39016) · [Before (L39627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39627)

```diff
-         if ("string" !== typeof IF || 0 === IF.length || IF.length > 128) throw new bF(`${cF} must list bone names`);
+         if ("string" !== typeof qs || 0 === qs.length || qs.length > 128) throw new vs(`${Ms} must list bone names`);
```

#### 5486. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39631` → after: `L39020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39020) · [Before (L39631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39631)

```diff
-     function QF(FF, cF, IF, KF, sF) {
+     function os(ss, Ms, qs, Ps, as) {
```

#### 5487. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39633` → after: `L39022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39022) · [Before (L39633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39633)

```diff
-       if ("number" !== typeof FF || !Number.isFinite(FF) || FF < IF || FF > KF) throw new bF(`${sF} must be a number from ${IF} to ${KF}`);
+       if ("number" !== typeof ss || !Number.isFinite(ss) || ss < qs || ss > Ps) throw new vs(`${as} must be a number from ${qs} to ${Ps}`);
```

#### 5488. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39638` → after: `L39027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39027) · [Before (L39638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39638)

```diff
-       if (!(0, iF.m)(FF)) throw new bF(`${cF} must be an object`);
+       if (!(0, gs.m)(ss)) throw new vs(`${Ms} must be an object`);
```

#### 5489. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39644` → after: `L39033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39033) · [Before (L39644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39644)

```diff
-         if (!cF.includes(KF)) throw new bF(`${IF}: unknown key "${KF}"`)
+         if (!Ms.includes(Ps)) throw new vs(`${qs}: unknown key "${Ps}"`)
```

#### 5490. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39646-L39649` → after: `L39035-L39038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39035-L39038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39035-L39038) · [Before (L39646-L39649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39646-L39649)

```diff
-     var BF = IF(40560),
-       JF = IF(40565),
-       SF = IF(40553),
-       VF = IF(40567);
+     var is = qs(40590),
+       Ds = qs(40599),
+       ts = qs(40576),
+       Gs = qs(40608);
```

#### 5491. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39659` → after: `L39048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39048) · [Before (L39659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39659)

```diff
-           severity: SF.b.Error,
+           severity: ts.c.Error,
```

#### 5492. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39664-L39665` → after: `L39053-L39054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39053-L39054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39053-L39054) · [Before (L39664-L39665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39664-L39665)

```diff
-       if (FF.length > tF) return KF(`file is ${FF.length} characters, over the ${tF} limit`);
-       let sF;
+       if (ss.length > Zs) return Ps(`file is ${ss.length} characters, over the ${Zs} limit`);
+       let as;
```

#### 5493. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39667` → after: `L39056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39056) · [Before (L39667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39667)

```diff
-         sF = JSON.parse(FF)
+         as = JSON.parse(ss)
```

#### 5494. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39669` → after: `L39058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39058) · [Before (L39669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39669)

```diff
-         return KF(`invalid JSON: ${AF.message}`)
+         return Ps(`invalid JSON: ${Ys.message}`)
```

#### 5495. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39673` → after: `L39062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39062) · [Before (L39673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39673)

```diff
-           binding: new DF(cF, IF).compile(sF),
+           binding: new Ss(Ms, qs).compile(as),
```

#### 5496. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39694` → after: `L39083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39083) · [Before (L39694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39694)

```diff
-         for (const [IF, KF] of VF.e) this.inputIndexByName.set(IF, KF)
+         for (const [qs, Ps] of Gs.d) this.inputIndexByName.set(qs, Ps)
```

#### 5497. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39698` → after: `L39087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39087) · [Before (L39698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39698)

```diff
-         if (zF(cF, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), cF.format_version !== uF.d) throw new bF(`format_version must be "${uF.d}"`);
+         if (Os(Ms, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), Ms.format_version !== bs.e) throw new vs(`format_version must be "${bs.e}"`);
```

#### 5498. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39703` → after: `L39092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39092) · [Before (L39703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39703)

```diff
-             variables: sF,
+             variables: as,
```

#### 5499. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39710-L39711` → after: `L39099-L39100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39099-L39100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39099-L39100) · [Before (L39710-L39711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39710-L39711)

```diff
-             const IF = this.compileLayer(FF, `layers[${cF}]`);
-             if (oF.has(IF.name)) throw new bF(`two layers are named "${IF.name}"`);
+             const qs = this.compileLayer(ss, `layers[${Ms}]`);
+             if (Fs.has(qs.name)) throw new vs(`two layers are named "${qs.name}"`);
```

#### 5500. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39721` → after: `L39110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39110) · [Before (L39721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39721)

```diff
-             variables: sF,
+             variables: as,
```

#### 5501. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39724-L39725` → after: `L39113-L39114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39113-L39114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39113-L39114) · [Before (L39724-L39725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39724-L39725)

```diff
-           kF = (0, JF.i)(GF);
-         if (kF > JF.b) throw new bF(`its layers cost ${kF} to play each frame, over the ${JF.b} limit: use fewer layers or lighter clips`);
+           ds = (0, Ds.j)(Xs);
+         if (ds > Ds.e) throw new vs(`its layers cost ${ds} to play each frame, over the ${Ds.e} limit: use fewer layers or lighter clips`);
```

#### 5502. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39733-L39737` → after: `L39122-L39126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39122-L39126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39122-L39126) · [Before (L39733-L39737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39733-L39737)

```diff
-           const KF = `inputs.${FF}`;
-           if (!fF.test(FF) || this.inputIndexByName.has(FF)) throw new bF(`${KF}: input names must be identifiers distinct from the engine inputs`);
-           const sF = YF(cF[FF], KF);
-           zF(sF, ["from", "gate", "scale", "offset", "min", "max", "rise", "fall"], KF);
-           const AF = QF(sF.rise, 0, 0, 1e3, `${KF}.rise`),
+           const Ps = `inputs.${ss}`;
+           if (!Ws.test(ss) || this.inputIndexByName.has(ss)) throw new vs(`${Ps}: input names must be identifiers distinct from the engine inputs`);
+           const as = Bs(Ms[ss], Ps);
+           Os(as, ["from", "gate", "scale", "offset", "min", "max", "rise", "fall"], Ps);
+           const Ys = os(as.rise, 0, 0, 1e3, `${Ps}.rise`),
```

#### 5503. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39740-L39745` → after: `L39129-L39134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39129-L39134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39129-L39134) · [Before (L39740-L39745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39740-L39745)

```diff
-               from: this.engineInput(sF.from, `${KF}.from`),
-               gate: void 0 === sF.gate ? -1 : this.engineInput(sF.gate, `${KF}.gate`),
-               scale: QF(sF.scale, 1, -1e6, RF, `${KF}.scale`),
-               offset: QF(sF.offset, 0, -1e6, RF, `${KF}.offset`),
-               min: QF(sF.min, -1e6, -1e6, RF, `${KF}.min`),
-               max: QF(sF.max, RF, -1e6, RF, `${KF}.max`),
+               from: this.engineInput(as.from, `${Ps}.from`),
+               gate: void 0 === as.gate ? -1 : this.engineInput(as.gate, `${Ps}.gate`),
+               scale: os(as.scale, 1, -1e6, Us, `${Ps}.scale`),
+               offset: os(as.offset, 0, -1e6, Us, `${Ps}.offset`),
+               min: os(as.min, -1e6, -1e6, Us, `${Ps}.min`),
+               max: os(as.max, Us, -1e6, Us, `${Ps}.max`),
```

#### 5504. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39747` → after: `L39136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39136) · [Before (L39747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39747)

```diff
-               fall: QF(sF.fall, AF, 0, 1e3, `${KF}.fall`)
+               fall: os(as.fall, Ys, 0, 1e3, `${Ps}.fall`)
```

#### 5505. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39749-L39750` → after: `L39138-L39139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39138-L39139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39138-L39139) · [Before (L39749-L39750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39749-L39750)

```diff
-           if (uF.min > uF.max) throw new bF(`${KF}: min is above max`);
-           return this.inputIndexByName.set(FF, VF.i.Count + IF), uF
+           if (bs.min > bs.max) throw new vs(`${Ps}: min is above max`);
+           return this.inputIndexByName.set(ss, Gs.g.Count + qs), bs
```

#### 5506. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39758` → after: `L39147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39147) · [Before (L39758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39758)

```diff
-           sF = [],
+           as = [],
```

#### 5507. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39761` → after: `L39150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39150) · [Before (L39761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39761)

```diff
-           if (!fF.test(uF)) throw new bF(`variables.${uF}: variable names must be identifiers`);
+           if (!Ws.test(bs)) throw new vs(`variables.${bs}: variable names must be identifiers`);
```

#### 5508. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39763` → after: `L39152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39152) · [Before (L39763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39763)

```diff
-           if (AF.has(FF)) throw new bF(`variables.${uF}: another variable has this name in a different case`);
+           if (Ys.has(ss)) throw new vs(`variables.${bs}: another variable has this name in a different case`);
```

#### 5509. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39767` → after: `L39156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39156) · [Before (L39767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39767)

```diff
-             sF.push({
+             as.push({
```

#### 5510. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39769` → after: `L39158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39158) · [Before (L39769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39769)

```diff
-               value: QF(IF, 0, -1e6, RF, `variables.${uF}`)
+               value: os(qs, 0, -1e6, Us, `variables.${bs}`)
```

#### 5511. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39774` → after: `L39163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39163) · [Before (L39774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39774)

```diff
-           if (void 0 === iF) throw new bF(`variables.${uF} must be a number or name an engine input or one of the binding's inputs`);
+           if (void 0 === gs) throw new vs(`variables.${bs} must be a number or name an engine input or one of the binding's inputs`);
```

#### 5512. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39782` → after: `L39171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39171) · [Before (L39782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39782)

```diff
-           constants: sF
+           constants: as
```

#### 5513. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39789-L39791` → after: `L39178-L39180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39178-L39180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39178-L39180) · [Before (L39789-L39791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39789-L39791)

```diff
-         if ("string" !== typeof KF || !fF.test(KF)) throw new bF(`${cF}.name must be an identifier`);
-         cF = `layer "${KF}"`;
-         const sF = new Map;
+         if ("string" !== typeof Ps || !Ws.test(Ps)) throw new vs(`${Ms}.name must be an identifier`);
+         Ms = `layer "${Ps}"`;
+         const as = new Map;
```

#### 5514. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39795-L39796` → after: `L39184-L39185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39184-L39185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39184-L39185) · [Before (L39795-L39796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39795-L39796)

```diff
-           if (pF.some((FF => void 0 !== IF[FF]))) throw new bF(`${cF}: use either "states" or a single "clip"/"blend", not both`);
-           this.compileStates(YF(IF.states, `${cF}.states`), cF, sF), AF = null !== (iF = sF.get(uF.g)) && void 0 !== iF ? iF : null, sF.delete(uF.g)
+           if (Qs.some((ss => void 0 !== qs[ss]))) throw new vs(`${Ms}: use either "states" or a single "clip"/"blend", not both`);
+           this.compileStates(Bs(qs.states, `${Ms}.states`), Ms, as), Ys = null !== (gs = as.get(bs.f)) && void 0 !== gs ? gs : null, as.delete(bs.f)
```

#### 5515. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39803-L39807` → after: `L39192-L39196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39192-L39196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39192-L39196) · [Before (L39803-L39807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39803-L39807)

```diff
-           mode: GF(IF.mode, `${cF}.mode`),
-           bones: kF(IF.bones, `${cF}.bones`),
-           weight: void 0 === IF.weight ? oF(1) : this.valueSource(IF.weight, `${cF}.weight`),
-           transitionSeconds: QF(IF.transition, .2, 0, 10, `${cF}.transition`),
-           states: sF,
+           mode: Xs(qs.mode, `${Ms}.mode`),
+           bones: ds(qs.bones, `${Ms}.bones`),
+           weight: void 0 === qs.weight ? Fs(1) : this.valueSource(qs.weight, `${Ms}.weight`),
+           transitionSeconds: os(qs.transition, .2, 0, 10, `${Ms}.transition`),
+           states: as,
```

#### 5516. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39813` → after: `L39202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39202) · [Before (L39813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39813)

```diff
-         if (0 === KF.length || KF.length > 64) throw new bF(`${cF}.states must list 1-64 states`);
+         if (0 === Ps.length || Ps.length > 64) throw new vs(`${Ms}.states must list 1-64 states`);
```

#### 5517. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39815-L39816` → after: `L39204-L39205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39204-L39205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39204-L39205) · [Before (L39815-L39816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39815-L39816)

```diff
-           if (iF !== uF.g && !this.options.stateNames.has(iF)) throw new bF(`${cF}: "${iF}" is not a state of this target`);
-         const sF = new Set,
+           if (gs !== bs.f && !this.options.stateNames.has(gs)) throw new vs(`${Ms}: "${gs}" is not a state of this target`);
+         const as = new Set,
```

#### 5518. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39822-L39824` → after: `L39211-L39213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39211-L39213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39211-L39213) · [Before (L39822-L39824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39822-L39824)

```diff
-               if (!Object.prototype.hasOwnProperty.call(FF, iF)) throw new bF(`${cF}: "${KF}" shares "${iF}", which the layer does not define`);
-               if (sF.has(KF)) throw new bF(`${cF}: "${KF}" shares itself through a cycle`);
-               sF.add(KF);
+               if (!Object.prototype.hasOwnProperty.call(ss, gs)) throw new vs(`${Ms}: "${Ps}" shares "${gs}", which the layer does not define`);
+               if (as.has(Ps)) throw new vs(`${Ms}: "${Ps}" shares itself through a cycle`);
+               as.add(Ps);
```

#### 5519. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39828` → after: `L39217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39217) · [Before (L39828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39828)

```diff
-             const oF = this.compileState(iF, KF, `${cF} state "${KF}"`);
+             const Fs = this.compileState(gs, Ps, `${Ms} state "${Ps}"`);
```

#### 5520. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39836-L39837` → after: `L39225-L39226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39225-L39226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39225-L39226) · [Before (L39836-L39837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39836-L39837)

```diff
-         const sF = void 0 === KF.rate ? oF(1) : this.valueSource(KF.rate, `${IF}.rate`);
-         if (sF.input < 0 && sF.constant < 0) throw new bF(`${IF}.rate must not be negative`);
+         const as = void 0 === Ps.rate ? Fs(1) : this.valueSource(Ps.rate, `${qs}.rate`);
+         if (as.input < 0 && as.constant < 0) throw new vs(`${qs}.rate must not be negative`);
```

#### 5521. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39842` → after: `L39231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39231) · [Before (L39842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39842)

```diff
-             if (KF > 32 || Math.abs(IF - 1 / KF) > 5e-4) throw new bF(`${cF} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
+             if (Ps > 32 || Math.abs(qs - 1 / Ps) > 5e-4) throw new vs(`${Ms} must divide a cycle evenly into at most 32 parts (1, 0.5, 0.333, 0.25, ...)`);
```

#### 5522. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39844` → after: `L39233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39233) · [Before (L39844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39844)

```diff
-           }(KF.rest, `${IF}.rest`),
+           }(Ps.rest, `${qs}.rest`),
```

#### 5523. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39846` → after: `L39235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39235) · [Before (L39846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39846)

```diff
-             if (AF > 0 && !FF.some((FF => FF.strideBlocks > 0))) throw new bF(`${IF}.rest needs a clip with a stride, as only a gait comes to rest`);
+             if (Ys > 0 && !ss.some((ss => ss.strideBlocks > 0))) throw new vs(`${qs}.rest needs a clip with a stride, as only a gait comes to rest`);
```

#### 5524. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39850` → after: `L39239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39239) · [Before (L39850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39850)

```diff
-           if (void 0 !== KF.blend) throw new bF(`${IF}: use either "clip" or "blend"`);
+           if (void 0 !== Ps.blend) throw new vs(`${qs}: use either "clip" or "blend"`);
```

#### 5525. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39854` → after: `L39243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39243) · [Before (L39854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39854)

```diff
-               clip: this.clip(KF.clip, `${IF}.clip`),
+               clip: this.clip(Ps.clip, `${qs}.clip`),
```

#### 5526. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39856` → after: `L39245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39245) · [Before (L39856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39856)

```diff
-               strideBlocks: rF(KF.stride, `${IF}.stride`)
+               strideBlocks: zs(Ps.stride, `${qs}.stride`)
```

#### 5527. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39859` → after: `L39248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39248) · [Before (L39859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39859)

```diff
-             rate: sF,
+             rate: as,
```

#### 5528. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39863-L39866` → after: `L39252-L39255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39252-L39255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39252-L39255) · [Before (L39863-L39866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39863-L39866)

```diff
-         if (void 0 !== KF.stride) throw new bF(`${IF}: give each blend clip its own stride`);
-         if (void 0 === KF.blend) throw new bF(`${IF}: needs a "clip" or a "blend"`);
-         const iF = YF(KF.blend, `${IF}.blend`);
-         zF(iF, ["input", "clips"], `${IF}.blend`);
+         if (void 0 !== Ps.stride) throw new vs(`${qs}: give each blend clip its own stride`);
+         if (void 0 === Ps.blend) throw new vs(`${qs}: needs a "clip" or a "blend"`);
+         const gs = Bs(Ps.blend, `${qs}.blend`);
+         Os(gs, ["input", "clips"], `${qs}.blend`);
```

#### 5529. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39868-L39869` → after: `L39257-L39258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39257-L39258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39257-L39258) · [Before (L39868-L39869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39868-L39869)

```diff
-         if (!Array.isArray(GF) || 0 === GF.length || GF.length > 16) throw new bF(`${IF}.blend.clips must list 1-16 clips`);
-         const kF = GF.map(((FF, cF) => this.compileBlendChild(FF, `${IF}.blend.clips[${cF}]`)));
+         if (!Array.isArray(Xs) || 0 === Xs.length || Xs.length > 16) throw new vs(`${qs}.blend.clips must list 1-16 clips`);
+         const ds = Xs.map(((ss, Ms) => this.compileBlendChild(ss, `${qs}.blend.clips[${Ms}]`)));
```

#### 5530. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39871` → after: `L39260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39260) · [Before (L39871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39871)

```diff
-           if (kF[oF].at <= kF[oF - 1].at) throw new bF(`${IF}.blend.clips must be in increasing "at" order`);
+           if (ds[Fs].at <= ds[Fs - 1].at) throw new vs(`${qs}.blend.clips must be in increasing "at" order`);
```

#### 5531. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39875-L39876` → after: `L39264-L39265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39264-L39265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39264-L39265) · [Before (L39875-L39876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39875-L39876)

```diff
-           blendInput: this.input(iF.input, `${IF}.blend.input`),
-           rate: sF,
+           blendInput: this.input(gs.input, `${qs}.blend.input`),
+           rate: as,
```

#### 5532. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39886-L39887` → after: `L39275-L39276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39275-L39276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39275-L39276) · [Before (L39886-L39887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39886-L39887)

```diff
-         if (Array.isArray(FF) && (FF.length < 2 || FF.length > 3)) throw new bF(`${cF} must be [clip, at] or [clip, at, stride]`);
-         if (zF(IF, ["clip", "at", "stride"], cF), "number" !== typeof IF.at) throw new bF(`${cF}.at must be a number`);
+         if (Array.isArray(ss) && (ss.length < 2 || ss.length > 3)) throw new vs(`${Ms} must be [clip, at] or [clip, at, stride]`);
+         if (Os(qs, ["clip", "at", "stride"], Ms), "number" !== typeof qs.at) throw new vs(`${Ms}.at must be a number`);
```

#### 5533. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39889-L39891` → after: `L39278-L39280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39278-L39280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39278-L39280) · [Before (L39889-L39891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39889-L39891)

```diff
-           clip: this.clip(IF.clip, `${cF}.clip`),
-           at: QF(IF.at, 0, -1e6, RF, `${cF}.at`),
-           strideBlocks: rF(IF.stride, `${cF}.stride`)
+           clip: this.clip(qs.clip, `${Ms}.clip`),
+           at: os(qs.at, 0, -1e6, Us, `${Ms}.at`),
+           strideBlocks: zs(qs.stride, `${Ms}.stride`)
```

#### 5534. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39899-L39902` → after: `L39288-L39291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39288-L39291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39288-L39291) · [Before (L39899-L39902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39899-L39902)

```diff
-         for (const sF of IF) {
-           const FF = `actions.${sF}`;
-           if (!fF.test(sF)) throw new bF(`${FF}: action names must be identifiers`);
-           const IF = YF(cF[sF], FF);
+         for (const as of qs) {
+           const ss = `actions.${as}`;
+           if (!Ws.test(as)) throw new vs(`${ss}: action names must be identifiers`);
+           const qs = Bs(Ms[as], ss);
```

#### 5535. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39904-L39907` → after: `L39293-L39296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39293-L39296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39293-L39296) · [Before (L39904-L39907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39904-L39907)

```diff
-           const AF = this.clip(IF.clip, `${FF}.clip`);
-           if (uF.m.has(sF) && AF.clip.loop !== SF.e.Once) throw new bF(`${FF}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
-           KF.set(sF, {
-             name: sF,
+           const Ys = this.clip(qs.clip, `${ss}.clip`);
+           if (bs.l.has(as) && Ys.clip.loop !== ts.j.Once) throw new vs(`${ss}: the game plays this action, so its clip must end (not loop or hold on its last frame)`);
+           Ps.set(as, {
+             name: as,
```

#### 5536. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39909-L39912` → after: `L39298-L39301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39298-L39301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39298-L39301) · [Before (L39909-L39912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39909-L39912)

```diff
-             mode: void 0 === IF.mode ? uF.i.Override : GF(IF.mode, `${FF}.mode`),
-             bones: kF(IF.bones, `${FF}.bones`),
-             fadeInSeconds: QF(IF.fadeIn, .1, 0, 10, `${FF}.fadeIn`),
-             fadeOutSeconds: QF(IF.fadeOut, .1, 0, 10, `${FF}.fadeOut`)
+             mode: void 0 === qs.mode ? bs.h.Override : Xs(qs.mode, `${ss}.mode`),
+             bones: ds(qs.bones, `${ss}.bones`),
+             fadeInSeconds: os(qs.fadeIn, .1, 0, 10, `${ss}.fadeIn`),
+             fadeOutSeconds: os(qs.fadeOut, .1, 0, 10, `${ss}.fadeOut`)
```

#### 5537. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39918` → after: `L39307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39307) · [Before (L39918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39918)

```diff
-         if ("string" !== typeof FF || 0 === FF.length) throw new bF(`${cF} must name a clip`);
+         if ("string" !== typeof ss || 0 === ss.length) throw new vs(`${Ms} must name a clip`);
```

#### 5538. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39920-L39921` → after: `L39309-L39310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39309-L39310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39309-L39310) · [Before (L39920-L39921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39920-L39921)

```diff
-         if ("ambiguous" === IF) throw new bF(`${cF}: several clips are called "${FF}"; use the full animation name`);
-         if ("noClip" === IF) throw new bF(`${cF}: no clip named "${FF}"`);
+         if ("ambiguous" === qs) throw new vs(`${Ms}: several clips are called "${ss}"; use the full animation name`);
+         if ("noClip" === qs) throw new vs(`${Ms}: no clip named "${ss}"`);
```

#### 5539. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39925-L39926` → after: `L39314-L39315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39314-L39315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39314-L39315) · [Before (L39925-L39926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39925-L39926)

```diff
-         const IF = "string" === typeof FF ? VF.e.get(FF) : void 0;
-         if (void 0 === IF) throw new bF(`${cF} must be one of ${[...VF.e.keys()].join(", ")}`);
+         const qs = "string" === typeof ss ? Gs.d.get(ss) : void 0;
+         if (void 0 === qs) throw new vs(`${Ms} must be one of ${[...Gs.d.keys()].join(", ")}`);
```

#### 5540. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39931` → after: `L39320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39320) · [Before (L39931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39931)

```diff
-         if (void 0 === IF) throw new bF(`${cF} must name an engine input or one of the binding's inputs`);
+         if (void 0 === qs) throw new vs(`${Ms} must name an engine input or one of the binding's inputs`);
```

#### 5541. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39945` → after: `L39334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39334) · [Before (L39945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39945)

```diff
-     var CF = IF(40574);
+     var Hs = qs(40615);
```

#### 5542. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39952` → after: `L39341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39341) · [Before (L39952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39952)

```diff
-       XF = new Set([...KF.g, ...sF.q, dF]),
+       Ts = new Set([...Ps.n, ...as.t, Ls]),
```

#### 5543. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39956-L39957` → after: `L39345-L39346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39345-L39346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39345-L39346) · [Before (L39956-L39957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39956-L39957)

```diff
-       OF = new Set(AF.d),
-       UF = new Set([...KF.i.filter((FF => !TF.has(FF))), ...OF]),
+       Rs = new Set(Ys.c),
+       ys = new Set([...Ps.p.filter((ss => !xs.has(ss))), ...Rs]),
```

#### 5544. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39965` → after: `L39354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39354) · [Before (L39965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39965)

```diff
-       return mF(FF) ? HF : XF
+       return es(ss) ? fs : Ts
```

#### 5545. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39971-L39972` → after: `L39360-L39361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39360-L39361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39360-L39361) · [Before (L39971-L39972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39971-L39972)

```diff
-         KF = IF ? hF : UF,
-         sF = [],
+         Ps = qs ? Cs : ys,
+         as = [],
```

#### 5546. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39974-L39975` → after: `L39363-L39364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39363-L39364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39363-L39364) · [Before (L39974-L39975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39974-L39975)

```diff
-           sF.push({
-             severity: SF.b.Error,
+           as.push({
+             severity: ts.c.Error,
```

#### 5547. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39983-L39984` → after: `L39372-L39373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39372-L39373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39372-L39373) · [Before (L39983-L39984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39983-L39984)

```diff
-       if (!IF && (uF.length > xF || iF > aF)) return AF("animations", `${uF.length} files and ${iF} characters, over the ${xF} file or ${aF} character limit`), {
-         pool: new BF.e([]),
+       if (!qs && (bs.length > Ks || gs > ns)) return Ys("animations", `${bs.length} files and ${gs} characters, over the ${Ks} file or ${ns} character limit`), {
+         pool: new is.d([]),
```

#### 5548. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39987` → after: `L39376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39376) · [Before (L39987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39987)

```diff
-         diagnostics: sF
+         diagnostics: as
```

#### 5549. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L39995-L39997` → after: `L39384-L39386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39384-L39386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39384-L39386) · [Before (L39995-L39997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L39995-L39997)

```diff
-           sF = null === (GF = qF.exec(zF)) || void 0 === GF ? void 0 : GF[1];
-         if ("string" !== typeof cF || void 0 === sF) AF(zF, "not an animation file: name it <name>.animation.json or <name>.binding.json");
-         else if ("animation" === sF) {
+           as = null === (Xs = Is.exec(Os)) || void 0 === Xs ? void 0 : Xs[1];
+         if ("string" !== typeof Ms || void 0 === as) Ys(Os, "not an animation file: name it <name>.animation.json or <name>.binding.json");
+         else if ("animation" === as) {
```

#### 5550. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40003` → after: `L39392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39392) · [Before (L40003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40003)

```diff
-           void 0 !== FF && (rF.has(FF) ? AF(zF, `${FF} already has a clip file, ${rF.get(FF).name}`) : rF.set(FF, {
+           void 0 !== ss && (zs.has(ss) ? Ys(Os, `${ss} already has a clip file, ${zs.get(ss).name}`) : zs.set(ss, {
```

#### 5551. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40009` → after: `L39398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39398) · [Before (L40009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40009)

```diff
-           null === FF ? AF(zF, 'has no target: set "target" to the mob or vehicle it animates') : TF.has(FF) && !IF ? AF(zF, `packs can't animate ${FF}`) : KF.has(FF) ? oF.has(FF) ? AF(zF, `${FF} already has a binding, in ${oF.get(FF).name}`) : oF.set(FF, {
+           null === ss ? Ys(Os, 'has no target: set "target" to the mob or vehicle it animates') : xs.has(ss) && !qs ? Ys(Os, `packs can't animate ${ss}`) : Ps.has(ss) ? Fs.has(ss) ? Ys(Os, `${ss} already has a binding, in ${Fs.get(ss).name}`) : Fs.set(ss, {
```

#### 5552. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40012` → after: `L39401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39401) · [Before (L40012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40012)

```diff
-           }) : AF(zF, `${FF} isn't a mob or vehicle packs can animate`)
+           }) : Ys(Os, `${ss} isn't a mob or vehicle packs can animate`)
```

#### 5553. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40021-L40022` → after: `L39410-L39411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39410-L39411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39410-L39411) · [Before (L40021-L40022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40021-L40022)

```diff
-         QF = new BF.e(bF, (FF => kF.has(FF)));
-       sF.push(...QF.diagnostics);
+         os = new is.d(vs, (ss => ds.has(ss)));
+       as.push(...os.diagnostics);
```

#### 5554. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40026` → after: `L39415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39415) · [Before (L40026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40026)

```diff
-         pool: new BF.e([JF])
+         pool: new is.d([Ds])
```

#### 5555. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40032` → after: `L39421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39421) · [Before (L40032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40032)

```diff
-         diagnostics: sF
+         diagnostics: as
```

#### 5556. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40050` → after: `L39439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39439) · [Before (L40050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40050)

```diff
-         sF = FF.targetClips.get(IF),
+         as = ss.targetClips.get(qs),
```

#### 5557. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40053` → after: `L39442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39442) · [Before (L40053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40053)

```diff
-         const IF = void 0 === sF ? [FF.pool, cF.pool] : [sF.pool, FF.pool, cF.pool];
+         const qs = void 0 === as ? [ss.pool, Ms.pool] : [as.pool, ss.pool, Ms.pool];
```

#### 5558. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40059` → after: `L39448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39448) · [Before (L40059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40059)

```diff
-       if (void 0 === sF) return {
+       if (void 0 === as) return {
```

#### 5559. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40066` → after: `L39455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39455) · [Before (L40066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40066)

```diff
-         diagnostics: [gF(sF.file, `${IF} has no built-in animation to play these clips: add a binding for it`)]
+         diagnostics: [ms(as.file, `${qs} has no built-in animation to play these clips: add a binding for it`)]
```

#### 5560. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40068` → after: `L39457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39457) · [Before (L40068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40068)

```diff
-       const iF = MF(uF.text, `${sF.file} in the built-in ${IF} animation`, {
+       const gs = Es(bs.text, `${as.file} in the built-in ${qs} animation`, {
```

#### 5561. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40070` → after: `L39459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39459) · [Before (L40070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40070)

```diff
-         pools: [sF.pool, cF.pool]
+         pools: [as.pool, Ms.pool]
```

#### 5562. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40088` → after: `L39477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39477) · [Before (L40088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40088)

```diff
-           diagnostics: [...iF.diagnostics, gF(sF.file, `none of its clips replaces one the ${IF} plays (${[...FF].join(", ")}): they play only by name`)]
+           diagnostics: [...gs.diagnostics, ms(as.file, `none of its clips replaces one the ${qs} plays (${[...ss].join(", ")}): they play only by name`)]
```

#### 5563. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40096` → after: `L39485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39485) · [Before (L40096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40096)

```diff
-         severity: SF.b.Warning,
+         severity: ts.c.Warning,
```

#### 5564. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40102` → after: `L39491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39491) · [Before (L40102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40102)

```diff
-   40574: (FF, cF, IF) => {
+   40615: (ss, Ms, qs) => {
```

#### 5565. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40104` → after: `L39493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39493) · [Before (L40104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40104)

```diff
-       b: () => sF,
+       d: () => as,
```

#### 5566. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40108-L40109` → after: `L39497-L39498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39497-L39498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39497-L39498) · [Before (L40108-L40109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40108-L40109)

```diff
-     var KF = IF(40553);
-     class sF {
+     var Ps = qs(40576);
+     class as {
```

#### 5567. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40113` → after: `L39502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39502) · [Before (L40113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40113)

```diff
-           return this.mask(FF.bones, `layer "${FF.name}"`)
+           return this.mask(ss.bones, `layer "${ss.name}"`)
```

#### 5568. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40116` → after: `L39505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39505) · [Before (L40116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40116)

```diff
-         for (const KF of FF.actions.values()) this.boneIndices(KF.clip.clip), IF.set(KF.name, this.mask(KF.bones, `action "${KF.name}"`));
+         for (const Ps of ss.actions.values()) this.boneIndices(Ps.clip.clip), qs.set(Ps.name, this.mask(Ps.bones, `action "${Ps.name}"`));
```

#### 5569. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40131` → after: `L39520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39520) · [Before (L40131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40131)

```diff
-           this.animatesRig ||= FF.bones.some((FF => this.rig.namesBone(FF.name))), IF.length > 0 && this.warn(`${FF.id} animates bones ${this.rig.id} does not have: ${IF.map((FF=>FF.name)).join(", ")}`), this.boneIndicesByClip.set(FF, cF)
+           this.animatesRig ||= ss.bones.some((ss => this.rig.namesBone(ss.name))), qs.length > 0 && this.warn(`${ss.id} animates bones ${this.rig.id} does not have: ${qs.map((ss=>ss.name)).join(", ")}`), this.boneIndicesByClip.set(ss, Ms)
```

#### 5570. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40140` → after: `L39529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39529) · [Before (L40140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40140)

```diff
-           FF < 0 ? (this.missing.add(KF), this.warn(`${cF} masks bone ${KF}, which ${this.rig.id} does not have`)) : IF[FF] = 1
+           ss < 0 ? (this.missing.add(Ps), this.warn(`${Ms} masks bone ${Ps}, which ${this.rig.id} does not have`)) : qs[ss] = 1
```

#### 5571. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40146` → after: `L39535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39535) · [Before (L40146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40146)

```diff
-           severity: KF.b.Warning,
+           severity: Ps.c.Warning,
```

#### 5572. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40157-L40158` → after: `L39546-L39547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39546-L39547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39546-L39547) · [Before (L40157-L40158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40157-L40158)

```diff
-           for (const sF of FF.bones) {
-             const FF = sF.name.toLowerCase();
+           for (const as of ss.bones) {
+             const ss = as.name.toLowerCase();
```

#### 5573. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40179` → after: `L39568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39568) · [Before (L40179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40179)

```diff
-         for (const FF of null !== (cF = null === IF || void 0 === IF ? void 0 : IF.children) && void 0 !== cF ? cF : []) {
+         for (const ss of null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.children) && void 0 !== Ms ? Ms : []) {
```

#### 5574. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40185` → after: `L39574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39574) · [Before (L40185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40185)

```diff
-   40544: (FF, cF, IF) => {
+   40568: (ss, Ms, qs) => {
```

#### 5575. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40188-L40189` → after: `L39577-L39578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39577-L39578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39577-L39578) · [Before (L40188-L40189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40188-L40189)

```diff
-       h: () => YF,
-       j: () => RF,
+       f: () => Bs,
+       i: () => Us,
```

#### 5576. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40192-L40193` → after: `L39581-L39582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39581-L39582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39581-L39582) · [Before (L40192-L40193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40192-L40193)

```diff
-       u: () => BF,
-       y: () => JF
+       r: () => is,
+       u: () => Ds
```

#### 5577. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40195-L40196` → after: `L39584-L39585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39584-L39585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39584-L39585) · [Before (L40195-L40196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40195-L40196)

```diff
-     var KF = IF(40553),
-       sF = IF(40556);
+     var Ps = qs(40576),
+       as = qs(40585);
```

#### 5578. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40202` → after: `L39591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39591) · [Before (L40202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40202)

```diff
-       return "" === FF || "0" === FF || FF.length > sF.c ? FF : AF.test(FF) ? (-parseFloat(FF)).toString() : function(FF, cF) {
+       return "" === ss || "0" === ss || ss.length > as.b ? ss : Ys.test(ss) ? (-parseFloat(ss)).toString() : function(ss, Ms) {
```

#### 5579. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40206` → after: `L39595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39595) · [Before (L40206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40206)

```diff
-             sF = 0;
+             as = 0;
```

#### 5580. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40208` → after: `L39597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39597) · [Before (L40208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40208)

```diff
-             const AF = FF.indexOf("return ", sF);
+             const Ys = ss.indexOf("return ", as);
```

#### 5581. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40214-L40215` → after: `L39603-L39604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39603-L39604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39603-L39604) · [Before (L40214-L40215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40214-L40215)

```diff
-               sF = iF + 1
-             } else sF = GF(FF, uF) + 1
+               as = gs + 1
+             } else as = Xs(ss, bs) + 1
```

#### 5582. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40223-L40224` → after: `L39612-L39613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39612-L39613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39612-L39613) · [Before (L40223-L40224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40223-L40224)

```diff
-         if (-1 === KF) return FF.includes("=") ? `${FF};${cF("")}` : cF(FF);
-         const sF = FF.substring(0, KF),
+         if (-1 === Ps) return ss.includes("=") ? `${ss};${Ms("")}` : Ms(ss);
+         const as = ss.substring(0, Ps),
```

#### 5583. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40226` → after: `L39615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39615) · [Before (L40226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40226)

```diff
-         return AF.includes("=") ? `${FF};${cF("")}` : `${sF};${cF(AF)}`
+         return Ys.includes("=") ? `${ss};${Ms("")}` : `${as};${Ms(Ys)}`
```

#### 5584. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40233` → after: `L39622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39622) · [Before (L40233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40233)

```diff
-         sF = "";
+         as = "";
```

#### 5585. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40238` → after: `L39627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39627) · [Before (L40238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40238)

```diff
-             IF || cF || (sF += "+"), IF = !1;
+             qs || Ms || (as += "+"), qs = !1;
```

#### 5586. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40244` → after: `L39633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39633) · [Before (L40244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40244)

```diff
-               sF += "-", IF = !1;
+               as += "-", qs = !1;
```

#### 5587. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40247` → after: `L39636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39636) · [Before (L40247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40247)

```diff
-             "?:".includes(AF) ? (IF = !0, FF = AF) : IF ? (sF += "-", IF = !1) : "+-*/&|".includes(AF) && (FF = AF)
+             "?:".includes(Ys) ? (qs = !0, ss = Ys) : qs ? (as += "-", qs = !1) : "+-*/&|".includes(Ys) && (ss = Ys)
```

#### 5588. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40251` → after: `L39640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39640) · [Before (L40251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40251)

```diff
-         uF.includes(AF) ? KF++ : iF.includes(AF) && KF--, sF += AF
+         bs.includes(Ys) ? Ps++ : gs.includes(Ys) && Ps--, as += Ys
```

#### 5589. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40253` → after: `L39642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39642) · [Before (L40253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40253)

```diff
-       return sF
+       return as
```

#### 5590. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40280` → after: `L39669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39669) · [Before (L40280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40280)

```diff
-       if (!(IF >= 0 && IF <= YF)) throw new QF(`${cF}: keyframe time "${FF}" must be a number of seconds from 0 to ${YF}`);
+       if (!(qs >= 0 && qs <= Bs)) throw new os(`${Ms}: keyframe time "${ss}" must be a number of seconds from 0 to ${Bs}`);
```

#### 5591. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40288` → after: `L39677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39677) · [Before (L40288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40288)

```diff
-       throw new QF(`${cF}: lerp_mode ${JSON.stringify(IF)} is not supported (linear or catmullrom)`)
+       throw new os(`${Ms}: lerp_mode ${JSON.stringify(qs)} is not supported (linear or catmullrom)`)
```

#### 5592. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40294` → after: `L39683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39683) · [Before (L40294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40294)

```diff
-           sF = FF.post,
+           as = ss.post,
```

#### 5593. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40297-L40298` → after: `L39686-L39687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39686-L39687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39686-L39687) · [Before (L40297-L40298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40297-L40298)

```diff
-         const uF = Array.isArray(KF) && Array.isArray(sF) && KF.length === sF.length && KF.every(((FF, cF) => FF === sF[cF]));
-         if (sF && !uF && AF.push(VF(sF, cF, IF)), 0 === AF.length) throw new QF(`${IF}: a keyframe needs "post" and optionally "pre"`);
+         const bs = Array.isArray(Ps) && Array.isArray(as) && Ps.length === as.length && Ps.every(((ss, Ms) => ss === as[Ms]));
+         if (as && !bs && Ys.push(Gs(as, Ms, qs)), 0 === Ys.length) throw new os(`${qs}: a keyframe needs "post" and optionally "pre"`);
```

#### 5594. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40308` → after: `L39697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39697) · [Before (L40308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40308)

```diff
-           case KF.c.Position:
+           case Ps.f.Position:
```

#### 5595. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40310` → after: `L39699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39699) · [Before (L40310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40310)

```diff
-           case KF.c.Rotation:
+           case Ps.f.Rotation:
```

#### 5596. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40312` → after: `L39701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39701) · [Before (L40312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40312)

```diff
-           case KF.c.Scale:
+           case Ps.f.Scale:
```

#### 5597. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40317` → after: `L39706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39706) · [Before (L40317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40317)

```diff
-           if ("number" !== typeof IF && "string" !== typeof IF) throw new QF(`${cF}: vector elements must be numbers or Molang strings`);
+           if ("number" !== typeof qs && "string" !== typeof qs) throw new os(`${Ms}: vector elements must be numbers or Molang strings`);
```

#### 5598. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40322` → after: `L39711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39711) · [Before (L40322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40322)

```diff
-         if (3 !== FF.length) throw new QF(`${cF}: vectors must have 1 or 3 elements`);
+         if (3 !== ss.length) throw new os(`${Ms}: vectors must have 1 or 3 elements`);
```

#### 5599. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40325` → after: `L39714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39714) · [Before (L40325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40325)

```diff
-       throw new QF(`${IF}: values must be numbers, Molang strings or [x, y, z]`)
+       throw new os(`${qs}: values must be numbers, Molang strings or [x, y, z]`)
```

#### 5600. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40329` → after: `L39718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39718) · [Before (L40329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40329)

```diff
-       return "number" === typeof FF ? 0 === FF ? 0 : -FF : bF(FF)
+       return "number" === typeof ss ? 0 === ss ? 0 : -ss : vs(ss)
```

#### 5601. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40334-L40336` → after: `L39723-L39725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39723-L39725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39723-L39725) · [Before (L40334-L40336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40334-L40336)

```diff
-       for (let sF = 0; sF < FF.length; sF++) {
-         const AF = FF[sF],
-           uF = FF[sF + 1];
+       for (let as = 0; as < ss.length; as++) {
+         const Ys = ss[as],
+           bs = ss[as + 1];
```

#### 5602. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40350` → after: `L39739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39739) · [Before (L40350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40350)

```diff
-   40533: (FF, cF, IF) => {
+   40543: (ss, Ms, qs) => {
```

#### 5603. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40352` → after: `L39741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39741) · [Before (L40352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40352)

```diff
-       b: () => uI
+       d: () => vq
```

#### 5604. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40355` → after: `L39744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39744) · [Before (L40355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40355)

```diff
-       sF = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
+       as = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
```

#### 5605. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40458` → after: `L39847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39847) · [Before (L40458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40458)

```diff
-     var KI = IF(40536);
+     var Yq = qs(40551);
```

#### 5606. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40461` → after: `L39850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39850) · [Before (L40461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40461)

```diff
-       "Amphibious Buggy.binding.json": JSON.stringify(sF),
+       "Amphibious Buggy.binding.json": JSON.stringify(as),
```

#### 5607. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40571` → after: `L39960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39960) · [Before (L40571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40571)

```diff
-   40556: (FF, cF, IF) => {
+   40585: (ss, Ms, qs) => {
```

#### 5608. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40575` → after: `L39964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R39964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L39964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L39964) · [Before (L40575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40575)

```diff
-         sF = IF.evaluate,
+         as = qs.evaluate,
```

#### 5609. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40611` → after: `L40000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40000) · [Before (L40611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40611)

```diff
-             return FF => uF + sF(FF);
+             return ss => bs + as(ss);
```

#### 5610. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40613` → after: `L40002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40002) · [Before (L40613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40613)

```diff
-             return FF => uF - sF(FF);
+             return ss => bs - as(ss);
```

#### 5611. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40615` → after: `L40004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40004) · [Before (L40615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40615)

```diff
-             return FF => uF * sF(FF)
+             return ss => bs * as(ss)
```

#### 5612. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40618` → after: `L40007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40007) · [Before (L40618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40618)

```diff
-           const cF = sF(FF);
+           const Ms = as(ss);
```

#### 5613. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40646-L40649` → after: `L40035-L40038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40035-L40038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40035-L40038) · [Before (L40646-L40649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40646-L40649)

```diff
-       c: () => yF,
-       g: () => XF,
-       j: () => nF,
-       l: () => OF
+       b: () => ls,
+       e: () => Ts,
+       f: () => hs,
+       h: () => Rs
```

#### 5614. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40651` → after: `L40040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40040) · [Before (L40651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40651)

```diff
-     var sF = IF(40116);
+     var as = qs(40123);
```

#### 5615. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40678` → after: `L40067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40067) · [Before (L40678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40678)

```diff
-         in_out_quad: FF => FF < .5 ? 2 * FF * FF : (4 - 2 * FF) * FF - 1,
+         in_out_quad: ss => ss < .5 ? 2 * ss * ss : (4 - 2 * ss) * ss - 1,
```

#### 5616. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40681` → after: `L40070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40070) · [Before (L40681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40681)

```diff
-         in_out_cubic: FF => FF < .5 ? 4 * FF * FF * FF : (FF - 1) * (2 * FF - 2) * (2 * FF - 2) + 1,
+         in_out_cubic: ss => ss < .5 ? 4 * ss * ss * ss : (ss - 1) * (2 * ss - 2) * (2 * ss - 2) + 1,
```

#### 5617. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40684` → after: `L40073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40073) · [Before (L40684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40684)

```diff
-         in_out_quart: FF => FF < .5 ? 8 * FF * FF * FF * FF : 1 - 8 * (FF - 1) * (FF - 1) * (FF - 1) * (FF - 1),
+         in_out_quart: ss => ss < .5 ? 8 * ss * ss * ss * ss : 1 - 8 * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1),
```

#### 5618. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40687` → after: `L40076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40076) · [Before (L40687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40687)

```diff
-         in_out_quint: FF => FF < .5 ? 16 * FF * FF * FF * FF * FF : 1 + 16 * (FF - 1) * (FF - 1) * (FF - 1) * (FF - 1) * (FF - 1),
+         in_out_quint: ss => ss < .5 ? 16 * ss * ss * ss * ss * ss : 1 + 16 * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1) * (ss - 1),
```

#### 5619. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40690` → after: `L40079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40079) · [Before (L40690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40690)

```diff
-         in_out_expo: FF => 0 === FF || 1 === FF ? FF : 2 * FF < 1 ? .5 * 2 ** (10 * (2 * FF - 1)) : .5 * (2 - 2 ** (-10 * (2 * FF - 1))),
+         in_out_expo: ss => 0 === ss || 1 === ss ? ss : 2 * ss < 1 ? .5 * 2 ** (10 * (2 * ss - 1)) : .5 * (2 - 2 ** (-10 * (2 * ss - 1))),
```

#### 5620. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40707-L40708` → after: `L40096-L40097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40096-L40097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40096-L40097) · [Before (L40707-L40708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40707-L40708)

```diff
-         in_elastic: FF => 0 === FF || 1 === FF ? FF : -(2 ** (10 * (FF - 1))) * bF(FF - 1, .7),
-         out_elastic: FF => 0 === FF || 1 === FF ? FF : 2 ** (2 * FF * -10) * bF(2 * FF, .7) + 1,
+         in_elastic: ss => 0 === ss || 1 === ss ? ss : -(2 ** (10 * (ss - 1))) * vs(ss - 1, .7),
+         out_elastic: ss => 0 === ss || 1 === ss ? ss : 2 ** (2 * ss * -10) * vs(2 * ss, .7) + 1,
```

#### 5621. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40730` → after: `L40119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40119) · [Before (L40730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40730)

```diff
-         apply: cF => FF(cF * sF.c)
+         apply: Ms => ss(Ms * as.c)
```

#### 5622. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40738` → after: `L40127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40127) · [Before (L40738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40738)

```diff
-         apply: cF => FF(cF) / sF.c
+         apply: Ms => ss(Ms) / as.c
```

#### 5623. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40747` → after: `L40136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40136) · [Before (L40747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40747)

```diff
-         ["atan2", kF(((FF, cF) => Math.atan2(FF, cF) / sF.c))],
+         ["atan2", ds(((ss, Ms) => Math.atan2(ss, Ms) / as.c))],
```

#### 5624. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40750-L40751` → after: `L40139-L40140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40139-L40140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40139-L40140) · [Before (L40750-L40751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40750-L40751)

```diff
-           const KF = FF > IF ? IF : FF;
-           return KF < cF ? cF : KF
+           const Ps = ss > qs ? qs : ss;
+           return Ps < Ms ? Ms : Ps
```

#### 5625. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40756-L40758` → after: `L40145-L40147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40145-L40147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40145-L40147) · [Before (L40756-L40758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40756-L40758)

```diff
-             sF = rF(cF),
-             AF = Math.min(KF, sF),
-             uF = Math.max(KF, sF),
+             as = zs(Ms),
+             Ys = Math.min(Ps, as),
+             bs = Math.max(Ps, as),
```

#### 5626. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40780` → after: `L40169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40169) · [Before (L40780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40780)

```diff
-           return [`ease_${cF}`, cF.includes("elastic") || cF.includes("bounce") ? zF(KF, 2) : KF]
+           return [`ease_${Ms}`, Ms.includes("elastic") || Ms.includes("bounce") ? Os(Ps, 2) : Ps]
```

#### 5627. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40872-L40875` → after: `L40261-L40264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40261-L40264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40261-L40264) · [Before (L40872-L40875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40872-L40875)

```diff
-           const sF = PF(DF, FF, IF);
-           if (null !== sF) {
-             const KF = IF + sF[0].length;
-             if (KF < FF.length && CF.test(FF[KF])) throw new qF(`malformed number '${FF.slice(IF,KF+1)}'`, IF);
+           const as = ks(Ss, ss, qs);
+           if (null !== as) {
+             const Ps = qs + as[0].length;
+             if (Ps < ss.length && Hs.test(ss[Ps])) throw new Is(`malformed number '${ss.slice(qs,Ps+1)}'`, qs);
```

#### 5628. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40878` → after: `L40267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40267) · [Before (L40878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40878)

```diff
-               text: sF[1],
+               text: as[1],
```

#### 5629. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40893` → after: `L40282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40282) · [Before (L40893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40893)

```diff
-           if (void 0 === uF) throw new qF(`unexpected character '${KF}'`, IF);
+           if (void 0 === bs) throw new Is(`unexpected character '${Ps}'`, qs);
```

#### 5630. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40908` → after: `L40297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40297) · [Before (L40908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40908)

```diff
-       dF = FF => FF.kind === aF.End ? "end of expression" : `'${FF.text}'`;
+       Ls = ss => ss.kind === ns.End ? "end of expression" : `'${ss.text}'`;
```

#### 5631. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40958` → after: `L40347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40347) · [Before (L40958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40958)

```diff
-         if (this.depth--, null !== FF.constant) return SF(FF.constant) ? cF : IF;
+         if (this.depth--, null !== ss.constant) return ts(ss.constant) ? Ms : qs;
```

#### 5632. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40960` → after: `L40349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40349) · [Before (L40960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40960)

```diff
-           sF = cF.evaluate,
+           as = Ms.evaluate,
```

#### 5633. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40962` → after: `L40351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40351) · [Before (L40962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40962)

```diff
-         return this.compositeNode([FF, cF, IF], (FF => SF(KF(FF)) ? sF(FF) : AF(FF)))
+         return this.compositeNode([ss, Ms, qs], (ss => ts(Ps(ss)) ? as(ss) : Ys(ss)))
```

#### 5634. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40968-L40969` → after: `L40357-L40358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40357-L40358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40357-L40358) · [Before (L40968-L40969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40968-L40969)

```diff
-           const sF = this.peek(),
-             AF = sF.kind === aF.Operator ? tF.get(sF.text) : void 0;
+           const as = this.peek(),
+             Ys = as.kind === ns.Operator ? Zs.get(as.text) : void 0;
```

#### 5635. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40973` → after: `L40362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40362) · [Before (L40973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40973)

```diff
-             iF = null !== (IF = KF(sF.text, cF, uF)) && void 0 !== IF ? IF : RF(sF.text, cF.evaluate, uF.evaluate);
+             gs = null !== (qs = Ps(as.text, Ms, bs)) && void 0 !== qs ? qs : Us(as.text, Ms.evaluate, bs.evaluate);
```

#### 5636. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L40994` → after: `L40383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40383) · [Before (L40994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L40994)

```diff
-         throw new qF(`expected an expression but found ${dF(FF)}`, FF.offset)
+         throw new Is(`expected an expression but found ${Ls(ss)}`, ss.offset)
```

#### 5637. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41002-L41003` → after: `L40391-L40392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40391-L40392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40391-L40392) · [Before (L41002-L41003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41002-L41003)

```diff
-         if (-1 === KF) throw new qF(`unknown identifier '${FF.text}'`, FF.offset);
-         const sF = FF.text.slice(0, KF),
+         if (-1 === Ps) throw new Is(`unknown identifier '${ss.text}'`, ss.offset);
+         const as = ss.text.slice(0, Ps),
```

#### 5638. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41005` → after: `L40394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40394) · [Before (L41005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41005)

```diff
-         switch (sF) {
+         switch (as) {
```

#### 5639. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41009` → after: `L40398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40398) · [Before (L41009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41009)

```diff
-             if (void 0 === cF) throw new qF(`unknown query '${FF.text}'`, FF.offset);
+             if (void 0 === Ms) throw new Is(`unknown query '${ss.text}'`, ss.offset);
```

#### 5640. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41019` → after: `L40408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40408) · [Before (L41019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41019)

```diff
-             if (void 0 === cF) throw new qF(`unknown variable '${FF.text}'`, FF.offset);
+             if (void 0 === Ms) throw new Is(`unknown variable '${ss.text}'`, ss.offset);
```

#### 5641. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41029` → after: `L40418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40418) · [Before (L41029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41029)

```diff
-         throw new qF(null !== (cF = eF.get(sF)) && void 0 !== cF ? cF : `unknown identifier '${FF.text}'`, FF.offset)
+         throw new Is(null !== (Ms = cs.get(as)) && void 0 !== Ms ? Ms : `unknown identifier '${ss.text}'`, ss.offset)
```

#### 5642. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41033` → after: `L40422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40422) · [Before (L41033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41033)

```diff
-         if (FF.startsWith("random") || FF.startsWith("die_roll")) throw new qF(`'${cF.text}' is non-deterministic and not supported`, cF.offset);
+         if (ss.startsWith("random") || ss.startsWith("die_roll")) throw new Is(`'${Ms.text}' is non-deterministic and not supported`, Ms.offset);
```

#### 5643. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41035` → after: `L40424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40424) · [Before (L41035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41035)

```diff
-         if (void 0 === IF) throw new qF(`unknown function '${cF.text}'`, cF.offset);
+         if (void 0 === qs) throw new Is(`unknown function '${Ms.text}'`, Ms.offset);
```

#### 5644. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41044` → after: `L40433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40433) · [Before (L41044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41044)

```diff
-         if (KF.length !== IF.arity) throw new qF(`'${cF.text}' takes ${IF.arity} argument(s) but was given ${KF.length}`, cF.offset);
+         if (Ps.length !== qs.arity) throw new Is(`'${Ms.text}' takes ${qs.arity} argument(s) but was given ${Ps.length}`, Ms.offset);
```

#### 5645. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41046` → after: `L40435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40435) · [Before (L41046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41046)

```diff
-           apply: sF
+           apply: as
```

#### 5646. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41049` → after: `L40438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40438) · [Before (L41049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41049)

```diff
-           for (let oF = 1; oF < (null !== (bF = IF.cost) && void 0 !== bF ? bF : 1); oF++) {
+           for (let Fs = 1; Fs < (null !== (vs = qs.cost) && void 0 !== vs ? vs : 1); Fs++) {
```

#### 5647. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41053` → after: `L40442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40442) · [Before (L41053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41053)

```diff
-         return 1 === KF.length ? this.compositeNode(KF, (FF => sF(AF(FF), 0, 0))) : 2 === KF.length ? this.compositeNode(KF, (FF => sF(AF(FF), uF(FF), 0))) : this.compositeNode(KF, (FF => sF(AF(FF), uF(FF), iF(FF))))
+         return 1 === Ps.length ? this.compositeNode(Ps, (ss => as(Ys(ss), 0, 0))) : 2 === Ps.length ? this.compositeNode(Ps, (ss => as(Ys(ss), bs(ss), 0))) : this.compositeNode(Ps, (ss => as(Ys(ss), bs(ss), gs(ss))))
```

#### 5648. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41086` → after: `L40475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40475) · [Before (L41086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41086)

```diff
-           throw new qF(`expected '${FF}' but found ${dF(cF)}`, cF.offset)
+           throw new Is(`expected '${ss}' but found ${Ls(Ms)}`, Ms.offset)
```

#### 5649. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41091` → after: `L40480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40480) · [Before (L41091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41091)

```diff
-         if (FF.kind !== aF.End) throw new qF(`unexpected ${dF(FF)}`, FF.offset)
+         if (ss.kind !== ns.End) throw new Is(`unexpected ${Ls(ss)}`, ss.offset)
```

#### 5650. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41094` → after: `L40483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40483) · [Before (L41094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41094)

```diff
-     const hF = FF => Number.isFinite(FF) ? FF : 0;
+     const Cs = ss => Number.isFinite(ss) ? ss : 0;
```

#### 5651. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41106` → after: `L40495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40495) · [Before (L41106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41106)

```diff
-         if (FF.length > yF) throw new qF(`expression is longer than ${yF} characters`, yF);
+         if (ss.length > ls) throw new Is(`expression is longer than ${ls} characters`, ls);
```

#### 5652. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41120` → after: `L40509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40509) · [Before (L41120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41120)

```diff
-           error: `${IF.message} at offset ${IF.offset}`
+           error: `${qs.message} at offset ${qs.offset}`
```

#### 5653. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41126` → after: `L40515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40515) · [Before (L41126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41126)

```diff
-   41407: (FF, cF, IF) => {
+   41471: (ss, Ms, qs) => {
```

#### 5654. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41128-L41129` → after: `L40517-L40518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40517-L40518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40517-L40518) · [Before (L41128-L41129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41128-L41129)

```diff
-       e: () => TF,
-       f: () => dF
+       b: () => xs,
+       c: () => Ls
```

#### 5655. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41131-L41132` → after: `L40520-L40521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40520-L40521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40520-L40521) · [Before (L41131-L41132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41131-L41132)

```diff
-     var KF = IF(11284),
-       sF = IF(11322);
+     var Ps = qs(11282),
+       as = qs(11318);
```

#### 5656. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41141-L41143` → after: `L40530-L40532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40530-L40532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40530-L40532) · [Before (L41141-L41143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41141-L41143)

```diff
-     var uF = IF(11345),
-       iF = IF(41219),
-       bF = IF(11338);
+     var bs = qs(11333),
+       gs = qs(41275),
+       vs = qs(11331);
```

#### 5657. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41169` → after: `L40558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40558) · [Before (L41169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41169)

```diff
-     var YF = IF(11370);
+     var Bs = qs(11354);
```

#### 5658. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41171-L41172` → after: `L40560-L40561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40560-L40561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40560-L40561) · [Before (L41171-L41172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41171-L41172)

```diff
-     function zF(FF, cF, IF, KF, sF) {
-       return cF < YF.p || cF >= YF.p + YF.s || Math.floor(FF / YF.z) === Math.floor(KF / YF.z) && Math.floor(IF / YF.z) === Math.floor(sF / YF.z)
+     function Os(ss, Ms, qs, Ps, as) {
+       return Ms < Bs.q || Ms >= Bs.q + Bs.u || Math.floor(ss / Bs.z) === Math.floor(Ps / Bs.z) && Math.floor(qs / Bs.z) === Math.floor(as / Bs.z)
```

#### 5659. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41176-L41177` → after: `L40565-L40566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40565-L40566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40565-L40566) · [Before (L41176-L41177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41176-L41177)

```diff
-       SF = new Set(YF.T),
-       VF = new Set([...YF.T, "Belt Loader", "Fast Loader", JF]),
+       ts = new Set(Bs.G),
+       Gs = new Set([...Bs.G, "Belt Loader", "Fast Loader", Ds]),
```

#### 5660. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41190` → after: `L40579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40579) · [Before (L41190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41190)

```diff
-       return null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.meta.rootName) && void 0 !== cF ? cF : ""
+       return null !== (Ms = null === (qs = Ps.i[ss]) || void 0 === qs ? void 0 : qs.meta.rootName) && void 0 !== Ms ? Ms : ""
```

#### 5661. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41194` → after: `L40583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40583) · [Before (L41194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41194)

```diff
-       return pF(FF) === YF.h && (0, YF.$)(KF.g[FF].name)
+       return Qs(ss) === Bs.i && (0, Bs.R)(Ps.i[ss].name)
```

#### 5662. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L41196-L41197` → after: `L40585-L40586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R40585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L40585-L40586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/98.js#L40585-L40586) · [Before (L41196-L41197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/98.js#L41196-L41197)

```diff
-     var MF = IF(11329),
-       eF = IF(11359);
+     var Es = qs(11324),
+       cs = qs(11346);
```
