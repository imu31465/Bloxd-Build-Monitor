# Changed — Bundle Modifications Report (Part 071 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `71 / 76` (**396** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 070](part-070.md) · [Part 072 →](part-072.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (875 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed)

#### 525. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8321-L8322` → after: `L8321-L8322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8321-L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8321-L8322) · [Before (L8321-L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8321-L8322)

```diff
-                 const WW = iW.amount ? new xW.j(iW.amount.min, iW.amount.max + 1) : null,
-                   mW = null !== (OW = iW.itemAttributesDistribution) && void 0 !== OW ? OW : null;
+                 const CC = DC.amount ? new hC.k(DC.amount.min, DC.amount.max + 1) : null,
+                   oC = null !== (lC = DC.itemAttributesDistribution) && void 0 !== lC ? lC : null;
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8341` → after: `L8341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8341) · [Before (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8341)

```diff
-             const OW = Array(tW.k).fill(null);
+             const lC = Array(bC.m).fill(null);
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8349-L8351` → after: `L8349-L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8349-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8349-L8351) · [Before (L8349-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8349-L8351)

```diff
-                   lW = null !== (EW = null === (NW = ZW.amountDistribution) || void 0 === NW ? void 0 : NW.sample(WW)) && void 0 !== EW ? EW : null,
-                   AW = null !== (PW = null === (LW = ZW.attributesDistribution) || void 0 === LW ? void 0 : LW.sample(WW)) && void 0 !== PW ? PW : {},
-                   bW = null !== (cW = this.getEnchantmentAttributesForItem(WW, iW, xW)) && void 0 !== cW ? cW : {};
+                   kC = null !== (aC = null === (PC = cC.amountDistribution) || void 0 === PC ? void 0 : PC.sample(CC)) && void 0 !== aC ? aC : null,
+                   QC = null !== (AC = null === (KC = cC.attributesDistribution) || void 0 === KC ? void 0 : KC.sample(CC)) && void 0 !== AC ? AC : {},
+                   rC = null !== (LC = this.getEnchantmentAttributesForItem(CC, DC, hC)) && void 0 !== LC ? LC : {};
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8358` → after: `L8358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8358) · [Before (L8358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8358)

```diff
-                       ...null !== (wW = AW.customAttributes) && void 0 !== wW ? wW : {},
+                       ...null !== (vC = QC.customAttributes) && void 0 !== vC ? vC : {},
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8365` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8365) · [Before (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8365)

```diff
-             return (0, xW.o)(OW, WW), OW
+             return (0, hC.p)(lC, CC), lC
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8652` → after: `L8652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8652) · [Before (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8652)

```diff
-             name: `${WW} Pickaxe`,
+             name: `${CC} Pickaxe`,
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8656` → after: `L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8656) · [Before (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8656)

```diff
-             name: `${WW} Axe`,
+             name: `${CC} Axe`,
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8660` → after: `L8660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8660) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8660)

```diff
-             name: `${WW} Spade`,
+             name: `${CC} Spade`,
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8664` → after: `L8664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8664) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8664)

```diff
-             name: `${WW} Hoe`,
+             name: `${CC} Hoe`,
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8671)

```diff
-           if (iW < 0 || iW > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${iW}`);
+           if (DC < 0 || DC > 1) throw new Error(`Special arrow chance must be between 0 and 1, but is ${DC}`);
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8695` → after: `L8695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8695) · [Before (L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8695)

```diff
-             name: `${WW} Sword`,
+             name: `${CC} Sword`,
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8699` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8699) · [Before (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8699)

```diff
-             name: `${WW} Bow`,
+             name: `${CC} Bow`,
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8703` → after: `L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8703) · [Before (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8703)

```diff
-             name: `${WW} Crossbow`,
+             name: `${CC} Crossbow`,
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8716` → after: `L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8716) · [Before (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8716)

```diff
-           if (WW === pW.STONE) throw new Error(`${WW} armour is not supported`);
+           if (CC === FC.STONE) throw new Error(`${CC} armour is not supported`);
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8718` → after: `L8718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8718) · [Before (L8718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8718)

```diff
-               name: `${WW} Helmet`,
+               name: `${CC} Helmet`,
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8722` → after: `L8722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8722) · [Before (L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8722)

```diff
-               name: `${WW} Chestplate`,
+               name: `${CC} Chestplate`,
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8726` → after: `L8726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8726) · [Before (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8726)

```diff
-               name: `${WW} Gauntlets`,
+               name: `${CC} Gauntlets`,
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8730` → after: `L8730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8730) · [Before (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8730)

```diff
-               name: `${WW} Leggings`,
+               name: `${CC} Leggings`,
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8734` → after: `L8734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8734) · [Before (L8734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8734)

```diff
-               name: `${WW} Boots`,
+               name: `${CC} Boots`,
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8992` → after: `L8992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8992) · [Before (L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8992)

```diff
-               iW = new xW.g(`${WW}|lootChestIds`),
+               DC = new hC.h(`${CC}|lootChestIds`),
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L8996` → after: `L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR8996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8996) · [Before (L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L8996)

```diff
-               mW = this.lootChestInventoryDistribution.sample(new xW.g(`${WW}|lootChest`), OW);
+               oC = this.lootChestInventoryDistribution.sample(new hC.h(`${CC}|lootChest`), lC);
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9000` → after: `L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9000) · [Before (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9000)

```diff
-                   chestStr: (0, tW.B)(mW),
+                   chestStr: (0, bC.H)(oC),
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9010` → after: `L9010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9010) · [Before (L9010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9010)

```diff
-             this.seed = void 0, this.jZ = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
+             this.seed = void 0, this.kc = void 0, this.invisibleSolidBlockId = void 0, this.emptySpawnerBlockId = void 0, this.chestToLootChestBlockId = void 0, this.defaultSpawnerBlockId = void 0, this.mobTypeToSpawnerBlockId = void 0, this.prefabRadius = void 0, this.prefabCent … [truncated]
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9013` → after: `L9013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9013) · [Before (L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9013)

```diff
-               jZ: OW,
+               kc: lC,
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9019` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9019) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9019)

```diff
-             Ei.BLOCK_ID_MAPPINGS || (Ei.BLOCK_ID_MAPPINGS = new SW(mW)), dW || (dW = new lW(PW)), this.seed = iW, this.jZ = OW, this.invisibleSolidBlockId = mW["Invisible Solid"].id, this.emptySpawnerBlockId = mW["Empty Spawner Block"].id, this.chestToLootChestBlockId = new wW.b( … [truncated]
+             aD.BLOCK_ID_MAPPINGS || (aD.BLOCK_ID_MAPPINGS = new nC(oC)), dC || (dC = new kC(AC)), this.seed = DC, this.kc = lC, this.invisibleSolidBlockId = oC["Invisible Solid"].id, this.emptySpawnerBlockId = oC["Empty Spawner Block"].id, this.chestToLootChestBlockId = new vC.e( … [truncated]
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9026` → after: `L9026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9026) · [Before (L9026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9026)

```diff
-             for (const EW of NW.l) tW[EW] = mW[`${EW} Spawner Block`].id;
+             for (const aC of PC.u) bC[aC] = oC[`${aC} Spawner Block`].id;
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9041` → after: `L9041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9041) · [Before (L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9041)

```diff
-                   cW = new EW.b(`prefab|${WW}|${PW}`, LW.minDistanceBetweenPrefabs, !1, !0, iW, mW, OW, null, !0)
+                   LC = new aC.b(`prefab|${CC}|${AC}`, KC.minDistanceBetweenPrefabs, !1, !0, DC, oC, lC, null, !0)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9055` → after: `L9055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9055) · [Before (L9055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9055)

```diff
-             return new xW.g(`${WW}|${iW}|${this.seed}|prefabGenerator`)
+             return new hC.h(`${CC}|${DC}|${this.seed}|prefabGenerator`)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9084` → after: `L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9084) · [Before (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9084)

```diff
-               wW = this.jZ >> 1,
+               vC = this.kc >> 1,
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9086` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9086) · [Before (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9086)

```diff
-               xW = WW + this.jZ + this.prefabRadius,
+               hC = CC + this.kc + this.prefabRadius,
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9088` → after: `L9088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9088) · [Before (L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9088)

```diff
-               AW = iW + this.jZ + this.prefabRadius;
+               QC = DC + this.kc + this.prefabRadius;
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9096` → after: `L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9096) · [Before (L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9096)

```diff
-                 if (jW === NW.k.SURFACE && kW === NW.i.VERY_HIGH && !LW.regionMayHaveVeryHighSurfacePrefabs(tW, lW, xW, AW)) continue;
+                 if (yC === PC.q.SURFACE && XC === PC.n.VERY_HIGH && !KC.regionMayHaveVeryHighSurfacePrefabs(bC, kC, hC, QC)) continue;
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9106` → after: `L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9106) · [Before (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9106)

```diff
-                   if (jW === NW.k.SURFACE && !wW.canPlaceSurfacePrefab(iW, LW)) continue;
+                   if (yC === PC.q.SURFACE && !vC.canPlaceSurfacePrefab(DC, KC)) continue;
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9125` → after: `L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9125) · [Before (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9125)

```diff
-                       console.error(`Invalid prefab rotation: ${sW}`)
+                       console.error(`Invalid prefab rotation: ${RC}`)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9142` → after: `L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9142) · [Before (L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9142)

```diff
-                   if (jW === NW.k.SURFACE && null !== wW.maxSurfacePrefabRelief) {
+                   if (yC === PC.q.SURFACE && null !== vC.maxSurfacePrefabRelief) {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9149` → after: `L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9149) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9149)

```diff
-                   const HW = new ZW.c;
+                   const sC = new cC.e;
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9157` → after: `L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9157) · [Before (L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9157)

```diff
-                   const nW = new ZW.c;
+                   const ZC = new cC.e;
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9188` → after: `L9188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9188) · [Before (L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9188)

```diff
-                 const mW = EW.getOrGenerate(WW + tW, iW + OW, NW.f.GroundHeight);
+                 const oC = aC.getOrGenerate(CC + bC, DC + lC, PC.g.GroundHeight);
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9209-L9210` → after: `L9209-L9210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9209-L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9209-L9210) · [Before (L9209-L9210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9209-L9210)

```diff
-                 Am: WW,
-                 bm: OW
+                 YD: CC,
+                 ND: lC
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9223` → after: `L9223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9223) · [Before (L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9223)

```diff
-                   if (OW.getOrGenerate(wW, WW, NW.f.WaterHeight) !== PW.s) return {
+                   if (lC.getOrGenerate(vC, CC, PC.g.WaterHeight) !== AC.s) return {
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9227` → after: `L9227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9227) · [Before (L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9227)

```diff
-                   const iW = OW.getOrGenerate(wW, WW, NW.f.GroundHeight);
+                   const DC = lC.getOrGenerate(vC, CC, PC.g.GroundHeight);
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9232` → after: `L9232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9232) · [Before (L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9232)

```diff
-                   if (JW.c.isNearFixedPointPrefab(wW, WW, EW)) return {
+                   if (SC.b.isNearFixedPointPrefab(vC, CC, aC)) return {
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9279-L9280` → after: `L9279-L9280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9279-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9279-L9280) · [Before (L9279-L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9279-L9280)

```diff
-             if (LW === this.emptySpawnerBlockId && (LW = null !== (cW = mW.spawnerBlockLocationToBlockId.get(WW, iW, OW)) && void 0 !== cW ? cW : this.defaultSpawnerBlockId), LW < 0) return LW;
-             if (LW = null !== (NW = null === (PW = mW.blockIdMapping) || void 0 === PW ? void 0 : PW[LW]) && void 0 !== NW ? NW : LW, void 0 !== this.chestToLootChestBlockId.reverseGet(LW)) {
+             if (KC === this.emptySpawnerBlockId && (KC = null !== (LC = oC.spawnerBlockLocationToBlockId.get(CC, DC, lC)) && void 0 !== LC ? LC : this.defaultSpawnerBlockId), KC < 0) return KC;
+             if (KC = null !== (PC = null === (AC = oC.blockIdMapping) || void 0 === AC ? void 0 : AC[KC]) && void 0 !== PC ? PC : KC, void 0 !== this.chestToLootChestBlockId.reverseGet(KC)) {
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9282` → after: `L9282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9282) · [Before (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9282)

```diff
-               const NW = null !== (wW = mW.chestLocationToQuality.get(WW, iW, OW)) && void 0 !== wW ? wW : Ei.DEFAULT_CHEST_QUALITY,
+               const PC = null !== (vC = oC.chestLocationToQuality.get(CC, DC, lC)) && void 0 !== vC ? vC : aD.DEFAULT_CHEST_QUALITY,
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9309` → after: `L9309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9309) · [Before (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9309)

```diff
-             } = WW, NW = yW()(new Int32Array(OW * mW * EW), [OW, mW, EW]), PW = new ZW.c;
+             } = CC, PC = uC()(new Int32Array(lC * oC * aC), [lC, oC, aC]), AC = new cC.e;
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9311` → after: `L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9311) · [Before (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9311)

```diff
-             const cW = new ZW.c;
+             const LC = new cC.e;
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9313-L9317` → after: `L9313-L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9313-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9313-L9317) · [Before (L9313-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9313-L9317)

```diff
-             for (let wW = 0; wW < OW; wW += tW.A)
-               for (let iW = 0; iW < mW; iW += tW.A)
-                 for (let ZW = 0; ZW < EW; ZW += tW.A) {
-                   const xW = yW()(new Uint16Array(tW.A * tW.A * tW.A), [tW.A, tW.A, tW.A]),
-                     lW = WW.schematic.getRLEChunk((0, tW.U)(wW), (0, tW.U)(iW), (0, tW.U)(ZW));
+             for (let vC = 0; vC < lC; vC += bC.D)
+               for (let DC = 0; DC < oC; DC += bC.D)
+                 for (let cC = 0; cC < aC; cC += bC.D) {
+                   const hC = uC()(new Uint16Array(bC.D * bC.D * bC.D), [bC.D, bC.D, bC.D]),
+                     kC = CC.schematic.getRLEChunk((0, bC.$)(vC), (0, bC.$)(DC), (0, bC.$)(cC));
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9319-L9321` → after: `L9319-L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9319-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9319-L9321) · [Before (L9319-L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9319-L9321)

```diff
-                   const AW = Math.min(tW.A, OW - wW),
-                     bW = Math.min(tW.A, mW - iW),
-                     jW = Math.min(tW.A, EW - ZW);
+                   const QC = Math.min(bC.D, lC - vC),
+                     rC = Math.min(bC.D, oC - DC),
+                     yC = Math.min(bC.D, aC - cC);
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9330` → after: `L9330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9330) · [Before (L9330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9330)

```diff
-                         else if (this.emptySpawnerBlockId === LW) cW.get(tW, lW, AW) || console.error(`Empty spawner block found in prefab ${WW.schematic.name} at (${tW}, ${lW}, ${AW}) with no mob type specified. Defaulting to "${Ei.DEFAULT_MOB_TYPE}" mob type.`);
+                         else if (this.emptySpawnerBlockId === KC) LC.get(bC, kC, QC) || console.error(`Empty spawner block found in prefab ${CC.schematic.name} at (${bC}, ${kC}, ${QC}) with no mob type specified. Defaulting to "${aD.DEFAULT_MOB_TYPE}" mob type.`);
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9333` → after: `L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9333) · [Before (L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9333)

```diff
-                           void 0 !== iW && (PW.get(tW, lW, AW) || console.error(`Chest found in prefab ${WW.schematic.name} at (${tW}, ${lW}, ${AW}) with no quality specified. Defaulting to "${Ei.DEFAULT_CHEST_QUALITY}" quality.`), LW = iW)
+                           void 0 !== DC && (AC.get(bC, kC, QC) || console.error(`Chest found in prefab ${CC.schematic.name} at (${bC}, ${kC}, ${QC}) with no quality specified. Defaulting to "${aD.DEFAULT_CHEST_QUALITY}" quality.`), KC = DC)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9359-L9360` → after: `L9359-L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9359-L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9359-L9360) · [Before (L9359-L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9359-L9360)

```diff
-             Am: iW,
-             bm: iW + OW.dimensionY - 1,
+             YD: DC,
+             ND: DC + lC.dimensionY - 1,
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9370` → after: `L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9370) · [Before (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9370)

```diff
-           }(WW, WW.shouldSwapXZ ? OW : iW)
+           }(CC, CC.shouldSwapXZ ? lC : DC)
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9377` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9377) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9377)

```diff
-           }(WW, WW.shouldSwapXZ ? iW : OW)
+           }(CC, CC.shouldSwapXZ ? DC : lC)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9400` → after: `L9400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9400) · [Before (L9400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9400)

```diff
-             const OW = new mW.e(2 * WW + 1, [-WW, -WW]);
+             const lC = new oC.f(2 * CC + 1, [-CC, -CC]);
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9409` → after: `L9409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9409) · [Before (L9409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9409)

```diff
-             this.jZ = OW, this.seed = mW, this.blockMetadata = NW, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
+             this.kc = lC, this.seed = oC, this.blockMetadata = PC, this.maxTreeRadius = void 0, this.treePointGen = void 0, this.minTreeHeight = 4, this.maxTreeHeight = 7, this.treeInfos = void 0, this.canopyInfos = void 0, this.deadWoodIds = void 0;
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9412` → after: `L9412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9412) · [Before (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9412)

```diff
-                 [tW.v.Maple]: {
+                 [bC.y.Maple]: {
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9420` → after: `L9420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9420) · [Before (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9420)

```diff
-                 [tW.v.Pine]: {
+                 [bC.y.Pine]: {
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9430` → after: `L9430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9430) · [Before (L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9430)

```diff
-                 [tW.v.Plum]: {
+                 [bC.y.Plum]: {
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9438` → after: `L9438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9438) · [Before (L9438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9438)

```diff
-                 [tW.v.Cedar]: {
+                 [bC.y.Cedar]: {
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9446` → after: `L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9446) · [Before (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9446)

```diff
-                 [tW.v.Aspen]: {
+                 [bC.y.Aspen]: {
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9456` → after: `L9456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9456) · [Before (L9456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9456)

```diff
-                 [tW.v.Jungle]: {
+                 [bC.y.Jungle]: {
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9466` → after: `L9466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9466) · [Before (L9466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9466)

```diff
-                 [tW.v.Palm]: {
+                 [bC.y.Palm]: {
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9476` → after: `L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9476) · [Before (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9476)

```diff
-                 [tW.v.AutumnMaple]: {
+                 [bC.y.AutumnMaple]: {
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9484` → after: `L9484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9484) · [Before (L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9484)

```diff
-                 [tW.v.Pear]: {
+                 [bC.y.Pear]: {
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9494` → after: `L9494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9494) · [Before (L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9494)

```diff
-                 [tW.v.Cherry]: {
+                 [bC.y.Cherry]: {
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9504` → after: `L9504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9504) · [Before (L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9504)

```diff
-                 [tW.v.Spectral]: {
+                 [bC.y.Spectral]: {
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9512` → after: `L9512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9512) · [Before (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9512)

```diff
-                 [tW.v.Mango]: {
+                 [bC.y.Mango]: {
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9522` → after: `L9522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9522) · [Before (L9522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9522)

```diff
-                 [tW.v.AutumnAspen]: {
+                 [bC.y.AutumnAspen]: {
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9532` → after: `L9532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9532) · [Before (L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9532)

```diff
-                 [tW.v.Dead]: {
+                 [bC.y.Dead]: {
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9542` → after: `L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9542) · [Before (L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9542)

```diff
-                 [tW.v.FallenLog]: {
+                 [bC.y.FallenLog]: {
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9552-L9553` → after: `L9552-L9553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9552-L9553) · [Before (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9552-L9553)

```diff
-               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((WW => NW[WW].id)), this.maxTreeRadius = WW.maxTreeRadius, this.jZ <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
-             if (this.jZ <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
+               }, this.deadWoodIds = ["Barkless Maple Log", "Barkless Maple Log", "Barkless Pine Log", "Barkless Cedar Log"].map((CC => PC[CC].id)), this.maxTreeRadius = CC.maxTreeRadius, this.kc <= 2 * this.maxTreeRadius + 1) throw new Error("Tree radius is too large for chunk si … [truncated]
+             if (this.kc <= this.maxTreeHeight) throw new Error("Max tree height is too large for chunk size");
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9627` → after: `L9627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9627) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9627)

```diff
-               if (WW.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${WW.radius} for canopy type "${EW}" is larger than tree radius ${this.maxTreeRadius}`)
+               if (CC.radius > this.maxTreeRadius) throw new Error(`Canopy radius ${CC.radius} for canopy type "${aC}" is larger than tree radius ${this.maxTreeRadius}`)
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9631` → after: `L9631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9631) · [Before (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9631)

```diff
-             for (const EW of WW.biomeSelector.Dm) EW.biome.treeMinDist && (LW = Math.min(LW, EW.biome.treeMinDist), cW = Math.max(cW, EW.biome.treeMinDist));
+             for (const aC of CC.biomeSelector.Xl) aC.biome.treeMinDist && (KC = Math.min(KC, aC.biome.treeMinDist), LC = Math.max(LC, aC.biome.treeMinDist));
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9640-L9641` → after: `L9640-L9641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9640-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9640-L9641) · [Before (L9640-L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9640-L9641)

```diff
-             for (let lW = WW - this.maxTreeRadius; lW < WW + this.jZ + this.maxTreeRadius; lW++)
-               for (let WW = iW - this.maxTreeRadius; WW < iW + this.jZ + this.maxTreeRadius; WW++) {
+             for (let kC = CC - this.maxTreeRadius; kC < CC + this.kc + this.maxTreeRadius; kC++)
+               for (let CC = DC - this.maxTreeRadius; CC < DC + this.kc + this.maxTreeRadius; CC++) {
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9645-L9646` → after: `L9645-L9646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9645-L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9645-L9646) · [Before (L9645-L9646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9645-L9646)

```diff
-                   if (iW.getTotalTreeChance() <= 0 && console.error("Biome", iW, "has 0 total tree chance"), OW.getOrGenerate(lW, WW, NW.f.WaterHeight) !== PW.s) continue;
-                   const mW = OW.getOrGenerate(lW, WW, NW.f.GroundHeight);
+                   if (DC.getTotalTreeChance() <= 0 && console.error("Biome", DC, "has 0 total tree chance"), lC.getOrGenerate(kC, CC, PC.g.WaterHeight) !== AC.s) continue;
+                   const oC = lC.getOrGenerate(kC, CC, PC.g.GroundHeight);
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9649-L9650` → after: `L9649-L9650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9649-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9649-L9650) · [Before (L9649-L9650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9649-L9650)

```diff
-                   if (JW.c.isNearFixedPointPrefab(lW, WW, wW)) continue;
-                   const AW = new xW.g(`${lW}${WW}${this.seed}treeHeight`),
+                   if (SC.b.isNearFixedPointPrefab(kC, CC, vC)) continue;
+                   const QC = new hC.h(`${kC}${CC}${this.seed}treeHeight`),
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9656` → after: `L9656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9656) · [Before (L9656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9656)

```diff
-                   if (bW === tW.v.FallenLog) {
+                   if (rC === bC.y.FallenLog) {
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9659` → after: `L9659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9659) · [Before (L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9659)

```diff
-                       if (OW.getOrGenerate(0 === UW ? lW + iW : lW, 0 === UW ? WW : WW + iW, NW.f.GroundHeight) !== mW) {
+                       if (lC.getOrGenerate(0 === iC ? kC + DC : kC, 0 === iC ? CC : CC + DC, PC.g.GroundHeight) !== oC) {
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9680-L9681` → after: `L9680-L9681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9680-L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9680-L9681) · [Before (L9680-L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9680-L9681)

```diff
-               NW = null !== (OW = EW.minHeight) && void 0 !== OW ? OW : this.minTreeHeight,
-               PW = null !== (mW = EW.maxHeight) && void 0 !== mW ? mW : this.maxTreeHeight;
+               PC = null !== (lC = aC.minHeight) && void 0 !== lC ? lC : this.minTreeHeight,
+               AC = null !== (oC = aC.maxHeight) && void 0 !== oC ? oC : this.maxTreeHeight;
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9696-L9697` → after: `L9696-L9697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9696-L9697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9696-L9697) · [Before (L9696-L9697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9696-L9697)

```diff
-               const EW = new xW.g(`${NW.treeX}|${NW.treeZ}|${NW.trunkBase}|tree`);
-               if (NW.treeType === tW.v.Dead || NW.treeType === tW.v.FallenLog) {
+               const aC = new hC.h(`${PC.treeX}|${PC.treeZ}|${PC.trunkBase}|tree`);
+               if (PC.treeType === bC.y.Dead || PC.treeType === bC.y.FallenLog) {
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9714` → after: `L9714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9714) · [Before (L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9714)

```diff
-                 EW >= iW && EW < iW + this.jZ && NW >= OW && NW < OW + this.jZ && LW >= mW && LW < mW + this.jZ && WW.set(EW - iW, NW - OW, LW - mW, PW)
+                 aC >= DC && aC < DC + this.kc && PC >= lC && PC < lC + this.kc && KC >= oC && KC < oC + this.kc && CC.set(aC - DC, PC - lC, KC - oC, AC)
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9716` → after: `L9716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9716) · [Before (L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9716)

```diff
-             if (EW.treeType === tW.v.FallenLog) {
+             if (aC.treeType === bC.y.FallenLog) {
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9718` → after: `L9718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9718) · [Before (L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9718)

```diff
-               for (let WW = -1; WW < ZW - 1; WW++) xW(0 === EW.vineDir ? LW + WW : LW, wW, 0 === EW.vineDir ? cW : cW + WW);
+               for (let CC = -1; CC < cC - 1; CC++) hC(0 === aC.vineDir ? KC + CC : KC, vC, 0 === aC.vineDir ? LC : LC + CC);
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9743` → after: `L9743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9743) · [Before (L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9743)

```diff
-               bW = Math.min(lW, OW + this.jZ - 1);
+               rC = Math.min(kC, lC + this.kc - 1);
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9746` → after: `L9746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9746) · [Before (L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9746)

```diff
-               UW = Math.min(PW + ZW.radius, iW + this.jZ - 1);
+               iC = Math.min(AC + cC.radius, DC + this.kc - 1);
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9749` → after: `L9749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9749) · [Before (L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9749)

```diff
-               sW = Math.min(LW + ZW.radius, mW + this.jZ - 1);
+               RC = Math.min(KC + cC.radius, oC + this.kc - 1);
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9824` → after: `L9824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9824) · [Before (L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9824)

```diff
-               if (bW !== li.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${bW}`);
+               if (rC !== kD.SOMETIMES) return void console.error(`Invalid canopy-generation type: ${rC}`);
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9831-L9833` → after: `L9831-L9833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9831-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9831-L9833) · [Before (L9831-L9833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9831-L9833)

```diff
-             const PW = iW + this.jZ,
-               LW = OW + this.jZ,
-               cW = mW + this.jZ,
+             const AC = DC + this.kc,
+               KC = lC + this.kc,
+               LC = oC + this.kc,
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9859` → after: `L9859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9859) · [Before (L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9859)

```diff
-             const iW = this.jZ >> 1,
+             const DC = this.kc >> 1,
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9881` → after: `L9881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9881) · [Before (L9881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9881)

```diff
-         var ji = OW(41304);
+         var yD = lC(42307);
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9885` → after: `L9885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9885) · [Before (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9885)

```diff
-             this.biomeSelector = WW, this.noWaterHeightmapGenerator = iW, this.hydrology = OW, this.lakeRadiusNoiseModifier = NW, this.seed = PW, this.needOutsideWaterDist = cW, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
+             this.biomeSelector = CC, this.noWaterHeightmapGenerator = DC, this.hydrology = lC, this.lakeRadiusNoiseModifier = PC, this.seed = AC, this.needOutsideWaterDist = LC, this.distApart = 64, this.minRadius = 14, this.maxRadius = 30, this.minGapFromHydrologyWater = 12, thi … [truncated]
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9895` → after: `L9895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9895) · [Before (L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9895)

```diff
-               if ((0, mW.J)(ZW, WW, iW) > NW) continue;
+               if ((0, oC.I)(cC, CC, DC) > PC) continue;
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9899` → after: `L9899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9899) · [Before (L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9899)

```diff
-               const EW = (0, mW.G)(OW.origin, WW, iW),
+               const aC = (0, oC.H)(lC.origin, CC, DC),
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9916` → after: `L9916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9916) · [Before (L9916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9916)

```diff
-             if (!(0, tW.K)(iW)) return iW.lake;
+             if (!(0, bC.O)(DC)) return DC.lake;
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9929` → after: `L9929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9929) · [Before (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9929)

```diff
-             } = this, NW = new xW.g(`${WW[0]}|${WW[1]}${this.seed}oasisLake`), PW = this.hydrology.getHydrologyWaterGenInfo(WW[0], WW[1]), LW = Math.floor(PW.distFromWater - PW.waterRadius - EW);
+             } = this, PC = new hC.h(`${CC[0]}|${CC[1]}${this.seed}oasisLake`), AC = this.hydrology.getHydrologyWaterGenInfo(CC[0], CC[1]), KC = Math.floor(AC.distFromWater - AC.waterRadius - aC);
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9949` → after: `L9949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9949) · [Before (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9949)

```diff
-             this.biomeSelector = WW, this.noWaterHeightmapGenerator = iW, this.needOutsideWaterBodyDist = PW, this.Um = cW, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
+             this.biomeSelector = CC, this.noWaterHeightmapGenerator = DC, this.needOutsideWaterBodyDist = AC, this.Cl = LC, this.gridSize = 224, this.cellCenterMaxOffset = void 0, this.maxRiverSettings = {
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9961` → after: `L9961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9961) · [Before (L9961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9961)

```diff
-             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, Mi || (Mi = new ji.c("water cells", LW ? 800 : 60, 6e4)), this.waterBodyInfos = Mi.partition();
+             }, this.waterBodyInfos = void 0, this.scatteredLakes = void 0, ED || (ED = new yD.b("water cells", KC ? 800 : 60, 6e4)), this.waterBodyInfos = ED.partition();
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9963` → after: `L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9963) · [Before (L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9963)

```diff
-             this.cellCenterMaxOffset = this.gridSize / 2 - wW, this.seed = OW, this.lakeRadiusNoiseModifier = new mW.i([{
+             this.cellCenterMaxOffset = this.gridSize / 2 - vC, this.seed = lC, this.lakeRadiusNoiseModifier = new oC.j([{
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9969` → after: `L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9969) · [Before (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9969)

```diff
-             }], `${OW}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, mW.A)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new ki(WW, iW, this, this.lakeRadiusNoiseModifier, OW, EW, PW, LW)
+             }], `${lC}GlobalHeightmapOffset`), this.lakeRadiusNoiseAmplitude = (0, oC.x)(this.lakeRadiusNoiseModifier), this.scatteredLakes = new XD(CC, DC, this, this.lakeRadiusNoiseModifier, lC, aC, AC, KC)
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9973` → after: `L9973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9973) · [Before (L9973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9973)

```diff
-             if (!this.Um) return Yi(this.needOutsideWaterBodyDist);
+             if (!this.Cl) return wD(this.needOutsideWaterBodyDist);
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L9977` → after: `L9977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR9977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9977) · [Before (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L9977)

```diff
-             return null === EW || Si(mW) <= Si(EW) ? mW : EW
+             return null === aC || nD(oC) <= nD(aC) ? oC : aC
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10003` → after: `L10003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10003) · [Before (L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10003)

```diff
-                 TP: WW,
+                 rL: CC,
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10006` → after: `L10006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10006) · [Before (L10006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10006)

```diff
-               } = (0, mW.w)(OW, EW.origin, EW.downhill.origin);
+               } = (0, oC.v)(lC, aC.origin, aC.downhill.origin);
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10018` → after: `L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10018) · [Before (L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10018)

```diff
-                 TP: WW,
+                 rL: CC,
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10021` → after: `L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10021) · [Before (L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10021)

```diff
-               } = (0, mW.w)(OW, xW.origin, EW.origin), AW = Math.floor(WW);
+               } = (0, oC.v)(lC, hC.origin, aC.origin), QC = Math.floor(CC);
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10042` → after: `L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10042) · [Before (L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10042)

```diff
-                 PW *= NW.lakeRadius / this.lakeSettings.maxRadius, xW = NW.lakeRadius - PW, OW = (0, mW.G)(EW.origin, WW, iW) - xW
+                 AC *= PC.lakeRadius / this.lakeSettings.maxRadius, hC = PC.lakeRadius - AC, lC = (0, oC.H)(aC.origin, CC, DC) - hC
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10056` → after: `L10056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10056) · [Before (L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10056)

```diff
-                 const OW = (0, mW.G)(EW.origin, WW, iW),
+                 const lC = (0, oC.H)(aC.origin, CC, DC),
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10083` → after: `L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10083) · [Before (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10083)

```diff
-             if (!(0, tW.K)(OW)) return this.lastReadInfo.cellX = WW, this.lastReadInfo.cellZ = iW, this.lastReadInfo.info = OW, OW;
+             if (!(0, bC.O)(lC)) return this.lastReadInfo.cellX = CC, this.lastReadInfo.cellZ = DC, this.lastReadInfo.info = lC, lC;
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10147` → after: `L10147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10147) · [Before (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10147)

```diff
-             return -1 !== EW ? mW : null
+             return -1 !== aC ? oC : null
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10152` → after: `L10152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10152) · [Before (L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10152)

```diff
-               EW = new xW.g(`${WW}${iW}${this.seed}riverCell`);
+               aC = new hC.h(`${CC}${DC}${this.seed}riverCell`);
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10192-L10195` → after: `L10192-L10195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10192-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10192-L10195) · [Before (L10192-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10192-L10195)

```diff
-           Rm: 40,
-           Am: -85,
-           bm: -85,
-           Gm: .5
+           Sl: 40,
+           YD: -85,
+           ND: -85,
+           Bl: .5
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10199-L10202` → after: `L10199-L10202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10199-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10199-L10202) · [Before (L10199-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10199-L10202)

```diff
-           Rm: 13,
-           Am: -100,
-           bm: -85,
-           Gm: .28
+           Sl: 13,
+           YD: -100,
+           ND: -85,
+           Bl: .28
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10206-L10209` → after: `L10206-L10209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10206-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10206-L10209) · [Before (L10206-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10206-L10209)

```diff
-           Rm: 10,
-           Am: -100,
-           bm: -75,
-           Gm: .4
+           Sl: 10,
+           YD: -100,
+           ND: -75,
+           Bl: .4
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10213-L10216` → after: `L10213-L10216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10213-L10216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10213-L10216) · [Before (L10213-L10216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10213-L10216)

```diff
-           Rm: 5,
-           Am: -80,
-           bm: 15,
-           Gm: .5
+           Sl: 5,
+           YD: -80,
+           ND: 15,
+           Bl: .5
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10220-L10223` → after: `L10220-L10223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10220-L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10220-L10223) · [Before (L10220-L10223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10220-L10223)

```diff
-           Rm: 4,
-           Am: -60,
-           bm: 40,
-           Gm: .5
+           Sl: 4,
+           YD: -60,
+           ND: 40,
+           Bl: .5
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10227-L10228` → after: `L10227-L10228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10227-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10227-L10228) · [Before (L10227-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10227-L10228)

```diff
-             this.seed = iW, this.jZ = OW, this.Bm = void 0, this.Bm = mW.map((mW => {
-               const NW = new EW.b("ore", mW.Rm, !1, !0, `${iW}${mW.blockName}`, 20, OW, null, !0);
+             this.seed = DC, this.kc = lC, this.ul = void 0, this.ul = oC.map((oC => {
+               const PC = new aC.b("ore", oC.Sl, !1, !0, `${DC}${oC.blockName}`, 20, lC, null, !0);
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10230` → after: `L10230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10230) · [Before (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10230)

```diff
-                 NL: (0, tW.E)(mW.blockName, WW),
+                 xK: (0, bC.J)(oC.blockName, CC),
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10232-L10235` → after: `L10232-L10235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10232-L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10232-L10235) · [Before (L10232-L10235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10232-L10235)

```diff
-                 Rm: mW.Rm,
-                 Am: mW.Am,
-                 bm: mW.bm,
-                 Gm: mW.Gm,
+                 Sl: oC.Sl,
+                 YD: oC.YD,
+                 ND: oC.ND,
+                 Bl: oC.Bl,
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10242-L10245` → after: `L10242-L10245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10242-L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10242-L10245) · [Before (L10242-L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10242-L10245)

```diff
-               EW = new xW.g(`${WW}${iW}${this.seed}oreExists`);
-             for (const NW of this.Bm) {
-               const PW = NW.pointGenerator.getPointsAroundPoint(WW + this.jZ / 2, iW + this.jZ / 2),
-                 LW = WW + this.jZ + NW.radius,
+               aC = new hC.h(`${CC}${DC}${this.seed}oreExists`);
+             for (const PC of this.ul) {
+               const AC = PC.pointGenerator.getPointsAroundPoint(CC + this.kc / 2, DC + this.kc / 2),
+                 KC = CC + this.kc + PC.radius,
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10247` → after: `L10247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10247) · [Before (L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10247)

```diff
-                 wW = iW + this.jZ + NW.radius,
+                 vC = DC + this.kc + PC.radius,
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10251-L10252` → after: `L10251-L10252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10251-L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10251-L10252) · [Before (L10251-L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10251-L10252)

```diff
-                 const PW = new xW.g(`${ZW[0]}${ZW[1]}${this.seed}ore`),
-                   lW = Math.floor(PW.next() * (NW.bm + 1 - NW.Am)) + NW.Am,
+                 const AC = new hC.h(`${cC[0]}${cC[1]}${this.seed}ore`),
+                   kC = Math.floor(AC.next() * (PC.ND + 1 - PC.YD)) + PC.YD,
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10254` → after: `L10254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10254) · [Before (L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10254)

```diff
-                   bW = Math.min(WW + this.jZ - 1, ZW[0] + NW.radius),
+                   rC = Math.min(CC + this.kc - 1, cC[0] + PC.radius),
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10256` → after: `L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10256) · [Before (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10256)

```diff
-                   UW = Math.min(iW + this.jZ - 1, ZW[1] + NW.radius);
+                   iC = Math.min(DC + this.kc - 1, cC[1] + PC.radius);
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10259` → after: `L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10259) · [Before (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10259)

```diff
-                     (0, mW.E)(ZW, WW, iW) > NW.radius || (EW.next() >= NW.Gm || OW.push(WW, lW, iW, NW.NL))
+                     (0, oC.A)(cC, CC, DC) > PC.radius || (aC.next() >= PC.Bl || lC.push(CC, kC, DC, PC.xK))
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10266` → after: `L10266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10266) · [Before (L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10266)

```diff
-             const cW = OW + this.jZ,
+             const LC = lC + this.kc,
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10273` → after: `L10273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10273) · [Before (L10273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10273)

```diff
-               if (wW < PW.get(ZW, xW, NW.f.GroundHeight) - EW) {
+               if (vC < AC.get(cC, hC, PC.g.GroundHeight) - aC) {
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10280` → after: `L10280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10280) · [Before (L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10280)

```diff
-         var Ji = OW(41306);
+         var SD = lC(42311);
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10290-L10291` → after: `L10290-L10291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10290-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10290-L10291) · [Before (L10290-L10291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10290-L10291)

```diff
-             Jm: OW,
-             om: mW,
+             bl: lC,
+             rl: oC,
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10301` → after: `L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10301) · [Before (L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10301)

```diff
-           return OW.Ym && mW.push({
+           return lC.Kl && oC.push({
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10303-L10304` → after: `L10303-L10304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10303-L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10303-L10304) · [Before (L10303-L10304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10303-L10304)

```diff
-             NL: WW[iW].id
-           }), OW.ym && mW.push({
+             xK: CC[DC].id
+           }), lC.Ll && oC.push({
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10306` → after: `L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10306) · [Before (L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10306)

```diff
-             NL: WW[`${iW}|meta|rot2|side`].id
+             xK: CC[`${DC}|meta|rot2|side`].id
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10309` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10309) · [Before (L10309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10309)

```diff
-             NL: WW[`${iW}|meta|rot4|side`].id
+             xK: CC[`${DC}|meta|rot4|side`].id
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10312` → after: `L10312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10312) · [Before (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10312)

```diff
-             NL: WW[`${iW}|meta|rot1|side`].id
+             xK: CC[`${DC}|meta|rot1|side`].id
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10315-L10316` → after: `L10315-L10316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10315-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10315-L10316) · [Before (L10315-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10315-L10316)

```diff
-             NL: WW[`${iW}|meta|rot3|side`].id
-           }), OW.Tm && mW.push({
+             xK: CC[`${DC}|meta|rot3|side`].id
+           }), lC.vl && oC.push({
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10318` → after: `L10318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10318) · [Before (L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10318)

```diff
-             NL: WW[`${iW}|meta|rot1|top`].id
+             xK: CC[`${DC}|meta|rot1|top`].id
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10327-L10329` → after: `L10327-L10329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10327-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10327-L10329) · [Before (L10327-L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10327-L10329)

```diff
-                 Ym: !0,
-                 ym: !0,
-                 Tm: !0
+                 Kl: !0,
+                 Ll: !0,
+                 vl: !0
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10332-L10335` → after: `L10332-L10335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10332-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10332-L10335) · [Before (L10332-L10335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10332-L10335)

```diff
-               hm: .8,
-               Hm: 0,
-               Jm: .12,
-               om: .25,
+               cl: .8,
+               hl: 0,
+               bl: .12,
+               rl: .25,
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10341-L10343` → after: `L10341-L10343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10341-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10341-L10343) · [Before (L10341-L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10341-L10343)

```diff
-                 Ym: !0,
-                 ym: !0,
-                 Tm: !1
+                 Kl: !0,
+                 Ll: !0,
+                 vl: !1
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10346-L10348` → after: `L10346-L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10346-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10346-L10348) · [Before (L10346-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10346-L10348)

```diff
-               hm: .7,
-               Hm: 2,
-               Jm: .58
+               cl: .7,
+               hl: 2,
+               bl: .58
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10351` → after: `L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10351) · [Before (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10351)

```diff
-             const OW = iW.nm;
+             const lC = DC.kl;
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10355-L10357` → after: `L10355-L10357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10355-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10355-L10357) · [Before (L10355-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10355-L10357)

```diff
-                 Ym: iW.Ym,
-                 ym: iW.ym,
-                 Tm: iW.Tm
+                 Kl: DC.Kl,
+                 Ll: DC.Ll,
+                 vl: DC.vl
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10360-L10365` → after: `L10360-L10365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10360-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10360-L10365) · [Before (L10360-L10365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10360-L10365)

```diff
-               hm: iW.hm,
-               Hm: iW.Hm,
-               Jm: iW.Jm,
-               om: null === OW || void 0 === OW ? void 0 : OW.om,
-               shallowClusterY: null === OW || void 0 === OW ? void 0 : OW.dm,
-               deepClusterY: null === OW || void 0 === OW ? void 0 : OW.gm
+               cl: DC.cl,
+               hl: DC.hl,
+               bl: DC.bl,
+               rl: null === lC || void 0 === lC ? void 0 : lC.rl,
+               shallowClusterY: null === lC || void 0 === lC ? void 0 : lC.yl,
+               deepClusterY: null === lC || void 0 === lC ? void 0 : lC.il
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10384` → after: `L10384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10384) · [Before (L10384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10384)

```diff
-             const mW = this.heightmapVals.getOrGenerate(WW, iW, NW.f.GroundHeight) - this.surfaceMargin,
+             const oC = this.heightmapVals.getOrGenerate(CC, DC, PC.g.GroundHeight) - this.surfaceMargin,
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10391` → after: `L10391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10391) · [Before (L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10391)

```diff
-               WW - NW.floorY + 1 < EW || PW.push(WW === NW.ceilingY ? NW : {
+               CC - PC.floorY + 1 < aC || AC.push(CC === PC.ceilingY ? PC : {
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10401` → after: `L10401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10401) · [Before (L10401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10401)

```diff
-             this.heightmapVals = WW, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new mW.m(new Vi(iW)), this.decoratableCavesCache = new mW.m(new fi(iW, WW, OW, EW))
+             this.heightmapVals = CC, this.allCavesCache = void 0, this.decoratableCavesCache = void 0, this.allCavesCache = new oC.n(new qD(DC)), this.decoratableCavesCache = new oC.n(new tD(DC, CC, lC, aC))
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10407` → after: `L10407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10407) · [Before (L10407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10407)

```diff
-             return this.heightmapVals.getOrGenerate(WW, iW, NW.f.GroundHeight)
+             return this.heightmapVals.getOrGenerate(CC, DC, PC.g.GroundHeight)
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10426` → after: `L10426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10426) · [Before (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10426)

```diff
-             Xi(WW + cW.offset[0], iW + cW.offset[1], OW + cW.offset[2], NW) && (cW.offset === Hi ? PW = cW : LW.push(cW))
+             JD(CC + LC.offset[0], DC + LC.offset[1], lC + LC.offset[2], PC) && (LC.offset === BD ? AC = LC : KC.push(LC))
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10428` → after: `L10428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10428) · [Before (L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10428)

```diff
-           return null !== PW ? PW : 0 === LW.length ? null : LW[Math.floor(EW * LW.length)]
+           return null !== AC ? AC : 0 === KC.length ? null : KC[Math.floor(aC * KC.length)]
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10433` → after: `L10433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10433) · [Before (L10433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10433)

```diff
-             this.jZ = iW, this.seed = OW, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
+             this.kc = DC, this.seed = lC, this.pointsGen = void 0, this.configs = void 0, this.maxHalfBox = void 0;
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10439` → after: `L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10439) · [Before (L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10439)

```diff
-               if (!Number.isInteger(EW.clusterBoxSize) || EW.clusterBoxSize < 2 || EW.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${EW.seedPrefix}" has invalid clusterBoxSize (${EW.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
+               if (!Number.isInteger(aC.clusterBoxSize) || aC.clusterBoxSize < 2 || aC.clusterBoxSize % 2 !== 0) throw new Error(`Decoration kind "${aC.seedPrefix}" has invalid clusterBoxSize (${aC.clusterBoxSize}); must be an even integer >= 2 (the 2x2x2-cell scatter scheme needs … [truncated]
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10441` → after: `L10441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10441) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10441)

```diff
-               WW > PW && (PW = WW), LW += Math.max(EW.Jm, null !== (cW = EW.om) && void 0 !== cW ? cW : EW.Jm)
+               CC > AC && (AC = CC), KC += Math.max(aC.bl, null !== (LC = aC.rl) && void 0 !== LC ? LC : aC.bl)
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10443` → after: `L10443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10443) · [Before (L10443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10443)

```diff
-             if (LW > 1) throw new Error(`Cave decoration cluster chances sum to ${LW} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
+             if (KC > 1) throw new Error(`Cave decoration cluster chances sum to ${KC} at peak depth; must not exceed 1 (later configs would be silently squeezed).`);
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10448` → after: `L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10448) · [Before (L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10448)

```diff
-               NW = this.jZ,
+               PC = this.kc,
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10465` → after: `L10465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10465) · [Before (L10465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10465)

```diff
-             for (const LW of NW) LW.y >= OW && LW.y < PW && WW.set(LW.x - iW, LW.y - OW, LW.z - mW, LW.NL)
+             for (const KC of PC) KC.y >= lC && KC.y < AC && CC.set(KC.x - DC, KC.y - lC, KC.z - oC, KC.xK)
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10470` → after: `L10470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10470) · [Before (L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10470)

```diff
-             const wW = new xW.g(`${this.seed}|${WW}|${iW}|cluster`),
+             const vC = new hC.h(`${this.seed}|${CC}|${DC}|cluster`),
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10484` → after: `L10484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10484) · [Before (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10484)

```diff
-             if (this.scatterClusterCells(WW, bW, iW, UW, PW, wW, kW), !(kW.length < UW.Hm))
+             if (this.scatterClusterCells(CC, rC, DC, iC, AC, vC, XC), !(XC.length < iC.hl))
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10490` → after: `L10490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10490) · [Before (L10490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10490)

```diff
-               hm: cW,
+               cl: LC,
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10510` → after: `L10510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10510) · [Before (L10510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10510)

```diff
-                     NL: kW.NL
+                     xK: XC.xK
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10524` → after: `L10524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10524) · [Before (L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10524)

```diff
-             this.prefabGenerator = mW, this.seed = void 0, this.jZ = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.waterId = void 0,  … [truncated]
+             this.prefabGenerator = oC, this.seed = void 0, this.kc = void 0, this.biomeSelector = void 0, this.treeGenerator = void 0, this.blockMetadata = void 0, this.oreGenerator = void 0, this.riverbedFeatureGenerator = void 0, this.bedrockId = void 0, this.waterId = void 0,  … [truncated]
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10527` → after: `L10527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10527) · [Before (L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10527)

```diff
-             if (OW + this.jZ <= PW.w.bedrockLevel) return {
+             if (lC + this.kc <= AC.u.bedrockLevel) return {
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10530` → after: `L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10530) · [Before (L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10530)

```diff
-             const sW = new ZW.c,
+             const RC = new cC.e,
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10534-L10536` → after: `L10534-L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10534-L10536) · [Before (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10534-L10536)

```diff
-             if (KW >= OW && MW < OW + this.jZ)
-               for (let mW = iW; mW < iW + this.jZ; mW++)
-                 for (let cW = EW; cW < EW + this.jZ; cW++) {
+             if (xC >= lC && EC < lC + this.kc)
+               for (let oC = DC; oC < DC + this.kc; oC++)
+                 for (let LC = aC; LC < aC + this.kc; LC++) {
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10539-L10541` → after: `L10539-L10541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10539-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10539-L10541) · [Before (L10539-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10539-L10541)

```diff
-                     ZW = LW.get(mW, cW, NW.f.GroundHeight);
-                   if (ZW >= OW && ZW < OW + this.jZ) {
-                     const wW = LW.get(mW, cW, NW.f.IsLake) === PW.l ? tW.getDryBedBlock(mW, ZW, cW) : tW.getTopsoilBlock(mW, ZW, cW);
+                     cC = KC.get(oC, LC, PC.g.GroundHeight);
+                   if (cC >= lC && cC < lC + this.kc) {
+                     const vC = KC.get(oC, LC, PC.g.IsLake) === AC.k ? bC.getDryBedBlock(oC, cC, LC) : bC.getTopsoilBlock(oC, cC, LC);
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10545-L10547` → after: `L10545-L10547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10545-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10545-L10547) · [Before (L10545-L10547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10545-L10547)

```diff
-             if (KW + 1 >= OW && MW - 4 < OW + this.jZ)
-               for (let mW = iW; mW < iW + this.jZ; mW++)
-                 for (let PW = EW; PW < EW + this.jZ; PW++) {
+             if (xC + 1 >= lC && EC - 4 < lC + this.kc)
+               for (let oC = DC; oC < DC + this.kc; oC++)
+                 for (let AC = aC; AC < aC + this.kc; AC++) {
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10550-L10551` → after: `L10550-L10551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10550-L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10550-L10551) · [Before (L10550-L10551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10550-L10551)

```diff
-                     tW = LW.get(mW, PW, NW.f.GroundHeight),
-                     ZW = Math.min(tW, OW + this.jZ);
+                     bC = KC.get(oC, AC, PC.g.GroundHeight),
+                     cC = Math.min(bC, lC + this.kc);
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10559-L10560` → after: `L10559-L10560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10559-L10560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10559-L10560) · [Before (L10559-L10560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10559-L10560)

```diff
-               for (let OW = Math.max(EW - 4, 0); OW < Math.min(EW, this.jZ); OW++) WW.set(iW, OW, NW, this.dirtId);
-               EW >= 0 && EW < this.jZ && WW.set(iW, EW, NW, this.grassBlockId)
+               for (let lC = Math.max(aC - 4, 0); lC < Math.min(aC, this.kc); lC++) CC.set(DC, lC, PC, this.dirtId);
+               aC >= 0 && aC < this.kc && CC.set(DC, aC, PC, this.grassBlockId)
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10564-L10565` → after: `L10564-L10565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10564-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10564-L10565) · [Before (L10564-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10564-L10565)

```diff
-               for (let PW = iW; PW < iW + this.jZ; PW++)
-                 for (let cW = EW; cW < EW + this.jZ; cW++) {
+               for (let AC = DC; AC < DC + this.kc; AC++)
+                 for (let LC = aC; LC < aC + this.kc; LC++) {
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10567-L10568` → after: `L10567-L10568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568) · [Before (L10567-L10568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10567-L10568)

```diff
-                     tW = LW.get(PW, cW, NW.f.GroundHeight),
-                     ZW = Math.min(tW - 4, OW + this.jZ),
+                     bC = KC.get(AC, LC, PC.g.GroundHeight),
+                     cC = Math.min(bC - 4, lC + this.kc),
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10573` → after: `L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10573) · [Before (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10573)

```diff
-                     WW.set(PW - iW, mW - OW, cW - EW, 0 !== NW ? NW : wW)
+                     CC.set(AC - DC, oC - lC, LC - aC, 0 !== PC ? PC : vC)
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10577-L10579` → after: `L10577-L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10577-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10577-L10579) · [Before (L10577-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10577-L10579)

```diff
-             if (KW - 4 >= OW && this.oreGenerator.addOresToChunk(WW, iW, OW, EW, 4, LW, AW), KW >= OW && (cW.e.addCavesToChunk(WW, iW, OW, EW, LW, lW), qi.addCaveDecorationsToChunk(WW, iW, OW, EW, this.jZ, UW)), PW.w.bedrockLevel >= OW && PW.w.bedrockLevel < OW + this.jZ)
-               for (let mW = iW; mW < iW + this.jZ; mW++)
-                 for (let NW = EW; NW < EW + this.jZ; NW++) WW.set(mW - iW, PW.w.bedrockLevel - OW, NW - EW, this.bedrockId);
+             if (xC - 4 >= lC && this.oreGenerator.addOresToChunk(CC, DC, lC, aC, 4, KC, QC), xC >= lC && (LC.e.addCavesToChunk(CC, DC, lC, aC, KC, kC), VD.addCaveDecorationsToChunk(CC, DC, lC, aC, this.kc, iC)), AC.u.bedrockLevel >= lC && AC.u.bedrockLevel < lC + this.kc)
+               for (let oC = DC; oC < DC + this.kc; oC++)
+                 for (let PC = aC; PC < aC + this.kc; PC++) CC.set(oC - DC, AC.u.bedrockLevel - lC, PC - aC, this.bedrockId);
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10583-L10585` → after: `L10583-L10585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10583-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10583-L10585) · [Before (L10583-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10583-L10585)

```diff
-                 PW = Math.min(iW + this.jZ - 1, NW.maxX),
-                 LW = Math.min(OW + this.jZ - 1, NW.bm),
-                 cW = Math.min(EW + this.jZ - 1, NW.maxZ);
+                 AC = Math.min(DC + this.kc - 1, PC.maxX),
+                 KC = Math.min(lC + this.kc - 1, PC.ND),
+                 LC = Math.min(aC + this.kc - 1, PC.maxZ);
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10587` → after: `L10587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10587) · [Before (L10587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10587)

```diff
-                 for (let PW = Math.max(OW, NW.Am); PW <= LW; PW++)
+                 for (let AC = Math.max(lC, PC.YD); AC <= KC; AC++)
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10600-L10601` → after: `L10600-L10601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10600-L10601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10600-L10601) · [Before (L10600-L10601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10600-L10601)

```diff
-               for (let OW = Math.max(NW, 0); OW < Math.min(PW, this.jZ); OW++) WW.set(iW, OW, EW, this.waterId);
-               PW >= 0 && PW < this.jZ && WW.set(iW, PW, EW, yW[mW + 4])
+               for (let lC = Math.max(PC, 0); lC < Math.min(AC, this.kc); lC++) CC.set(DC, lC, aC, this.waterId);
+               AC >= 0 && AC < this.kc && CC.set(DC, AC, aC, uC[oC + 4])
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10604-L10609` → after: `L10604-L10609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10604-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10604-L10609) · [Before (L10604-L10609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10604-L10609)

```diff
-             if (this.addSurfaceBlocks(WW, OW, kW.lilyPads), SW && KW >= OW && MW < OW + this.jZ)
-               for (let cW = iW; cW < iW + this.jZ; cW++)
-                 for (let wW = EW; wW < EW + this.jZ; wW++) {
-                   const tW = LW.get(cW, wW, NW.f.WaterHeight),
-                     ZW = LW.get(cW, wW, NW.f.GroundHeight);
-                   if (tW !== PW.s && ZW >= OW && ZW < OW + this.jZ)
+             if (this.addSurfaceBlocks(CC, lC, XC.lilyPads), nC && xC >= lC && EC < lC + this.kc)
+               for (let LC = DC; LC < DC + this.kc; LC++)
+                 for (let vC = aC; vC < aC + this.kc; vC++) {
+                   const bC = KC.get(LC, vC, PC.g.WaterHeight),
+                     cC = KC.get(LC, vC, PC.g.GroundHeight);
+                   if (bC !== AC.s && cC >= lC && cC < lC + this.kc)
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10613` → after: `L10613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10613) · [Before (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10613)

```diff
-                       if ((0, mW.J)(NW, cW, wW) < 100) TW === NW[0] && hW === NW[1] || (TW = NW[0], hW = NW[1], HW = new xW.g(`${this.seed}${TW}${hW}`).next() < .3 ? this.chalkId : this.clayId), WW.set(cW - iW, ZW - OW, wW - EW, HW), ZW - 1 >= OW && WW.set(cW - iW, ZW - 1 - OW, w … [truncated]
+                       if ((0, oC.I)(PC, LC, vC) < 100) jC === PC[0] && BC === PC[1] || (jC = PC[0], BC = PC[1], sC = new hC.h(`${this.seed}${jC}${BC}`).next() < .3 ? this.chalkId : this.clayId), CC.set(LC - DC, cC - lC, vC - aC, sC), cC - 1 >= lC && CC.set(LC - DC, cC - 1 - lC, v … [truncated]
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10622-L10625` → after: `L10622-L10625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10622-L10625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10622-L10625) · [Before (L10622-L10625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10622-L10625)

```diff
-               for (let NW = iW; NW < iW + this.jZ; NW++)
-                 for (let PW = OW; PW < OW + this.jZ; PW++)
-                   for (let LW = EW; LW < EW + this.jZ; LW++) {
-                     const cW = JW.c.getBlockFromFixedPointPrefab(NW, PW, LW, mW);
+               for (let PC = DC; PC < DC + this.kc; PC++)
+                 for (let AC = lC; AC < lC + this.kc; AC++)
+                   for (let KC = aC; KC < aC + this.kc; KC++) {
+                     const LC = SC.b.getBlockFromFixedPointPrefab(PC, AC, KC, oC);
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10646` → after: `L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10646) · [Before (L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10646)

```diff
-               EW >= 0 && EW < this.jZ && WW.set(OW[mW], EW, OW[mW + 2], OW[mW + 3])
+               aC >= 0 && aC < this.kc && CC.set(lC[oC], aC, lC[oC + 2], lC[oC + 3])
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10660` → after: `L10660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10660) · [Before (L10660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10660)

```diff
-             this.jZ = WW, this.biomeSelector = iW, this.seed = OW, this.random = new xW.g(""), this.lilyPadId = void 0, this.lilyPadId = mW["Lily Pad"].id
+             this.kc = CC, this.biomeSelector = DC, this.seed = lC, this.random = new hC.h(""), this.lilyPadId = void 0, this.lilyPadId = oC["Lily Pad"].id
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10670-L10671` → after: `L10670-L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10670-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10670-L10671) · [Before (L10670-L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10670-L10671)

```diff
-             for (let jW = WW; jW < WW + this.jZ; jW++)
-               for (let UW = iW; UW < iW + this.jZ; UW++) {
+             for (let yC = CC; yC < CC + this.kc; yC++)
+               for (let iC = DC; iC < DC + this.kc; iC++) {
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10673-L10674` → after: `L10673-L10674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10673-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10673-L10674) · [Before (L10673-L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10673-L10674)

```diff
-                   sW = OW.getOrGenerate(jW, UW, NW.f.GroundHeight),
-                   MW = OW.getOrGenerate(jW, UW, NW.f.WaterHeight);
+                   RC = lC.getOrGenerate(yC, iC, PC.g.GroundHeight),
+                   EC = lC.getOrGenerate(yC, iC, PC.g.WaterHeight);
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10679` → after: `L10679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10679) · [Before (L10679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10679)

```diff
-                   bW = !0, sW < MW && wW.push(KW, SW, sW + 1, MW, kW.topwaterBlockType), kW.hasScatteredLakes && 1 === OW.getOrGenerate(jW, UW, NW.f.IsLake) && (this.random.reseed(`${jW}|${UW}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(jW, UW, OW) && ZW … [truncated]
+                   rC = !0, RC < EC && vC.push(xC, nC, RC + 1, EC, XC.topwaterBlockType), XC.hasScatteredLakes && 1 === lC.getOrGenerate(yC, iC, PC.g.IsLake) && (this.random.reseed(`${yC}|${iC}|${this.seed}lilyPad`), this.random.next() < .08 && this.isInsideWater(yC, iC, lC) && cC … [truncated]
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10683-L10684` → after: `L10683-L10684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10683-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10683-L10684) · [Before (L10683-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10683-L10684)

```diff
-                 if (kW.hasScatteredLakes && this.isBesideLake(jW, UW, OW) && (this.random.reseed(`${jW}|${UW}|${this.seed}oasisShore`), this.random.next() < .85 && (tW.push(KW, sW, SW), YW = this.biomeSelector.baseBiome.floraGenerator)), !cW.e.isInCave(jW, sW, UW, mW) && !JW.c.is … [truncated]
-                   for (let OW = sW + 1; OW <= sW + kW.maxFloraHeight; OW += this.jZ) xW.startY = OW, YW.addBiomeFloraToColumn(xW, WW, iW, jW, OW, UW, sW)
+                 if (XC.hasScatteredLakes && this.isBesideLake(yC, iC, lC) && (this.random.reseed(`${yC}|${iC}|${this.seed}oasisShore`), this.random.next() < .85 && (bC.push(xC, RC, nC), wC = this.biomeSelector.baseBiome.floraGenerator)), !LC.e.isInCave(yC, RC, iC, oC) && !SC.b.is … [truncated]
+                   for (let lC = RC + 1; lC <= RC + XC.maxFloraHeight; lC += this.kc) hC.startY = lC, wC.addBiomeFloraToColumn(hC, CC, DC, yC, lC, iC, RC)
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10697` → after: `L10697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10697) · [Before (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10697)

```diff
-             return OW.getOrGenerate(WW + 1, iW, NW.f.WaterHeight) !== PW.s && OW.getOrGenerate(WW - 1, iW, NW.f.WaterHeight) !== PW.s && OW.getOrGenerate(WW, iW + 1, NW.f.WaterHeight) !== PW.s && OW.getOrGenerate(WW, iW - 1, NW.f.WaterHeight) !== PW.s
+             return lC.getOrGenerate(CC + 1, DC, PC.g.WaterHeight) !== AC.s && lC.getOrGenerate(CC - 1, DC, PC.g.WaterHeight) !== AC.s && lC.getOrGenerate(CC, DC + 1, PC.g.WaterHeight) !== AC.s && lC.getOrGenerate(CC, DC - 1, PC.g.WaterHeight) !== AC.s
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10703` → after: `L10703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10703) · [Before (L10703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10703)

```diff
-             return OW.getOrGenerate(WW, iW, NW.f.WaterHeight) !== PW.s && 1 === OW.getOrGenerate(WW, iW, NW.f.IsLake)
+             return lC.getOrGenerate(CC, DC, PC.g.WaterHeight) !== AC.s && 1 === lC.getOrGenerate(CC, DC, PC.g.IsLake)
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10706` → after: `L10706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10706) · [Before (L10706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10706)

```diff
-         var ri = OW(41228);
+         var GD = lC(42207);
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10711` → after: `L10711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10711) · [Before (L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10711)

```diff
-             if (this.jZ = WW, this.hashChunkContents = ZW, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
+             if (this.kc = CC, this.hashChunkContents = cC, this.maxTreeRadius = 3, this.prefabSize = 40, this.maxPrefabGroundingRadius = 4, this.treeGenerator = void 0, this.prefabGenerator = void 0, this.caveGenerator = void 0, this.caveDecorationGenerator = void 0, this.biomeSe … [truncated]
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10713` → after: `L10713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10713) · [Before (L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10713)

```diff
-               zi = new ji.c("chunk columns", WW, 4e4)
+               gD = new yD.b("chunk columns", CC, 4e4)
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10715-L10716` → after: `L10715-L10716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10715-L10716) · [Before (L10715-L10716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10715-L10716)

```diff
-             this.chunkColumnInfos = zi.partition(), this.caveGenerator = new cW.e(EW, WW, iW, null !== (xW = null === wW || void 0 === wW ? void 0 : wW.km.Mm) && void 0 !== xW ? xW : "Lava");
-             const sW = new Ti(iW, EW, WW, null !== (lW = null === wW || void 0 === wW ? void 0 : wW.Bm) && void 0 !== lW ? lW : [...yi, ...null !== (AW = null === tW || void 0 === tW ? void 0 : tW.Fm) && void 0 !== AW ? AW : []]),
+             this.chunkColumnInfos = gD.partition(), this.caveGenerator = new LC.e(aC, CC, DC, null !== (hC = null === vC || void 0 === vC ? void 0 : vC.Dl.al) && void 0 !== hC ? hC : "Lava");
+             const RC = new jD(DC, aC, CC, null !== (kC = null === vC || void 0 === vC ? void 0 : vC.ul) && void 0 !== kC ? kC : [...uD, ...null !== (QC = null === bC || void 0 === bC ? void 0 : bC.dl) && void 0 !== QC ? QC : []]),
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10718` → after: `L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10718) · [Before (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10718)

```diff
-                 jZ: WW,
+                 kc: CC,
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10726-L10729` → after: `L10726-L10729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10726-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10726-L10729) · [Before (L10726-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10726-L10729)

```diff
-               KW = null !== (bW = null === wW || void 0 === wW ? void 0 : wW.Dm) && void 0 !== bW ? bW : null,
-               SW = null !== (jW = null === tW || void 0 === tW ? void 0 : tW.buildBiomes) && void 0 !== jW ? jW : null,
-               YW = null !== KW ? (0, Ji.e)(KW, MW) : null !== SW ? this.buildTerrainBiomes(SW, MW) : (0, Ji.h)(MW);
-             this.biomeSelector = new Ji.c(this, sW, EW, WW, iW, YW), this.treeGenerator = new Ai(this, this.biomeSelector, WW, EW, iW), this.fixedPointPrefabTracker = new JW.c(LW, WW), this.prefabGenerator = new Ei({
+               xC = null !== (rC = null === vC || void 0 === vC ? void 0 : vC.Xl) && void 0 !== rC ? rC : null,
+               nC = null !== (yC = null === bC || void 0 === bC ? void 0 : bC.buildBiomes) && void 0 !== yC ? yC : null,
+               wC = null !== xC ? (0, SD.d)(xC, EC) : null !== nC ? this.buildTerrainBiomes(nC, EC) : (0, SD.f)(EC);
+             this.biomeSelector = new SD.b(this, RC, aC, CC, DC, wC), this.treeGenerator = new QD(this, this.biomeSelector, CC, aC, DC), this.fixedPointPrefabTracker = new SC.b(KC, CC), this.prefabGenerator = new aD({
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10731` → after: `L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10731) · [Before (L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10731)

```diff
-               jZ: WW,
+               kc: CC,
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10735` → after: `L10735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10735) · [Before (L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10735)

```diff
-                 [NW.k.SURFACE]: {
+                 [PC.q.SURFACE]: {
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10737` → after: `L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10737) · [Before (L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10737)

```diff
-                     [NW.i.MEDIUM]: {
+                     [PC.n.MEDIUM]: {
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10740` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10740) · [Before (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10740)

```diff
-                     [NW.i.HIGH]: {
+                     [PC.n.HIGH]: {
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10743` → after: `L10743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10743) · [Before (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10743)

```diff
-                     [NW.i.VERY_HIGH]: {
+                     [PC.n.VERY_HIGH]: {
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10748` → after: `L10748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10748) · [Before (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10748)

```diff
-                 [NW.k.UNDERGROUND]: {
+                 [PC.q.UNDERGROUND]: {
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10750` → after: `L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10750) · [Before (L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10750)

```diff
-                     [NW.i.MEDIUM]: {
+                     [PC.n.MEDIUM]: {
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10753-L10754` → after: `L10753-L10754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10753-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10753-L10754) · [Before (L10753-L10754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10753-L10754)

```diff
-                     [NW.i.HIGH]: null,
-                     [NW.i.VERY_HIGH]: null
+                     [PC.n.HIGH]: null,
+                     [PC.n.VERY_HIGH]: null
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10759` → after: `L10759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10759) · [Before (L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10759)

```diff
-             }), this.noWaterHeightmapGenerator = new ri.f((0, ri.g)(EW)), this.heightmapPerturb = new mW.i([{
+             }), this.noWaterHeightmapGenerator = new GD.g((0, GD.k)(aC)), this.heightmapPerturb = new oC.j([{
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10768` → after: `L10768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10768) · [Before (L10768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10768)

```diff
-             }], `${EW}HeightmapPerturb`);
+             }], `${aC}HeightmapPerturb`);
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10774` → after: `L10774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10774) · [Before (L10774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10774)

```diff
-             this.waterBodyGenerator = new Ki(this.biomeSelector, this.noWaterHeightmapGenerator, EW, WW, yW, this.needOutsideWaterDist, PW, null === (UW = null === wW || void 0 === wW ? void 0 : wW.Um) || void 0 === UW || UW), this.caveDecorationGenerator = new qi(iW, WW, EW, nul … [truncated]
+             this.waterBodyGenerator = new xD(this.biomeSelector, this.noWaterHeightmapGenerator, aC, CC, uC, this.needOutsideWaterDist, AC, null === (iC = null === vC || void 0 === vC ? void 0 : vC.Cl) || void 0 === iC || iC), this.caveDecorationGenerator = new VD(DC, CC, aC, nul … [truncated]
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10793` → after: `L10793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10793) · [Before (L10793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10793)

```diff
-             const OW = this.jZ,
+             const lC = this.kc,
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10811` → after: `L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10811) · [Before (L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10811)

```diff
-               if ((null !== (EW = mW.get(NW.key)) && void 0 !== EW ? EW : NW) !== NW) throw new Error(`A world-gen terrain built two biomes keyed "${NW.key}"`);
+               if ((null !== (aC = oC.get(PC.key)) && void 0 !== aC ? aC : PC) !== PC) throw new Error(`A world-gen terrain built two biomes keyed "${PC.key}"`);
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10821-L10822` → after: `L10821-L10822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10821-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10821-L10822) · [Before (L10821-L10822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10821-L10822)

```diff
-               const WW = `${Math.floor(cW.x/this.jZ)}|${Math.floor(cW.z/this.jZ)}`,
-                 iW = null !== (PW = NW.get(WW)) && void 0 !== PW ? PW : [];
+               const CC = `${Math.floor(LC.x/this.kc)}|${Math.floor(LC.z/this.kc)}`,
+                 DC = null !== (AC = PC.get(CC)) && void 0 !== AC ? AC : [];
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10827-L10828` → after: `L10827-L10828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10827-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10827-L10828) · [Before (L10827-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10827-L10828)

```diff
-               const WW = Math.floor(cW[0].x / this.jZ) * this.jZ,
-                 iW = Math.floor(cW[0].z / this.jZ) * this.jZ,
+               const CC = Math.floor(LC[0].x / this.kc) * this.kc,
+                 DC = Math.floor(LC[0].z / this.kc) * this.kc,
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10849` → after: `L10849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10849) · [Before (L10849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10849)

```diff
-                   tm: wW.prefab.name
+                   fD: vC.prefab.name
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10882` → after: `L10882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10882) · [Before (L10882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10882)

```diff
-               tW = mW.getOrGenerate(WW + Math.floor(this.jZ / 2), iW + Math.floor(this.jZ / 2))[0].biome.oreGenerator.getOreBlocksForChunk(WW, iW),
+               bC = oC.getOrGenerate(CC + Math.floor(this.kc / 2), DC + Math.floor(this.kc / 2))[0].biome.oreGenerator.getOreBlocksForChunk(CC, DC),
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10900` → after: `L10900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10900) · [Before (L10900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10900)

```diff
-             return mW.r.create(this.jZ, [WW, iW], this.biomeSelector)
+             return oC.q.create(this.kc, [CC, DC], this.biomeSelector)
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10903-L10904` → after: `L10903-L10904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10903-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10903-L10904) · [Before (L10903-L10904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10903-L10904)

```diff
-             const PW = new ri.c(OW, EW, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
-             return mW.n.create(this.jZ, [WW, iW], NW.f.NumFields, PW)
+             const AC = new GD.d(lC, aC, this.noWaterHeightmapGenerator, this.heightmapPerturb, this.waterBodyGenerator);
+             return oC.p.create(this.kc, [CC, DC], PC.g.NumFields, AC)
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10908` → after: `L10908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10908) · [Before (L10908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10908)

```diff
-       41231: (WW, iW, OW) => {
+       42216: (CC, DC, lC) => {
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10910-L10912` → after: `L10910-L10911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10910-L10911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10910-L10911) · [Before (L10910-L10912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10910-L10912)

```diff
-           c: () => fW,
-           e: () => TW,
-           i: () => YW,
+           d: () => JC,
+           f: () => jC,
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10916` → after: `L10915-L10917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10915-L10917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10915-L10917) · [Before (L10916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10916)

```diff
-           r: () => nW,
+           p: () => eC,
+           q: () => ZC,
+           u: () => EC,
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10918` → after: `L10919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10919) · [Before (L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10918)

```diff
-           w: () => sW,
+           x: () => nC,
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10921-L10923` → after: `L10922-L10923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10922-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10922-L10923) · [Before (L10921-L10923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10921-L10923)

```diff
-           F: () => KW,
-           G: () => kW,
-           J: () => UW
+           H: () => XC,
+           I: () => iC
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10925` → after: `L10925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10925) · [Before (L10925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10925)

```diff
-         var mW = OW(3891),
+         var oC = lC(4121),
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L10938` → after: `L10938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR10938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10938) · [Before (L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L10938)

```diff
-             const iW = "function" == typeof WW ? WW : function(WW) {
+             const DC = "function" == typeof CC ? CC : function(CC) {
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11147` → after: `L11147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11147) · [Before (L11147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11147)

```diff
-         var AW = OW(41236);
+         var QC = lC(42218);
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11176` → after: `L11176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11176) · [Before (L11176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11176)

```diff
-             TP: kW(WW, NW, PW),
+             rL: XC(CC, PC, AC),
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11207` → after: `L11207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11207) · [Before (L11207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11207)

```diff
-             for (let OW = 0; OW < WW.length; OW++) this._simplexes.push(new lW(`${iW}${OW}`))
+             for (let lC = 0; lC < CC.length; lC++) this._simplexes.push(new kC(`${DC}${lC}`))
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11232` → after: `L11232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11232) · [Before (L11232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11232)

```diff
-             for (let EW = 0; EW < WW.length; EW++) this._simplexes.push(new lW(`${OW}${EW}`));
+             for (let aC = 0; aC < CC.length; aC++) this._simplexes.push(new kC(`${lC}${aC}`));
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11240` → after: `L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11240) · [Before (L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11240)

```diff
-               if (OW - this.remainingAmplitudes[mW] > this.threshold.high || OW + this.remainingAmplitudes[mW] < this.threshold.low) return AW.d;
+               if (lC - this.remainingAmplitudes[oC] > this.threshold.high || lC + this.remainingAmplitudes[oC] < this.threshold.low) return QC.e;
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11388` → after: `L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11388) · [Before (L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11388)

```diff
-             if (void 0 === mW) throw new Error(`Number not found for x=${WW}, z=${iW}, thirdIndex=${OW}`);
+             if (void 0 === oC) throw new Error(`Number not found for x=${CC}, z=${DC}, thirdIndex=${lC}`);
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11437` → after: `L11437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11437) · [Before (L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11437)

```diff
-             if (void 0 === EW) throw new Error(`Number not found for x=${WW}, z=${iW}, thirdIndex=${OW}, fourthIndex=${mW}`);
+             if (void 0 === aC) throw new Error(`Number not found for x=${CC}, z=${DC}, thirdIndex=${lC}, fourthIndex=${oC}`);
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11467` → after: `L11467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11467) · [Before (L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11467)

```diff
-       41236: (WW, iW, OW) => {
+       42218: (CC, DC, lC) => {
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11469` → after: `L11469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11469) · [Before (L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11469)

```diff
-           d: () => cW,
+           e: () => LC,
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11471-L11473` → after: `L11471-L11473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11471-L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11471-L11473) · [Before (L11471-L11473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11471-L11473)

```diff
-           l: () => wW,
-           p: () => NW,
-           q: () => LW,
+           k: () => vC,
+           o: () => PC,
+           r: () => KC,
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11475` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11475) · [Before (L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11475)

```diff
-           w: () => mW
+           u: () => oC
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11488` → after: `L11488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11488) · [Before (L11488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11488)

```diff
-       41238: (WW, iW, OW) => {
+       42226: (CC, DC, lC) => {
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11490-L11491` → after: `L11490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11490) · [Before (L11490-L11491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11490-L11491)

```diff
-           c: () => EW,
-           f: () => mW,
+           d: () => aC,
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11493-L11495` → after: `L11492-L11495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11492-L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11492-L11495) · [Before (L11493-L11495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11493-L11495)

```diff
-           i: () => LW,
-           k: () => PW,
-           l: () => NW
+           j: () => LC,
+           n: () => KC,
+           q: () => AC,
+           u: () => PC
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11514` → after: `L11514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11514) · [Before (L11514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11514)

```diff
-       2955: (WW, iW, OW) => {
+       3189: (CC, DC, lC) => {
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11518-L11521` → after: `L11518-L11521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11518-L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11518-L11521) · [Before (L11518-L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11518-L11521)

```diff
-           g: () => mW,
-           j: () => LW,
-           l: () => PW,
-           o: () => EW
+           h: () => oC,
+           k: () => KC,
+           n: () => AC,
+           p: () => aC
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11547` → after: `L11547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11547) · [Before (L11547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11547)

```diff
-             if (this.distribution = void 0, WW.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(WW)}`);
+             if (this.distribution = void 0, CC.length <= 0) throw new Error(`Distribution must have at least one item: ${JSON.stringify(CC)}`);
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11552` → after: `L11552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11552) · [Before (L11552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11552)

```diff
-               if (iW.has(mW)) throw new Error(`Values must be unique: ${JSON.stringify(WW)}`);
+               if (DC.has(oC)) throw new Error(`Values must be unique: ${JSON.stringify(CC)}`);
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11555` → after: `L11555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11555) · [Before (L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11555)

```diff
-               if (NW <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(WW)}`);
+               if (PC <= 0) throw new Error(`Weights must be positive: ${JSON.stringify(CC)}`);
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11580` → after: `L11580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11580) · [Before (L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11580)

```diff
-             if (this.offset = void 0, this.multiplier = void 0, WW > iW) throw new Error(`Min must be less than or equal to Max, but Min=${WW} and Max=${iW}`);
+             if (this.offset = void 0, this.multiplier = void 0, CC > DC) throw new Error(`Min must be less than or equal to Max, but Min=${CC} and Max=${DC}`);
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11590` → after: `L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11590) · [Before (L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11590)

```diff
-             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new PW(WW, iW, OW), !Number.isInteger(WW) || !Number.isInteger(iW)) throw new Error(`Min and Max must be integers, but Min=${WW} and Max=${iW}`)
+             if (this.uniformRealDistribution = void 0, this.uniformRealDistribution = new AC(CC, DC, lC), !Number.isInteger(CC) || !Number.isInteger(DC)) throw new Error(`Min and Max must be integers, but Min=${CC} and Max=${DC}`)
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11606` → after: `L11606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11606) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11606)

```diff
-       643: (WW, iW, OW) => {
+       702: (CC, DC, lC) => {
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11609-L11612` → after: `L11610-L11613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11610-L11613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11610-L11613) · [Before (L11609-L11612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11609-L11612)

```diff
-           B: () => lW,
-           E: () => AW,
-           K: () => cW,
-           U: () => ZW,
+           D: () => vC,
+           H: () => kC,
+           J: () => QC,
+           O: () => LC,
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11615-L11616` → after: `L11616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11616) · [Before (L11615-L11616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11615-L11616)

```diff
-           k: () => EW,
-           v: () => NW,
+           m: () => aC,
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11619` → after: `L11619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11619) · [Before (L11619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11619)

```diff
-         var mW = OW(649);
+         var oC = lC(710);
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11649` → after: `L11649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11649) · [Before (L11649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11649)

```diff
-         mW.d, Number(atob("NQ==")), Number(atob("MTM="));
+         oC.c, Number(atob("NQ==")), Number(atob("MTM="));
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11657` → after: `L11657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11657) · [Before (L11657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11657)

```diff
-       649: (WW, iW, OW) => {
+       710: (CC, DC, lC) => {
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11659` → after: `L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11659) · [Before (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11659)

```diff
-           d: () => mW
+           c: () => oC
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11661` → after: `L11661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11661) · [Before (L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11661)

```diff
-         const mW = 877
+         const oC = 878
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11663` → after: `L11663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11663) · [Before (L11663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11663)

```diff
-       204: WW => {
+       257: CC => {
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11668` → after: `L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11668) · [Before (L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11668)

```diff
-         iW.keys = () => [], iW.resolve = iW, iW.id = 204, WW.exports = iW
+         DC.keys = () => [], DC.resolve = DC, DC.id = 257, CC.exports = DC
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11691-L11697` → after: `L11691-L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11691-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11691-L11697) · [Before (L11691-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11691-L11697)

```diff
-   }, OW.f = {}, OW.e = WW => Promise.all(Object.keys(OW.f).reduce(((iW, mW) => (OW.f[mW](WW, iW), iW)), [])), OW.u = WW => "static/js/1yqdn." + (82 === WW ? "worldgenTables" : WW) + "." + {
-     82: "de363496",
-     85: "67509052",
-     86: "5f3270e6",
-     87: "1573224c",
-     88: "0bf1ad22",
-     89: "589937e3"
+   }, lC.f = {}, lC.e = CC => Promise.all(Object.keys(lC.f).reduce(((DC, oC) => (lC.f[oC](CC, DC), DC)), [])), lC.u = CC => "static/js/u1vbvt." + (83 === CC ? "worldgenTables" : CC) + "." + {
+     83: "2b20421b",
+     86: "fd881929",
+     87: "0a6e8b85",
+     88: "74947588",
+     89: "65157711",
+     90: "b4b6b688"
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11704` → after: `L11704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11704) · [Before (L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11704)

```diff
-   }, OW.j = 83, OW.p = "/", (() => {
+   }, lC.j = 84, lC.p = "/", (() => {
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11737` → after: `L11737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11737) · [Before (L11737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11737)

```diff
-         83: 0
+         84: 0
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11772` → after: `L11772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11772) · [Before (L11772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11772)

```diff
-       OW = iW < 0 ? this.length + iW : iW;
+       lC = DC < 0 ? this.length + DC : DC;
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11787-L11789` → after: `L11787-L11789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11787-L11789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11787-L11789) · [Before (L11787-L11789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11787-L11789)

```diff
-     Ij: () => pW,
-     aj: () => fW,
-     sw: () => CW,
+     Ny: () => FC,
+     py: () => JC,
+     SL: () => OC,
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11792-L11802` → after: `L11792-L11802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11792-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11792-L11802) · [Before (L11792-L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11792-L11802)

```diff
-     qt: () => XW,
-     dZ: () => BW,
-     eZ: () => qW,
-     vZ: () => RW,
-     gZ: () => GW,
-     DZ: () => IW,
-     VZ: () => aW,
-     pZ: () => rW,
-     BZ: () => zW,
-     RZ: () => FW,
-     GZ: () => QW
+     ac: () => VC,
+     cc: () => HC,
+     Uc: () => WC,
+     Tc: () => mC,
+     dc: () => fC,
+     Mc: () => GC,
+     Ic: () => gC,
+     ec: () => zC,
+     Jc: () => YC,
+     Vc: () => NC,
+     Hc: () => pC
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11809` → after: `L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11809) · [Before (L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11809)

```diff
-   var wW = OW(3891),
+   var vC = lC(4121),
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11845` → after: `L11845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11845) · [Before (L11845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11845)

```diff
-     return null === bW ? "not failed" : `${bW}: ${(WW=jW)instanceof Error?`${WW.name}: ${WW.message}`:String(WW)}`;
+     return null === rC ? "not failed" : `${rC}: ${(CC=yC)instanceof Error?`${CC.name}: ${CC.message}`:String(CC)}`;
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11850` → after: `L11850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11850) · [Before (L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11850)

```diff
-     if (!JW()) throw new Error(`Bloxd wasm is not ready (${hW()}): check isBloxdWasmReady() first`);
+     if (!SC()) throw new Error(`Bloxd wasm is not ready (${BC()}): check isBloxdWasmReady() first`);
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11888` → after: `L11888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11888) · [Before (L11888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11888)

```diff
-       BZ: EW
+       Jc: aC
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11909` → after: `L11909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11909) · [Before (L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11909)

```diff
-     AW = "failed", bW = iW, jW = WW, UW = !1, console.error(`Bloxd wasm failed (${iW}):`, WW);
+     QC = "failed", rC = DC, yC = CC, iC = !1, console.error(`Bloxd wasm failed (${DC}):`, CC);
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11928-L11929` → after: `L11928-L11929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11928-L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11928-L11929) · [Before (L11928-L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11928-L11929)

```diff
-       reserveUpFront: iW => WW().vZ(iW),
-       reserveAhead: iW => WW().eZ(iW),
+       reserveUpFront: DC => CC().Tc(DC),
+       reserveAhead: DC => CC().Uc(DC),
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11931` → after: `L11931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11931) · [Before (L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11931)

```diff
-         WW().gZ(iW)
+         CC().dc(DC)
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11933` → after: `L11933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11933) · [Before (L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11933)

```diff
-       lowWater: () => DW[WW().dZ()] ?? "none",
+       lowWater: () => qC[CC().cc()] ?? "none",
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11956-L11958` → after: `L11956-L11958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11956-L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11956-L11958) · [Before (L11956-L11958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11956-L11958)

```diff
-       }(WW().DZ()),
-       takeBallast: () => WW().VZ(),
-       takePressure: () => WW().pZ()
+       }(CC().Mc()),
+       takeBallast: () => CC().Ic(),
+       takePressure: () => CC().ec()
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11968` → after: `L11968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11968) · [Before (L11968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11968)

```diff
-       ki.sacr(WW, 0)
+       XD.BNZX(CC, 0)
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11971` → after: `L11971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11971) · [Before (L11971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11971)

```diff
-       const iW = ti(WW, ki.DiKd, ki.BjDp),
+       const DC = bD(CC, XD.WneT, XD.aQ07),
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11973` → after: `L11973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11973) · [Before (L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11973)

```diff
-       ki.lm56(this.__wbg_ptr, iW, OW)
+       XD.tTdO(this.__wbg_ptr, DC, lC)
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11976` → after: `L11976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11976) · [Before (L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11976)

```diff
-       return ki.glcd(this.__wbg_ptr) >>> 0
+       return XD.B7nk(this.__wbg_ptr) >>> 0
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11979` → after: `L11979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11979) · [Before (L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11979)

```diff
-       const WW = ki.qDaf();
+       const CC = XD.rDKR();
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11983` → after: `L11983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11983) · [Before (L11983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11983)

```diff
-       return ki.hPMW(this.__wbg_ptr) >>> 0
+       return XD.IETP(this.__wbg_ptr) >>> 0
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11986` → after: `L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11986) · [Before (L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11986)

```diff
-       return ki.o4nb(this.__wbg_ptr) >>> 0
+       return XD.lHkg(this.__wbg_ptr) >>> 0
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L11989` → after: `L11989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR11989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11989) · [Before (L11989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L11989)

```diff
-       return ki.HkMk(this.__wbg_ptr) >>> 0
+       return XD.iQMy(this.__wbg_ptr) >>> 0
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12000` → after: `L12000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12000) · [Before (L12000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12000)

```diff
-       ki.xWjm(WW, 0)
+       XD.dP3o(CC, 0)
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12003` → after: `L12003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12003) · [Before (L12003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12003)

```diff
-       return ki.uWOX(this.__wbg_ptr, WW) >>> 0
+       return XD.ZnMB(this.__wbg_ptr, CC) >>> 0
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12006` → after: `L12006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12006) · [Before (L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12006)

```diff
-       return ki.N91W(this.__wbg_ptr, WW) >>> 0
+       return XD.zSa3(this.__wbg_ptr, CC) >>> 0
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12009` → after: `L12009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12009) · [Before (L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12009)

```diff
-       const iW = ki.wHYi(void 0 === (OW = WW) || null === OW ? Number.MAX_SAFE_INTEGER : WW >>> 0);
+       const DC = XD.g7Dz(void 0 === (lC = CC) || null === lC ? Number.MAX_SAFE_INTEGER : CC >>> 0);
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12014` → after: `L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12014) · [Before (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12014)

```diff
-       return ki.hL41(this.__wbg_ptr) >>> 0
+       return XD.bZKF(this.__wbg_ptr) >>> 0
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12017` → after: `L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12017) · [Before (L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12017)

```diff
-       return ki.I7iu(this.__wbg_ptr) >>> 0
+       return XD.o4h5(this.__wbg_ptr) >>> 0
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12020` → after: `L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12020) · [Before (L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12020)

```diff
-       return ki.hTjG(this.__wbg_ptr, WW) >>> 0
+       return XD.ru1G(this.__wbg_ptr, CC) >>> 0
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12025` → after: `L12025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12025) · [Before (L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12025)

```diff
-     const OW = ti(WW, ki.DiKd, ki.BjDp),
+     const lC = bD(CC, XD.WneT, XD.aQ07),
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12027` → after: `L12027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12027) · [Before (L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12027)

```diff
-       EW = ki.u4I6(OW, mW, iW);
+       aC = XD.pnP9(lC, oC, DC);
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12032` → after: `L12032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12032) · [Before (L12032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12032)

```diff
-     ki.tdI3()
+     XD.cwan()
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12036` → after: `L12036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12036) · [Before (L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12036)

```diff
-     return ki.VSBq() >>> 0
+     return XD.uE4z() >>> 0
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12040` → after: `L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12040) · [Before (L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12040)

```diff
-     return 0 !== ki.fxhi(WW)
+     return 0 !== XD.xrjz(CC)
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12044` → after: `L12044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12044) · [Before (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12044)

```diff
-     return 0 !== ki.BvO5(WW)
+     return 0 !== XD.gwxn(CC)
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12048` → after: `L12048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12048) · [Before (L12048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12048)

```diff
-     ki.Rda9(WW)
+     XD.z95s(CC)
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12052` → after: `L12052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12052) · [Before (L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12052)

```diff
-     return ki.DpEM() >>> 0
+     return XD.LNo2() >>> 0
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12056` → after: `L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12056) · [Before (L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12056)

```diff
-     return ki.P5c8() >>> 0
+     return XD.m8zY() >>> 0
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12060` → after: `L12060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12060) · [Before (L12060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12060)

```diff
-     return 0 !== ki.h94j()
+     return 0 !== XD.ipJg()
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12064` → after: `L12064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12064) · [Before (L12064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12064)

```diff
-     return ki.v0ib() >>> 0
+     return XD.fcbY() >>> 0
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12070` → after: `L12070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12070) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12070)

```diff
-       const OW = ki.fPVZ();
+       const lC = XD.preZ();
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12073` → after: `L12073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12073) · [Before (L12073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12073)

```diff
-       ki.oqzH(WW, iW, 1)
+       XD.iHnE(CC, DC, 1)
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12078` → after: `L12078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12078) · [Before (L12078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12078)

```diff
-     ki.eJBc(mi(WW))
+     XD.TDgj(oD(CC))
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12084` → after: `L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12084) · [Before (L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12084)

```diff
-       IEeR: {
+       TaDk: {
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12086` → after: `L12086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12086) · [Before (L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12086)

```diff
-         pOEW: function(WW, iW) {
+         We8X: function(CC, DC) {
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12089` → after: `L12089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12089) · [Before (L12089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12089)

```diff
-         hIhR: function(WW, iW) {
+         Tkvu: function(CC, DC) {
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12092` → after: `L12092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12092) · [Before (L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12092)

```diff
-         JLgV: function(WW) {
+         ZfyB: function(CC) {
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12095` → after: `L12095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12095) · [Before (L12095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12095)

```diff
-         nt1F: function(WW, iW) {
+         RaBk: function(CC, DC) {
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12098` → after: `L12098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12098) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12098)

```diff
-         svcY: function(WW) {
+         jbof: function(CC) {
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12108` → after: `L12108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12108) · [Before (L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12108)

```diff
-     } : new FinalizationRegistry((WW => ki.sacr(WW, 1))),
+     } : new FinalizationRegistry((CC => XD.BNZX(CC, 1))),
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12112` → after: `L12112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12112) · [Before (L12112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12112)

```diff
-     } : new FinalizationRegistry((WW => ki.xWjm(WW, 1)));
+     } : new FinalizationRegistry((CC => XD.dP3o(CC, 1)));
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12189` → after: `L12189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12189) · [Before (L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12189)

```diff
-     return Ui = WW, ki = WW.exports, ji = iW, Ni = null, ki.hEv9(), ki
+     return iD = CC, XD = CC.exports, yD = DC, PD = null, XD.RY7l(), XD
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12213` → after: `L12213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12213) · [Before (L12213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12213)

```diff
-         if (!WW.ok) throw new Error(`failed to fetch Wasm: ${WW.status} ${WW.statusText} fetching '${WW.url}'`);
+         if (!CC.ok) throw new Error(`failed to fetch Wasm: ${CC.status} ${CC.statusText} fetching '${CC.url}'`);
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12243-L12244` → after: `L12243-L12244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12243-L12244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12243-L12244) · [Before (L12243-L12244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12243-L12244)

```diff
-       if (!JW()) throw new Error(`Bloxd wasm is not ready (${hW()}): check isBloxdWasmReady() first`);
-       if (KW !== WW) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${iW}`)
+       if (!SC()) throw new Error(`Bloxd wasm is not ready (${BC()}): check isBloxdWasmReady() first`);
+       if (xC !== CC) throw new Error(`Bloxd wasm was loaded as another module, which lacks ${DC}`)
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12247` → after: `L12247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12247) · [Before (L12247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12247)

```diff
-   var yi = OW(643);
+   var uD = lC(702);
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12254` → after: `L12254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12254) · [Before (L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12254)

```diff
-       } = OW(41318), lW = function(WW, iW, OW) {
+       } = lC(42323), kC = function(CC, DC, lC) {
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12256` → after: `L12256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12256) · [Before (L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12256)

```diff
-         for (const LW of WW.Fm) di(LW, OW);
+         for (const KC of CC.dl) TD(KC, lC);
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12259` → after: `L12259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12259) · [Before (L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12259)

```diff
-           Fm: WW.Fm,
+           dl: CC.dl,
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12265` → after: `L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12265) · [Before (L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12265)

```diff
-           throw new Error(`Custom world-gen terrain "${mW.name}" is not in this generator's catalogue (${WW.length>0?WW.join(", "):"empty"})`)
+           throw new Error(`Custom world-gen terrain "${oC.name}" is not in this generator's catalogue (${CC.length>0?CC.join(", "):"empty"})`)
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12270` → after: `L12270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12270) · [Before (L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12270)

```diff
-               if (null !== WW.zm) throw new Error(`Custom world-gen terrain "${WW.name}" takes no options`);
+               if (null !== CC.Tl) throw new Error(`Custom world-gen terrain "${CC.name}" takes no options`);
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12274-L12275` → after: `L12274-L12275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12274-L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12274-L12275) · [Before (L12274-L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12274-L12275)

```diff
-             if (null !== WW.zm) try {
-               OW = JSON.parse(WW.zm)
+             if (null !== CC.Tl) try {
+               lC = JSON.parse(CC.Tl)
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12277` → after: `L12277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12277) · [Before (L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12277)

```diff
-               throw new Error(`Custom world-gen terrain "${WW.name}" has invalid optionsJson: ${String(mW)}`, {
+               throw new Error(`Custom world-gen terrain "${CC.name}" has invalid optionsJson: ${String(oC)}`, {
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12284` → after: `L12284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12284) · [Before (L12284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12284)

```diff
-           Fm: WW.Fm,
+           dl: CC.dl,
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12287` → after: `L12287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12287) · [Before (L12287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12287)

```diff
-       }(null !== (tW = null === LW || void 0 === LW ? void 0 : LW.Im) && void 0 !== tW ? tW : null, cW, iW);
+       }(null !== (bC = null === KC || void 0 === KC ? void 0 : KC.sl) && void 0 !== bC ? bC : null, LC, DC);
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12289` → after: `L12289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12289) · [Before (L12289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12289)

```diff
-       const AW = null !== (ZW = null === LW || void 0 === LW ? void 0 : LW.layers) && void 0 !== ZW ? ZW : [];
+       const QC = null !== (cC = null === KC || void 0 === KC ? void 0 : KC.layers) && void 0 !== cC ? cC : [];
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12292` → after: `L12292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12292) · [Before (L12292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12292)

```diff
-         const OW = [...WW].sort(((WW, iW) => WW.Am - iW.Am));
+         const lC = [...CC].sort(((CC, DC) => CC.YD - DC.YD));
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12294` → after: `L12294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12294) · [Before (L12294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12294)

```diff
-           if (OW[mW].Am < OW[mW - 1].bm) throw new Error(`Custom world-gen layers overlap: [${OW[mW-1].Am}, ${OW[mW-1].bm}) and [${OW[mW].Am}, ${OW[mW].bm})`)
+           if (lC[oC].YD < lC[oC - 1].ND) throw new Error(`Custom world-gen layers overlap: [${lC[oC-1].YD}, ${lC[oC-1].ND}) and [${lC[oC].YD}, ${lC[oC].ND})`)
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12306` → after: `L12306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12306) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12306)

```diff
-         if (OW >= EW.Am && OW < EW.bm) return NW.getChunk(WW, iW, OW - EW.jm, mW);
+         if (lC >= aC.YD && lC < aC.ND) return PC.getChunk(CC, DC, lC - aC.pD, oC);
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12324-L12325` → after: `L12324-L12325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12324-L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12324-L12325) · [Before (L12324-L12325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12324-L12325)

```diff
-     if (WW.Am >= WW.bm) throw new Error(`Custom world-gen layer has minY (${WW.Am}) >= maxY (${WW.bm})`);
-     if (WW.Am % yi.A !== 0 || WW.bm % yi.A !== 0 || WW.jm % yi.A !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${yi.A}); got minY=${WW.Am}, maxY=${WW.bm}, groundY=${WW.jm}`);
+     if (CC.YD >= CC.ND) throw new Error(`Custom world-gen layer has minY (${CC.YD}) >= maxY (${CC.ND})`);
+     if (CC.YD % uD.D !== 0 || CC.ND % uD.D !== 0 || CC.pD % uD.D !== 0) throw new Error(`Custom world-gen layer bounds must be multiples of chunkSize (${uD.D}); got minY=${CC.YD}, maxY=${CC.ND}, groundY=${CC.pD}`);
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12327-L12330` → after: `L12327-L12330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12327-L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12327-L12330) · [Before (L12327-L12330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12327-L12330)

```diff
-         if (void 0 === (0, yi.E)(WW.Mm, iW)) throw new Error(`Custom world-gen caves lavaPitBlock "${WW.Mm}" not found in blockMetadata`);
-         if (WW.Km)
-           for (const OW of WW.Km) Hi(OW, iW)
-       }(WW.km, iW), 0 === WW.Dm.length) throw new Error("Custom world-gen layer must have at least one biome");
+         if (void 0 === (0, uD.J)(CC.al, DC)) throw new Error(`Custom world-gen caves lavaPitBlock "${CC.al}" not found in blockMetadata`);
+         if (CC.Pl)
+           for (const lC of CC.Pl) BD(lC, DC)
+       }(CC.Dl, DC), 0 === CC.Xl.length) throw new Error("Custom world-gen layer must have at least one biome");
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12332` → after: `L12332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12332) · [Before (L12332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12332)

```diff
-     for (const mW of WW.Dm) oi(mW, iW), OW += mW.frequency;
+     for (const oC of CC.Xl) UD(oC, DC), lC += oC.frequency;
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12334` → after: `L12334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12334) · [Before (L12334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12334)

```diff
-     for (const mW of WW.Bm) di(mW, iW)
+     for (const oC of CC.ul) TD(oC, DC)
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12340-L12342` → after: `L12340-L12342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12340-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12340-L12342) · [Before (L12340-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12340-L12342)

```diff
-       Ym: mW,
-       ym: EW,
-       Tm: NW
+       Kl: oC,
+       Ll: aC,
+       vl: PC
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12344-L12345` → after: `L12344-L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12344-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12344-L12345) · [Before (L12344-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12344-L12345)

```diff
-     if (void 0 === (0, yi.E)(OW, iW)) throw new Error(`Custom world-gen cave decoration blockName "${OW}" not found in blockMetadata`);
-     if (!mW && !EW && !NW) throw new Error(`Custom world-gen cave decoration "${OW}" must allow at least one of floor/walls/ceiling anchoring`);
+     if (void 0 === (0, uD.J)(lC, DC)) throw new Error(`Custom world-gen cave decoration blockName "${lC}" not found in blockMetadata`);
+     if (!oC && !aC && !PC) throw new Error(`Custom world-gen cave decoration "${lC}" must allow at least one of floor/walls/ceiling anchoring`);
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12348-L12349` → after: `L12348-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12348-L12349) · [Before (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12348-L12349)

```diff
-     if (NW && ni(OW, "meta|rot1|top", iW), ui(WW.Jm, OW, "Jm"), ui(WW.hm, OW, "hm"), !Number.isInteger(WW.Hm) || WW.Hm < 0) throw new Error(`Custom world-gen cave decoration "${OW}" minPlacements must be a non-negative integer, got ${WW.Hm}`);
-     if (!(0, yi.K)(WW.nm) && (ui(WW.nm.om, OW, "depthRamp.deepClusterChance"), WW.nm.dm <= WW.nm.gm)) throw new Error(`Custom world-gen cave decoration "${OW}" deepY must be strictly smaller than shallowY, but ${WW.nm.dm} <= ${WW.nm.gm} `)
+     if (PC && sD(lC, "meta|rot1|top", DC), ZD(CC.bl, lC, "bl"), ZD(CC.cl, lC, "cl"), !Number.isInteger(CC.hl) || CC.hl < 0) throw new Error(`Custom world-gen cave decoration "${lC}" minPlacements must be a non-negative integer, got ${CC.hl}`);
+     if (!(0, uD.O)(CC.kl) && (ZD(CC.kl.rl, lC, "depthRamp.deepClusterChance"), CC.kl.yl <= CC.kl.il)) throw new Error(`Custom world-gen cave decoration "${lC}" deepY must be strictly smaller than shallowY, but ${CC.kl.yl} <= ${CC.kl.il} `)
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12353-L12354` → after: `L12353-L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12353-L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12353-L12354) · [Before (L12353-L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12353-L12354)

```diff
-     const mW = `${WW}|${iW}`;
-     if (void 0 === (0, yi.E)(mW, OW)) throw new Error(`Custom world-gen cave decoration "${WW}" is missing directional variant "${mW}" required for wall/ceiling anchoring`)
+     const oC = `${CC}|${DC}`;
+     if (void 0 === (0, uD.J)(oC, lC)) throw new Error(`Custom world-gen cave decoration "${CC}" is missing directional variant "${oC}" required for wall/ceiling anchoring`)
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12358` → after: `L12358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12358) · [Before (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12358)

```diff
-     if (WW < 0 || WW > 1) throw new Error(`Custom world-gen cave decoration "${iW}" ${OW} must be in [0, 1], got ${WW}`)
+     if (CC < 0 || CC > 1) throw new Error(`Custom world-gen cave decoration "${DC}" ${lC} must be in [0, 1], got ${CC}`)
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12362-L12368` → after: `L12362-L12368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12362-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12362-L12368) · [Before (L12362-L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12362-L12368)

```diff
-     if (WW.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${WW.frequency}`);
-     if (void 0 === (0, yi.E)(WW.pm, iW)) throw new Error(`Custom world-gen biome topsoilBlock "${WW.pm}" not found in blockMetadata`);
-     if (void 0 === (0, yi.E)(WW.fm, iW)) throw new Error(`Custom world-gen biome lowsoilBlock "${WW.fm}" not found in blockMetadata`);
-     if (0 === WW.Cm.length) throw new Error("Custom world-gen biome must have at least one stoneType");
-     for (const OW of WW.Cm) {
-       if (OW.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${OW.frequency}`);
-       if (void 0 === (0, yi.E)(OW.blockName, iW)) throw new Error(`Custom world-gen biome stoneType blockName "${OW.blockName}" not found in blockMetadata`)
+     if (CC.frequency <= 0) throw new Error(`Custom world-gen biome frequency must be positive, got ${CC.frequency}`);
+     if (void 0 === (0, uD.J)(CC.El, DC)) throw new Error(`Custom world-gen biome topsoilBlock "${CC.El}" not found in blockMetadata`);
+     if (void 0 === (0, uD.J)(CC.xl, DC)) throw new Error(`Custom world-gen biome lowsoilBlock "${CC.xl}" not found in blockMetadata`);
+     if (0 === CC.nl.length) throw new Error("Custom world-gen biome must have at least one stoneType");
+     for (const lC of CC.nl) {
+       if (lC.frequency <= 0) throw new Error(`Custom world-gen biome stoneType frequency must be positive, got ${lC.frequency}`);
+       if (void 0 === (0, uD.J)(lC.blockName, DC)) throw new Error(`Custom world-gen biome stoneType blockName "${lC.blockName}" not found in blockMetadata`)
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12373-L12377` → after: `L12373-L12377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12373-L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12373-L12377) · [Before (L12373-L12377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12373-L12377)

```diff
-     if (void 0 === (0, yi.E)(WW.blockName, iW)) throw new Error(`Custom world-gen ore blockName "${WW.blockName}" not found in blockMetadata`);
-     if (WW.radius < 0) throw new Error(`Custom world-gen ore "${WW.blockName}" radius must be >= 0, got ${WW.radius}`);
-     if (WW.Rm <= 0) throw new Error(`Custom world-gen ore "${WW.blockName}" minDistBetweenDeposits must be > 0, got ${WW.Rm}`);
-     if (WW.Am > WW.bm) throw new Error(`Custom world-gen ore "${WW.blockName}" minY (${WW.Am}) must be <= maxY (${WW.bm})`);
-     if (WW.Gm < 0 || WW.Gm > 1) throw new Error(`Custom world-gen ore "${WW.blockName}" spawnChance must be in [0, 1], got ${WW.Gm}`)
+     if (void 0 === (0, uD.J)(CC.blockName, DC)) throw new Error(`Custom world-gen ore blockName "${CC.blockName}" not found in blockMetadata`);
+     if (CC.radius < 0) throw new Error(`Custom world-gen ore "${CC.blockName}" radius must be >= 0, got ${CC.radius}`);
+     if (CC.Sl <= 0) throw new Error(`Custom world-gen ore "${CC.blockName}" minDistBetweenDeposits must be > 0, got ${CC.Sl}`);
+     if (CC.YD > CC.ND) throw new Error(`Custom world-gen ore "${CC.blockName}" minY (${CC.YD}) must be <= maxY (${CC.ND})`);
+     if (CC.Bl < 0 || CC.Bl > 1) throw new Error(`Custom world-gen ore "${CC.blockName}" spawnChance must be in [0, 1], got ${CC.Bl}`)
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12383-L12386` → after: `L12383-L12386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12383-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12383-L12386) · [Before (L12383-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12383-L12386)

```diff
-       Rm: 10,
-       Am: -98,
-       bm: -78,
-       Gm: .4
+       Sl: 10,
+       YD: -98,
+       ND: -78,
+       Bl: .4
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12391-L12394` → after: `L12391-L12394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12391-L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12391-L12394) · [Before (L12391-L12394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12391-L12394)

```diff
-       Rm: 6,
-       Am: -40,
-       bm: 20,
-       Gm: .6
+       Sl: 6,
+       YD: -40,
+       ND: 20,
+       Bl: .6
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12398-L12401` → after: `L12398-L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12398-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12398-L12401) · [Before (L12398-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12398-L12401)

```diff
-       Rm: 10,
-       Am: -75,
-       bm: -55,
-       Gm: .4
+       Sl: 10,
+       YD: -75,
+       ND: -55,
+       Bl: .4
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12405` → after: `L12405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12405) · [Before (L12405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12405)

```diff
-       zm: null
+       Tl: null
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12408` → after: `L12408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12408) · [Before (L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12408)

```diff
-     [ei]: () => OW(41221).c
+     [dD]: () => lC(42202).e
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12432` → after: `L12432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12432) · [Before (L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12432)

```diff
-       if (!ai.includes(iW)) throw new Error(`Invalid port offset "${WW}". Must be one of: ${ai.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
+       if (!fD.includes(DC)) throw new Error(`Invalid port offset "${CC}". Must be one of: ${fD.join(", ")}. Leave the port offset environment variable unset to use the default ports, or run tools/DevPorts.ts to claim a slot.`);
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12510` → after: `L12510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12510) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12510)

```diff
-     const iW = Ri() ? Qi : WO;
+     const DC = HD() ? YD : ND;
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12919` → after: `L12919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12919) · [Before (L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12919)

```diff
-     if (PO.has(WW)) throw new Error(`Duplicate leave code: ${WW}`);
+     if (al.has(CC)) throw new Error(`Duplicate leave code: ${CC}`);
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12942` → after: `L12942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12942) · [Before (L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12942)

```diff
-     return WW === iW ? NW + mW * mW <= WW * WW : WW > iW ? Math.abs(mW) <= iW && NW + mW * mW <= WW * WW : NW <= WW * WW && NW + mW * mW <= iW * iW
+     return CC === DC ? PC + oC * oC <= CC * CC : CC > DC ? Math.abs(oC) <= DC && PC + oC * oC <= CC * CC : PC <= CC * CC && PC + oC * oC <= DC * DC
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L12960` → after: `L12960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR12960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12960) · [Before (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L12960)

```diff
-     const WW = Promise.all([OW.e(85), OW.e(89), OW.e(86), OW.e(87), OW.e(88), OW.e(82)]).then((() => OW(41308))).then((WW => {
+     const CC = Promise.all([lC.e(86), lC.e(90), lC.e(87), lC.e(88), lC.e(89), lC.e(83)]).then((() => lC(42316))).then((CC => {
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13003` → after: `L13003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13003) · [Before (L13003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13003)

```diff
-               reason: `its memory stats trapped (${String(iW)})`
+               reason: `its memory stats trapped (${String(DC)})`
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13009` → after: `L13009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13009) · [Before (L13009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13009)

```diff
-               const OW = cW.rj();
+               const lC = LC.Ci();
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13012` → after: `L13012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13012) · [Before (L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13012)

```diff
-                 return String.fromCharCode(...new Uint8Array(uW().buffer, WW.zj(), 32))
+                 return String.fromCharCode(...new Uint8Array(UC().buffer, CC.Di(), 32))
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13025` → after: `L13025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13025) · [Before (L13025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13025)

```diff
-               PW = jW.jZ, ZW = new Uint16Array(PW * PW * PW),
+               AC = yC.kc, cC = new Uint16Array(AC * AC * AC),
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13034` → after: `L13034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13034) · [Before (L13034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13034)

```diff
-                           reason: `the memory ceiling was not set (${String(mW)})`
+                           reason: `the memory ceiling was not set (${String(oC)})`
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13038` → after: `L13038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13038) · [Before (L13038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13038)

```diff
-                         cW = new(Yi().Ij)
+                         LC = new(wD().Ny)
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13042` → after: `L13042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13042) · [Before (L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13042)

```diff
-                           reason: `GeneratedChunkEncoder did not start (${String(mW)})`
+                           reason: `GeneratedChunkEncoder did not start (${String(oC)})`
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13052` → after: `L13052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13052) · [Before (L13052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13052)

```diff
-                           reason: `${xO} (${String(iW)})`
+                           reason: `${bl} (${String(DC)})`
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13057` → after: `L13057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13057) · [Before (L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13057)

```diff
-                       reason: `wasm did not start (${HW()})`
+                       reason: `wasm did not start (${sC()})`
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13061` → after: `L13061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13061) · [Before (L13061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13061)

```diff
-                     reason: `chunk size ${PW} is not the encoder's 32`
+                     reason: `chunk size ${AC} is not the encoder's 32`
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13072` → after: `L13072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13072) · [Before (L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13072)

```diff
-                 wW = new Ti(PW, LW.blockMetadata, LW.itemMetadata, WW.Lm, !1, WW.wm, WW.Zm, mW, bW)
+                 vC = new jD(AC, KC.blockMetadata, KC.itemMetadata, CC.WD, !1, CC.mD, CC.GD, oC, rC)
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13097` → after: `L13097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13097) · [Before (L13097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13097)

```diff
-                     const OW = WW.Fj(),
+                     const lC = CC.li(),
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13099` → after: `L13099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13099) · [Before (L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13099)

```diff
-                       EW = iW.byteLength >= mW ? iW : new ArrayBuffer(mW),
+                       aC = DC.byteLength >= oC ? DC : new ArrayBuffer(oC),
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js` (Changed code · before: `L13102` → after: `L13102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bedR13102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-100414e7a3b95bdc7433dc849cec26df49ed7e0f61d79442130eb734c7e25bed) · [After (L13102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13102) · [Before (L13102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorker.js#L13102)

```diff
-                     return PW.set(new Uint8Array(NW, WW.zj(), Bi)), PW.set(new Uint8Array(NW, WW.Qj(), OW), Bi), {
+                     return AC.set(new Uint8Array(PC, CC.Di(), OD)), AC.set(new Uint8Array(PC, CC.oi(), lC), OD), {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L1-L2` → after: `L1-L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0) · [After (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L1-L2) · [Before (L1-L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L1-L2)

```diff
- export const id = 84;
- export const ids = [84];
+ export const id = 85;
+ export const ids = [85];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L4)

```diff
-   37646: (WW, iW, OW) => {
+   38175: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L44)

```diff
-           if (iW > 0 && OW.searchParams.set("cache-bust", `${Date.now()}-${iW}`), await this.fetchWhole(OW, WW)) return this.scriptUrl = OW, !0;
+           if (DC > 0 && lC.searchParams.set("cache-bust", `${Date.now()}-${DC}`), await this.fetchWhole(lC, CC)) return this.scriptUrl = lC, !0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L86)

```diff
-   54840: (WW, iW, OW) => {
+   55479: (CC, DC, lC) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-df576023a671a3016d0c142e9de2d13fb49ae72e22837444ac178f1df1dac0d0) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/worldgenWorkerLoader.js#L94)

```diff
-     const mW = new(OW(37646).e)(new URL(OW.p + OW.u(83), OW.b), {
+     const oC = new(lC(38175).e)(new URL(lC.p + lC.u(84), lC.b), {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.css` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/main.css` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a)

#### 1. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L28)

```diff
-   height: calc(100vh - 1.5rem)
+   --home-inner-height: calc(100vh - 1.5rem)
```

#### 2. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L45-L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L46) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L45-L46)

```diff
-   height: 100vh;
-   height: 100dvh;
+   height: var(--home-inner-height);
```

#### 3. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L94-L95` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L104) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L94-L95)

```diff
-   flex-direction: column;
-   flex-grow: 1
+   flex-direction: column
```

#### 4. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L154-L155` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L167-L171) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L154-L155)

```diff
-   height: 0;
-   margin-bottom: -1rem;
+   height: var(--home-inner-height);
+   margin: calc(var(--home-inner-padding-top)*-1) calc(var(--home-inner-padding-right)*-1) calc(var(--home-inner-padding-top) - var(--home-inner-height) - 1rem) calc(var(--home-inner-padding-left)*-1);
+   overflow: hidden;
+   overflow: clip;
+   pointer-events: none;
```

#### 5. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L157` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L173) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L157)

```diff
-   top: 0;
+   top: calc(var(--home-inner-padding-top)*-1);
```

#### 6. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L165-L167` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L181-L182) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L165-L167)

```diff
-   height: calc(100dvh + 256px);
-   left: calc(var(--home-inner-padding-left)*-1);
-   pointer-events: none;
+   height: calc(100% + 256px);
+   left: 0;
```

#### 7. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L169-L170` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L184-L185) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L169-L170)

```diff
-   right: calc(var(--home-inner-padding-right)*-1);
-   top: calc(-256px - var(--home-inner-padding-top))
+   right: 0;
+   top: -256px
```

#### 8. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9408-L9411` → after: `L9631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L9631) · [Before (L9408-L9411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L9408-L9411)

```diff
- .PlayerRows:has(.Dropdown-root.is-open) {
-   z-index: 2
- }
- 
+ .PlayerRows,
```

#### 9. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9673-L9674` → after: `L9893-L9896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9893-L9896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L9893-L9896) · [Before (L9673-L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L9673-L9674)

```diff
- .StoreWallet {
-   align-items: center;
+ .LeftGamePromptCard {
+   background-color: rgba(255, 185, 20, .1);
+   border-left: .2rem solid #ffb914;
+   box-sizing: border-box;
```

#### 10. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9676-L9680` → after: `L9898-L9899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9898-L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L9898-L9899) · [Before (L9676-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L9676-L9680)

```diff
-   gap: .6rem
- }
- 
- .StoreWallet .PremiumCurrencyAmountBalance {
-   font-size: 1.6rem
+   flex-direction: column;
+   gap: .5rem
```

#### 11. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L9683-L9760` → after: `L9902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR9902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L9902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L9902) · [Before (L9683-L9760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L9683-L9760)

```diff
- .StoreWallet .StoreWalletPlusContainer {
-   align-items: center;
-   background-color: #c16088;
-   display: flex;
-   height: 1.6rem;
-   justify-content: center;
-   width: 1.6rem
- }
- 
- .StoreWallet .StoreWalletPlusContainer .StoreWalletPlus {
-   color: #fff;
-   font-size: 1.2rem
- }
- 
- .BlueButton.JoinDiscordWorldButton {
-   text-shadow: -1px -1px 0 #303a59, -1px 0 0 #303a59, -1px 1px 0 #303a59, 0 -1px 0 #303a59, 0 0 0 #303a59, 0 1px 0 #303a59, 1px -1px 0 #303a59, 1px 0 0 #303a59, 1px 1px 0 #303a59
- ... (62 more removed lines; see GitHub link above)
+ .LeftGamePromptCard .LeftGamePromptCardHeader {
```

#### 12. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L12113` → after: `L12260-L12272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L12260-L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L12260-L12272) · [Before (L12113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L12113)

```diff
-   position: absolute
+   position: absolute;
+   text-shadow: none
+ }
+ 
+ .PremiumCurrencyBundles .PremiumCurrencyBundle .PremiumCurrencyBundlePile .PremiumCurrencyBundleDiscount {
+   background-color: #1dd06d;
+   color: #1a1f2e;
+   font-size: .8rem;
+   font-weight: 800;
+   padding: .1rem .6rem;
+   position: absolute;
+   text-shadow: none;
+   top: 0
```

#### 13. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L13697` → after: `L13978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR13978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L13978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L13978) · [Before (L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L13697)

```diff
- .BloxdDropdownAnchor {
+ .BloxdDropdownWrapper {
```

#### 14. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L13701` → after: `L13982-L13991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR13982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L13982-L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L13982-L13991) · [Before (L13701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L13701)

```diff
- .BloxdDropdownAnchor .Dropdown-menu {
+ .BloxdDropdownWrapper .Dropdown-control:focus-visible {
+   outline: 2px solid #ffb914;
+   outline-offset: -2px
+ }
+ 
+ .BloxdDropdownWrapper .Dropdown-option.KeyboardActiveOption {
+   background-color: rgba(57, 73, 128, .6)
+ }
+ 
+ .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-menu {
```

#### 15. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L13705` → after: `L13995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR13995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L13995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L13995) · [Before (L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L13705)

```diff
- .BloxdDropdownAnchor .Dropdown-root.is-open:after {
+ .BloxdDropdownWrapper.RevealsOnOpen .Dropdown-root.is-open:after {
```

#### 16. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14093` → after: `L14405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14405) · [Before (L14093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14093)

```diff
-   filter: invert(100%) drop-shadow(-1px -1px 0 #000) drop-shadow(1px -1px 0 #000) drop-shadow(-1px 1px 0 #000) drop-shadow(1px 1px 0 #000) drop-shadow(0 3px 1px rgba(0, 0, 0, .486));
+   filter: invert(100%);
```

#### 17. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14127-L14138` → after: `L14439-L14440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14439-L14440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14439-L14440) · [Before (L14127-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14127-L14138)

```diff
- .LoadingOverlay {
-   align-items: stretch;
-   background-color: #22283b;
-   display: flex;
-   flex-direction: row;
-   height: 100vh;
-   height: 100dvh;
-   left: 0;
-   position: fixed;
-   top: 0;
-   width: 100vw;
-   z-index: 18
+ .TurnPhonePrompt {
+   gap: min(2rem, 4vw)
```

#### 18. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14141-L14142` → after: `L14443-L14448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14443-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14443-L14448) · [Before (L14141-L14142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14141-L14142)

```diff
- .LoadingOverlay.LoadingOverlayReady {
-   background-color: rgba(26, 31, 46, .6)
+ .TurnPhonePrompt .TurningPhone {
+   aspect-ratio: 1;
+   display: grid;
+   padding-bottom: min(2rem, 3vw);
+   place-items: center;
+   width: min(36vw, 14rem)
```

#### 19. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14145-L14146` → after: `L14451-L14458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14451-L14458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14451-L14458) · [Before (L14145-L14146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14145-L14146)

```diff
- .LoadingOverlay.LoadingOverlayReady .MiniLoadingMessage {
-   opacity: 0
+ .TurnPhonePrompt .TurningPhone .TurningPhoneBody {
+   animation: TurningPhoneTurn 2.8s ease-in-out infinite;
+   background-color: #333;
+   border: max(4px, 1.1vw) solid #f2f2f2;
+   box-sizing: border-box;
+   height: 92%;
+   padding: 10% 8%;
+   width: 50%
```

#### 20. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14149-L14151` → after: `L14461-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14461-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14461-L14464) · [Before (L14149-L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14149-L14151)

```diff
- .LoadingOverlay {
-   contain: layout style paint;
-   isolation: isolate
+ .TurnPhonePrompt .TurningPhone .TurningPhoneBody .TurningPhoneScreen {
+   background: linear-gradient(270deg, #85baff 0 58%, #1dd06d 58% 72%, #e8590c 72%);
+   height: 100%;
+   width: 100%
```

#### 21. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14154-L14155` → after: `L14467-L14471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14467-L14471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14467-L14471) · [Before (L14154-L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14154-L14155)

```diff
- .LoadingOverlay.LoadingOverlay-enter {
-   opacity: 0
+ @media(prefers-reduced-motion:reduce) {
+   .TurnPhonePrompt .TurningPhone .TurningPhoneBody {
+     animation: none;
+     transform: rotate(-90deg)
+   }
```

#### 22. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14158-L14160` → after: `L14474-L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14474-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14474-L14476) · [Before (L14158-L14160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14158-L14160)

```diff
- .LoadingOverlay.LoadingOverlay-enter-active,
- .LoadingOverlay.LoadingOverlay-exit {
-   opacity: 1
+ .TurnPhonePrompt .TurnPhoneTitle {
+   font-size: min(10rem, 9vw);
+   line-height: 1.15
```

#### 23. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14163-L14164` → after: `L14479-L14486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14479-L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14479-L14486) · [Before (L14163-L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14163-L14164)

```diff
- .LoadingOverlay.LoadingOverlay-exit-active {
-   opacity: 0
+ .TurnPhonePrompt .TurnPhoneLockLink {
+   color: #cfcfcf;
+   display: grid;
+   font-size: max(13px, 3.3vw);
+   min-height: 44px;
+   padding: 0 1rem;
+   place-items: center;
+   text-decoration: underline
```

#### 24. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14167-L14169` → after: `L14489-L14490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14489-L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14489-L14490) · [Before (L14167-L14169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14167-L14169)

```diff
- .LoadingOverlay .LoadingOverlayLeft {
-   display: flex;
-   flex-direction: column
+ .TurnPhonePrompt .TurnPhoneLockLink.TurnPhoneLockLinkWaiting {
+   visibility: hidden
```

#### 25. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14172-L14174` → after: `L14493-L14497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14493-L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14493-L14497) · [Before (L14172-L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14172-L14174)

```diff
- .LoadingOverlay .LoadingOverlayLeft .BackButtonContainer {
-   font-size: 2rem;
-   padding: max(var(--notchTop), 1rem) 0 0 max(var(--notchLeft), 1rem)
+ .TurnPhonePrompt .TurnPhoneLockHelp {
+   grid-gap: min(1rem, 2vw);
+   display: grid;
+   gap: min(1rem, 2vw);
+   justify-items: center
```

#### 26. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14177-L14179` → after: `L14500-L14641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14500-L14641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14500-L14641) · [Before (L14177-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14177-L14179)

```diff
- .LoadingOverlay .LoadingOverlayLeft .LoadingOverlayLeftInner {
-   align-items: center;
-   display: flex;
+ .TurnPhonePrompt .RotationLockPicture {
+   aspect-ratio: 1;
+   background-color: #303a59;
+   border: 1px solid #0f0f0f;
+   border-radius: 0;
+   display: grid;
+   place-items: center;
+   width: max(52px, 13vw)
+ }
+ 
+ .TurnPhonePrompt .RotationLockPicture>* {
+   grid-area: 1/1
+ }
+ 
+ .TurnPhonePrompt .RotationLockPicture .RotationLockArrow {
+   color: #cfcfcf;
+ ... (126 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14373` → after: `L14851-L14860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14851-L14860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14851-L14860) · [Before (L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14373)

```diff
-   position: absolute
+   position: absolute;
+   transform-origin: 50% 100%;
+   transition: transform .2s ease-out
+ }
+ 
+ @media(prefers-reduced-motion:reduce) {
+   .LoadingCharacters .LoadingFigure {
+     animation: none;
+     transition: none
+   }
```

#### 28. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L14389-L14390` → after: `L14876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR14876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L14876) · [Before (L14389-L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L14389-L14390)

```diff
-   cursor: grab;
-   touch-action: none
+   pointer-events: none
```

#### 29. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18813-L18817` → after: `L19346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19346) · [Before (L18813-L18817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18813-L18817)

```diff
- .CgFirstPlayHero {
-   align-items: stretch;
-   background-color: #3c4b68;
-   border: 1px solid #0f0f0f;
-   border-radius: 0;
+ .InterestStrip {
```

#### 30. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18819-L18822` → after: `L19348-L19349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19348-L19349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19348-L19349) · [Before (L18819-L18822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18819-L18822)

```diff
-   display: flex;
-   gap: 1.25rem;
-   margin: .5rem 0 1rem;
-   padding: .75rem;
+   margin-bottom: 1.5rem;
+   padding: 1.25rem;
```

#### 31. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18826-L18855` → after: `L19353-L19357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19353-L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19353-L19357) · [Before (L18826-L18855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18826-L18855)

```diff
- .CgFirstPlayHero .CgFirstPlayHeroArt {
-   flex: 0 0 auto;
-   width: min(40%, 30rem, 45vh)
- }
- 
- .CgFirstPlayHero .CgFirstPlayHeroText {
-   display: flex;
-   flex: 1 1 auto;
-   flex-direction: column;
-   gap: .6rem;
-   justify-content: center;
-   min-width: 0
- }
- 
- .CgFirstPlayHero .CgFirstPlayHeroEyebrow {
-   color: #ffb914;
- ... (14 more removed lines; see GitHub link above)
+ @media(orientation:landscape)and (max-height:500px) {
+   .InterestStrip {
+     margin-bottom: .75rem;
+     padding: .6rem
+   }
```

#### 32. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18857-L18861` → after: `L19359-L19360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19359-L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19359-L19360) · [Before (L18857-L18861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18857-L18861)

```diff
- @media(max-aspect-ratio:1/1), (max-width:600px) {
-   .CgFirstPlayHero {
-     align-items: center;
-     gap: .6rem;
-     padding: .5rem
+   .InterestStrip .InterestPicker {
+     gap: .5rem
```

#### 33. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18864-L18865` → after: `L19363-L19364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19363-L19364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19363-L19364) · [Before (L18864-L18865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18864-L18865)

```diff
-   .CgFirstPlayHero .CgFirstPlayHeroArt {
-     width: min(40%, 45vh)
+   .InterestStrip .InterestPickerTitle {
+     font-size: 1.4rem
```

#### 34. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18868-L18869` → after: `L19367-L19368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19367-L19368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19367-L19368) · [Before (L18868-L18869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18868-L18869)

```diff
-   .CgFirstPlayHero .CgFirstPlayHeroTagline {
-     font-size: 1rem
+   .InterestStrip .InterestTiles {
+     gap: .4rem
```

#### 35. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18872-L18875` → after: `L19371-L19372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19371-L19372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19371-L19372) · [Before (L18872-L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18872-L18875)

```diff
-   .CgFirstPlayHero .CgFirstPlayHeroPlay {
-     align-self: stretch;
-     font-size: 1.2rem;
-     min-width: 0
+   .InterestStrip .InterestTile {
+     aspect-ratio: 4/3
```

#### 36. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18879-L18880` → after: `L19376-L19383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19376-L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19376-L19383) · [Before (L18879-L18880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18879-L18880)

```diff
- .CgSaveProgressBody {
-   align-items: center;
+ .InterestStrip {
+   background-color: rgba(57, 73, 128, .45);
+   border: 1px solid #0f0f0f;
+   border-radius: 0
+ }
+ 
+ .InterestPicker {
+   container: interestPicker/inline-size;
```

#### 37. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18885-L18887` → after: `L19389-L19394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19389-L19394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19389-L19394) · [Before (L18885-L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18885-L18887)

```diff
- .CgSaveProgressBody .CgSaveProgressText {
-   flex: 1 1 auto;
-   min-width: 0
+ .InterestPickerHeader {
+   align-items: center;
+   display: flex;
+   flex-wrap: wrap;
+   gap: 1rem;
+   justify-content: space-between
```

#### 38. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18890-L18892` → after: `L19397-L19401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19397-L19401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19397-L19401) · [Before (L18890-L18892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18890-L18892)

```diff
- .CgSaveProgressBody .CgSaveProgressTitle {
-   color: #ffb914;
-   font-size: 1.3rem
+ .InterestPickerTitle {
+   font-size: 1.6rem;
+   font-weight: 700;
+   margin: 0;
+   text-align: left
```

#### 39. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18895-L18898` → after: `L19404-L19407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19404-L19407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19404-L19407) · [Before (L18895-L18898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18895-L18898)

```diff
- .CgSaveProgressBody .CgSaveProgressSubtitle {
-   color: #f2f2f2;
-   font-size: 1rem;
-   line-height: 1.3
+ @media(orientation:portrait)and (max-width:600px) {
+   .InterestPickerTitle {
+     font-size: 1.3rem
+   }
```

#### 40. `bundles/preprod.bloxd.io/main.css` (Changed code · before: `L18901-L18903` → after: `L19410-L19414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2aR19410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e7c398d0dbc142132d03a1497dd33acfba0ac56d7d8be588e2cfbff578249b2a) · [After (L19410-L19414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.css#L19410-L19414) · [Before (L18901-L18903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.css#L18901-L18903)

```diff
- .CgSaveProgressBody .CgSaveProgressLogin {
-   flex: 0 0 auto;
-   min-width: 13rem
+ .InterestPickerActions {
+   align-items: center;
+   display: flex;
+   gap: 1rem;
+   margin-left: auto
```
