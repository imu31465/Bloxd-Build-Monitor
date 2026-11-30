# Changed — Bundle Modifications Report (Part 023 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `23 / 76` (**321** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/617.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/617.js` (867 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56)

#### 470. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10904-L10906` → after: `L9900-L9920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9900-L9920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9900-L9920) · [Before (L10904-L10906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10904-L10906)

```diff
- 
-       function It(WW) {
-         return 227 === WW.kind && 61 === WW.operatorToken.kind
+       blockAt(CC, DC, lC, oC) {
+         let {
+           firstLine: aC,
+           lastLine: PC,
+           perLine: AC,
+           perChar: KC
+         } = this.heightMetrics(DC, oC);
+         if (DC.lineWrapping) {
+           let aC = oC + (CC < DC.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (CC - lC) / this.height)) * this.length)),
+             PC = DC.doc.lineAt(aC),
+             LC = AC + PC.length * KC,
+             vC = Math.max(lC, CC - LC / 2);
+           return new Oo(PC.from, PC.length, vC, LC, 0)
+         } {
+           let oC = Math.max(0, Math.min(PC - aC, Math.floor((CC - lC) / AC))),
+             {
+ ... (5 more added lines; see GitHub link above)
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10908-L10910` → after: `L9922-L9965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9922-L9965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9922-L9965) · [Before (L10908-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10908-L10910)

```diff
- 
-       function rt(WW) {
-         return Eo(WW) && yu(WW.typeName) && "const" === WW.typeName.escapedText && !WW.typeArguments
+       lineAt(CC, DC, lC, oC, aC) {
+         if (DC == Vo.ByHeight) return this.blockAt(CC, lC, oC, aC);
+         if (DC == Vo.ByPosNoHeight) {
+           let {
+             from: DC,
+             to: oC
+           } = lC.doc.lineAt(CC);
+           return new Oo(DC, oC - DC, 0, 0, 0)
+         }
+         let {
+           firstLine: PC,
+           perLine: AC,
+           perChar: KC
+         } = this.heightMetrics(lC, aC), LC = lC.doc.lineAt(CC), vC = AC + LC.length * KC, bC = LC.number - PC, cC = oC + AC * bC + KC * (LC.from - aC - bC);
+         return new Oo(LC.from, LC.length, Math.max(oC, Math.min(cC, oC + this.height - vC)), vC, 0)
+       }
+ ... (28 more added lines; see GitHub link above)
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10912-L10914` → after: `L9967-L9968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9967-L9968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9967-L9968) · [Before (L10912-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10912-L10914)

```diff
- 
-       function zt(WW) {
-         return Ng(WW, 8)
+       decomposeLeft(CC, DC) {
+         DC.push(new zo(CC - 1), null)
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10916-L10918` → after: `L9970-L9971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9970-L9971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9970-L9971) · [Before (L10916-L10918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10916-L10918)

```diff
- 
-       function Ft(WW) {
-         return cd(WW) && !!(64 & WW.flags)
+       decomposeRight(CC, DC) {
+         DC.push(null, new zo(this.length - CC - 1))
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10920-L10922` → after: `L9973-L10028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9973-L10028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9973-L10028) · [Before (L10920-L10922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10920-L10922)

```diff
- 
-       function Qt(WW) {
-         return 253 === WW.kind || 252 === WW.kind
+       updateHeight(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           oC = arguments.length > 3 ? arguments[3] : void 0,
+           aC = DC + this.length;
+         if (oC && oC.from <= DC + this.length && oC.more) {
+           let lC = [],
+             PC = Math.max(DC, oC.from),
+             AC = -1;
+           for (oC.from > DC && lC.push(new zo(oC.from - DC - 1).updateHeight(CC, DC)); PC <= aC && oC.more;) {
+             let DC = CC.doc.lineAt(PC).length;
+             lC.length && lC.push(null);
+             let aC = oC.heights[oC.index++],
+               KC = 0;
+             aC < 0 && (KC = -aC, aC = oC.heights[oC.index++]), -1 == AC ? AC = aC : Math.abs(aC - AC) >= Ho && (AC = -2);
+             let LC = new go(DC, aC, KC);
+ ... (40 more added lines; see GitHub link above)
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10924-L10926` → after: `L10030-L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10030-L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10030-L10042) · [Before (L10924-L10926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10924-L10926)

```diff
- 
-       function WZ(WW) {
-         return 281 === WW.kind || 280 === WW.kind
+       replace(CC, DC, lC) {
+         let oC = this.left.length + this.break;
+         if (DC < oC) return this.balanced(this.left.replace(CC, DC, lC), this.right);
+         if (CC > this.left.length) return this.balanced(this.left, this.right.replace(CC - oC, DC - oC, lC));
+         let aC = [];
+         CC > 0 && this.decomposeLeft(CC, aC);
+         let PC = aC.length;
+         for (let AC of lC) aC.push(AC);
+         if (CC > 0 && No(aC, PC - 1), DC < this.length) {
+           let CC = aC.length;
+           this.decomposeRight(DC, aC), No(aC, CC)
+         }
+         return Wo.of(aC)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10928-L10930` → after: `L10044-L10047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10044-L10047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10044-L10047) · [Before (L10928-L10930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10928-L10930)

```diff
- 
-       function iZ(WW) {
-         return 349 === WW.kind || 342 === WW.kind
+       decomposeLeft(CC, DC) {
+         let lC = this.left.length;
+         if (CC <= lC) return this.left.decomposeLeft(CC, DC);
+         DC.push(this.left), this.break && (lC++, CC >= lC && DC.push(null)), CC > lC && this.right.decomposeLeft(CC - lC, DC)
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10932-L10934` → after: `L10049-L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10049-L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10049-L10053) · [Before (L10932-L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10932-L10934)

```diff
- 
-       function OZ(WW) {
-         return WW >= 167
+       decomposeRight(CC, DC) {
+         let lC = this.left.length,
+           oC = lC + this.break;
+         if (CC >= oC) return this.right.decomposeRight(CC - oC, DC);
+         CC < lC && this.left.decomposeRight(CC, DC), this.break && CC < oC && DC.push(null), DC.push(this.right)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10936-L10938` → after: `L10055-L10056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10055-L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10055-L10056) · [Before (L10936-L10938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10936-L10938)

```diff
- 
-       function mZ(WW) {
-         return WW >= 0 && WW <= 166
+       balanced(CC, DC) {
+         return CC.size > 2 * DC.size || DC.size > 2 * CC.size ? Wo.of(this.break ? [CC, null, DC] : [CC, DC]) : (this.left = mo(this.left, CC), this.right = mo(this.right, DC), this.setHeight(CC.height + DC.height), this.outdated = CC.outdated || DC.outdated, this.size = CC.size  … [truncated]
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10940-L10942` → after: `L10058-L10202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10058-L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10058-L10202) · [Before (L10940-L10942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10940-L10942)

```diff
- 
-       function EZ(WW) {
-         return mZ(WW.kind)
+       updateHeight(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           oC = arguments.length > 3 ? arguments[3] : void 0,
+           {
+             left: aC,
+             right: PC
+           } = this,
+           AC = DC + aC.length + this.break,
+           KC = null;
+         return oC && oC.from <= DC + aC.length && oC.more ? KC = aC = aC.updateHeight(CC, DC, lC, oC) : aC.updateHeight(CC, DC, lC), oC && oC.from <= AC + PC.length && oC.more ? KC = PC = PC.updateHeight(CC, AC, lC, oC) : PC.updateHeight(CC, AC, lC), KC ? this.balanced(aC, PC) :  … [truncated]
+       }
+       toString() {
+         return this.left + (this.break ? " " : "-") + this.right
+       }
+     }
+ ... (129 more added lines; see GitHub link above)
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10944-L10946` → after: `L10204-L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10204-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10204-L10259) · [Before (L10944-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10944-L10946)

```diff
- 
-       function NZ(WW) {
-         return di(WW, "pos") && di(WW, "end")
+       draw(CC, DC) {
+         return TC.replace({
+           widget: new aa(this.displaySize * (DC ? CC.scaleY : CC.scaleX), DC)
+         }).range(this.from, this.to)
+       }
+     }
+     class aa extends ZC {
+       constructor(CC, DC) {
+         super(), this.size = CC, this.vertical = DC
+       }
+       eq(CC) {
+         return CC.size == this.size && CC.vertical == this.vertical
+       }
+       toDOM() {
+         let CC = document.createElement("div");
+         return this.vertical ? CC.style.height = this.size + "px" : (CC.style.width = this.size + "px", CC.style.height = "2px", CC.style.display = "inline-block"), CC
+ ... (40 more added lines; see GitHub link above)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10948-L10950` → after: `L10261-L10263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10261-L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10261-L10263) · [Before (L10948-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10948-L10950)

```diff
- 
-       function PZ(WW) {
-         return 9 <= WW && WW <= 15
+       updateScaler() {
+         let CC = this.scaler;
+         return this.scaler = this.heightMap.height <= 7e6 ? va : new ca(this.heightOracle, this.heightMap, this.viewports), CC.eq(this.scaler) ? 0 : 2
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10952-L10954` → after: `L10265-L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10265-L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10265-L10268) · [Before (L10952-L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10952-L10954)

```diff
- 
-       function LZ(WW) {
-         return PZ(WW.kind)
+       updateViewportLines() {
+         this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (CC => {
+           this.viewportLines.push(ha(CC, this.scaler))
+         }))
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10956-L10964` → after: `L10270-L10339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10270-L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10270-L10339) · [Before (L10956-L10964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10956-L10964)

```diff
- 
-       function cZ(WW) {
-         switch (WW.kind) {
-           case 211:
-           case 210:
-           case 14:
-           case 219:
-           case 232:
-             return !0
+       update(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.state = CC.state;
+         let lC = this.stateDeco;
+         this.stateDeco = ba(this.state);
+         let aC = CC.changedRanges,
+           PC = vl.extendWithRanges(aC, function(CC, DC, lC) {
+             let aC = new Ca;
+             return oC.z.compare(CC, DC, lC, aC, 0), aC.changes
+           }(lC, this.stateDeco, CC ? CC.changes : oC.ChangeSet.empty(this.state.doc.length))),
+           AC = this.heightMap.height,
+           KC = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
+         to(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, CC.startState.doc, this.heightOracle.setDoc(this.state.doc), PC), (this.heightMap.height != AC || qo) && (CC.flags |= 2), KC ? (this.scrollAnchorPos = CC.changes.mapPos(KC.from, -1), this.scrollAnchorHeigh … [truncated]
+         let LC = PC.length ? this.mapViewport(this.viewport, CC.changes) : this.viewport;
+         (DC && (DC.range.head < LC.from || DC.range.head > LC.to) || !this.viewportIsAppropriate(LC)) && (LC = this.getViewport(0, DC));
+         let vC = LC.from != this.viewport.from || LC.to != this.viewport.to;
+ ... (54 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10966-L10974` → after: `L10341-L10342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10341-L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10341-L10342) · [Before (L10966-L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10966-L10974)

```diff
-         return !1
-       }
- 
-       function wZ(WW) {
-         return 15 <= WW && WW <= 18
-       }
- 
-       function tZ(WW) {
-         return wZ(WW.kind)
+         let EC = !this.viewportIsAppropriate(this.viewport, bC) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
+         return EC && (2 & vC && (vC |= this.updateScaler()), this.viewport = this.getViewport(bC, this.scrollTarget), vC |= this.updateForViewport()), (2 & vC || EC) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updat … [truncated]
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10976-L10979` → after: `L10344-L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10344-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10344-L10345) · [Before (L10976-L10979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10976-L10979)

```diff
- 
-       function ZZ(WW) {
-         const iW = WW.kind;
-         return 17 === iW || 18 === iW
+       get visibleTop() {
+         return this.scaler.fromDOM(this.pixelViewport.top)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10981-L10983` → after: `L10347-L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10347-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10347-L10348) · [Before (L10981-L10983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10981-L10983)

```diff
- 
-       function xZ(WW) {
-         return Ne(WW) || we(WW)
+       get visibleBottom() {
+         return this.scaler.fromDOM(this.pixelViewport.bottom)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10985-L10995` → after: `L10350-L10367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10350-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10350-L10367) · [Before (L10985-L10995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10985-L10995)

```diff
- 
-       function lZ(WW) {
-         switch (WW.kind) {
-           case 277:
-             return WW.isTypeOnly || 156 === WW.parent.parent.phaseModifier;
-           case 275:
-             return 156 === WW.parent.phaseModifier;
-           case 274:
-             return 156 === WW.phaseModifier;
-           case 272:
-             return WW.isTypeOnly
+       getViewport(CC, DC) {
+         let lC = .5 - Math.max(-.5, Math.min(.5, CC / 1e3 / 2)),
+           oC = this.heightMap,
+           aC = this.heightOracle,
+           {
+             visibleTop: PC,
+             visibleBottom: AC
+           } = this,
+           KC = new Aa(oC.lineAt(PC - 1e3 * lC, Vo.ByHeight, aC, 0, 0).from, oC.lineAt(AC + 1e3 * (1 - lC), Vo.ByHeight, aC, 0, 0).to);
+         if (DC) {
+           let {
+             head: CC
+           } = DC.range;
+           if (CC < KC.from || CC > KC.to) {
+             let lC, PC = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
+               AC = oC.lineAt(CC, Vo.ByPos, aC, 0, 0);
+ ... (2 more added lines; see GitHub link above)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10997` → after: `L10369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10369) · [Before (L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10997)

```diff
-         return !1
+         return KC
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10999-L11009` → after: `L10371-L10374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10371-L10374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10371-L10374) · [Before (L10999-L11009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10999-L11009)

```diff
- 
-       function AZ(WW) {
-         switch (WW.kind) {
-           case 282:
-             return WW.isTypeOnly || WW.parent.parent.isTypeOnly;
-           case 279:
-             return WW.isTypeOnly && !!WW.moduleSpecifier && !WW.exportClause;
-           case 281:
-             return WW.parent.isTypeOnly
-         }
-         return !1
+       mapViewport(CC, DC) {
+         let lC = DC.mapPos(CC.from, -1),
+           oC = DC.mapPos(CC.to, 1);
+         return new Aa(this.heightMap.lineAt(lC, Vo.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(oC, Vo.ByPos, this.heightOracle, 0, 0).to)
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11011-L11013` → after: `L10376-L10396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10376-L10396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10376-L10396) · [Before (L11011-L11013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11011-L11013)

```diff
- 
-       function bZ(WW) {
-         return lZ(WW) || AZ(WW)
+       viewportIsAppropriate(CC) {
+         let {
+           from: DC,
+           to: lC
+         } = CC, oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (!this.inView) return !0;
+         let {
+           top: aC
+         } = this.heightMap.lineAt(DC, Vo.ByPos, this.heightOracle, 0, 0), {
+           bottom: PC
+         } = this.heightMap.lineAt(lC, Vo.ByPos, this.heightOracle, 0, 0), {
+           visibleTop: AC,
+           visibleBottom: KC
+         } = this;
+         return (0 == DC || aC <= AC - Math.max(10, Math.min(-oC, 250))) && (lC == this.state.doc.length || PC >= KC + Math.max(10, Math.min(oC, 250))) && aC > AC - 2e3 && PC < KC + 2e3
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11015-L11017` → after: `L10398-L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10398-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10398-L10478) · [Before (L11015-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11015-L11017)

```diff
- 
-       function jZ(WW) {
-         return void 0 !== vw(WW, bZ)
+       ensureLineGaps(CC, DC) {
+         let lC = this.heightOracle.lineWrapping,
+           aC = lC ? 1e4 : 2e3,
+           PC = aC >> 1,
+           AC = aC << 1;
+         if (this.defaultTextDirection != vD.LTR && !lC) return [];
+         let KC = [],
+           LC = (aC, AC, vC, bC) => {
+             if (AC - aC < PC) return;
+             let cC = this.state.selection.main,
+               hC = [cC.from];
+             cC.empty || hC.push(cC.to);
+             for (let CC of hC)
+               if (CC > aC && CC < AC) return LC(aC, CC - 10, vC, bC), void LC(CC + 10, AC, vC, bC);
+             let kC = function(CC, DC) {
+               for (let lC of CC)
+ ... (65 more added lines; see GitHub link above)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11019-L11021` → after: `L10480-L10482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10480-L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10480-L10482) · [Before (L11019-L11021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11019-L11021)

```diff
- 
-       function UZ(WW) {
-         return 11 === WW.kind || wZ(WW.kind)
+       gapSize(CC, DC, lC, oC) {
+         let aC = La(oC, lC) - La(oC, DC);
+         return this.heightOracle.lineWrapping ? CC.height * aC : oC.total * this.heightOracle.charWidth * aC
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11023-L11025` → after: `L10484-L10485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10484-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10484-L10485) · [Before (L11023-L11025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11023-L11025)

```diff
- 
-       function kZ(WW) {
-         return Lu(WW) || yu(WW)
+       updateLineGaps(CC) {
+         oa.same(CC, this.lineGaps) || (this.lineGaps = CC, this.lineGapDeco = TC.set(CC.map((CC => CC.draw(this, this.heightOracle.lineWrapping)))))
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11027-L11030` → after: `L10487-L10508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10487-L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10487-L10508) · [Before (L11027-L11030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11027-L11030)

```diff
- 
-       function sZ(WW) {
-         var iW;
-         return yu(WW) && void 0 !== (null == (iW = WW.emitNode) ? void 0 : iW.autoGenerate)
+       computeVisibleRanges(CC) {
+         let DC = this.stateDeco;
+         this.lineGaps.length && (DC = DC.concat(this.lineGapDeco));
+         let lC = [];
+         oC.z.spans(DC, this.viewport.from, this.viewport.to, {
+           span(CC, DC) {
+             lC.push({
+               from: CC,
+               to: DC
+             })
+           },
+           point() {}
+         }, 20);
+         let aC = 0;
+         if (lC.length != this.xDC.length) aC = 12;
+         else
+ ... (6 more added lines; see GitHub link above)
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11032-L11035` → after: `L10510-L10511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10510-L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10510-L10511) · [Before (L11032-L11035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11032-L11035)

```diff
- 
-       function MZ(WW) {
-         var iW;
-         return Tu(WW) && void 0 !== (null == (iW = WW.emitNode) ? void 0 : iW.autoGenerate)
+       lineBlockAt(CC) {
+         return CC >= this.viewport.from && CC <= this.viewport.to && this.viewportLines.find((DC => DC.from <= CC && DC.to >= CC)) || ha(this.heightMap.lineAt(CC, Vo.ByPos, this.heightOracle, 0, 0), this.scaler)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11037-L11040` → after: `L10513-L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10513-L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10513-L10514) · [Before (L11037-L11040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11037-L11040)

```diff
- 
-       function KZ(WW) {
-         const iW = WW.emitNode.autoGenerate.flags;
-         return !!(32 & iW) && !!(16 & iW) && !!(8 & iW)
+       lineBlockAtHeight(CC) {
+         return CC >= this.viewportLines[0].top && CC <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((DC => DC.top <= CC && DC.bottom >= CC)) || ha(this.heightMap.lineAt(this.scaler.fromDOM(CC), Vo.ByHeight, this.heightOracle, 0, 0), this.sc … [truncated]
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11042-L11044` → after: `L10516-L10517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10516-L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10516-L10517) · [Before (L11042-L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11042-L11044)

```diff
- 
-       function SZ(WW) {
-         return (Gu(WW) || qZ(WW)) && Tu(WW.name)
+       getScrollOffset() {
+         return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11046-L11048` → after: `L10519-L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10519-L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10519-L10521) · [Before (L11046-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11046-L11048)

```diff
- 
-       function YZ(WW) {
-         return vo(WW) && Tu(WW.name)
+       scrollAnchorAt(CC) {
+         let DC = this.lineBlockAtHeight(CC + 8);
+         return DC.from >= this.viewport.from || this.viewportLines[0].top - CC > 200 ? DC : this.viewportLines[0]
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11050-L11070` → after: `L10523-L10524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10523-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10523-L10524) · [Before (L11050-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11050-L11070)

```diff
- 
-       function yZ(WW) {
-         switch (WW) {
-           case 128:
-           case 129:
-           case 134:
-           case 87:
-           case 138:
-           case 90:
-           case 95:
-           case 103:
-           case 125:
-           case 123:
-           case 124:
-           case 148:
-           case 126:
- ... (5 more removed lines; see GitHub link above)
+       elementAtHeight(CC) {
+         return ha(this.heightMap.blockAt(this.scaler.fromDOM(CC), this.heightOracle, 0, 0), this.scaler)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11072-L11074` → after: `L10526-L10527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10526-L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10526-L10527) · [Before (L11072-L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11072-L11074)

```diff
- 
-       function TZ(WW) {
-         return !!(31 & RK(WW))
+       get docHeight() {
+         return this.scaler.toDOM(this.heightMap.height)
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11076-L11078` → after: `L10529-L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10529-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10529-L10530) · [Before (L11076-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11076-L11078)

```diff
- 
-       function JZ(WW) {
-         return TZ(WW) || 126 === WW || 164 === WW || 129 === WW
+       get contentHeight() {
+         return this.docHeight + this.paddingTop + this.paddingBottom
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11080-L11082` → after: `L10532-L10535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10532-L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10532-L10535) · [Before (L11080-L11082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11080-L11082)

```diff
- 
-       function hZ(WW) {
-         return yZ(WW.kind)
+     }
+     class Aa {
+       constructor(CC, DC) {
+         this.from = CC, this.to = DC
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11085-L11088` → after: `L10539-L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10539-L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10539-L10646) · [Before (L11085-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11085-L11088)

```diff
-       function HZ(WW) {
-         const iW = WW.kind;
-         return 167 === iW || 80 === iW
-       }
+     function Ka(CC, DC) {
+       let {
+         total: lC,
+         Ey: oC
+       } = CC;
+       if (DC <= 0) return oC[0].from;
+       if (DC >= 1) return oC[oC.length - 1].to;
+       let aC = Math.floor(lC * DC);
+       for (let PC = 0;; PC++) {
+         let {
+           from: CC,
+           to: DC
+         } = oC[PC], lC = DC - CC;
+         if (aC <= lC) return CC + aC;
+         aC -= lC
+       }
+ ... (92 more added lines; see GitHub link above)
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11090-L11101` → after: `L10648-L10994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10648-L10994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10648-L10994) · [Before (L11090-L11101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11090-L11101)

```diff
-       function nZ(WW) {
-         const iW = WW.kind;
-         return 80 === iW || 81 === iW || 11 === iW || 9 === iW || 168 === iW
-       }
- 
-       function uZ(WW) {
-         const iW = WW.kind;
-         return 80 === iW || 207 === iW || 208 === iW
-       }
- 
-       function oZ(WW) {
-         return !!WW && DZ(WW.kind)
+     function Ra(CC, DC, lC) {
+       return new aC.c(DC, {
+         finish: DC => /&/.test(DC) ? DC.replace(/&\w*/, (DC => {
+           if ("&" == DC) return CC;
+           if (!lC || !lC[DC]) throw new RangeError(`Unsupported selector: ${DC}`);
+           return lC[DC]
+         })) : CC + " " + DC
+       })
+     }
+     const Ea = Ra("." + ra, {
+         "&": {
+           position: "relative !important",
+           boxSizing: "border-box",
+           "&.cm-focused": {
+             outline: "1px dotted #212121"
+           },
+ ... (331 more added lines; see GitHub link above)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11103-L11105` → after: `L10996-L10997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10996-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10996-L10997) · [Before (L11103-L11105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11103-L11105)

```diff
- 
-       function dZ(WW) {
-         return !!WW && (DZ(WW.kind) || ru(WW))
+       onScrollChanged(CC) {
+         this.view.inputState.runHandlers("scroll", CC), this.intersecting && this.view.measure()
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11107-L11109` → after: `L10999-L11000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R10999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L10999-L11000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L10999-L11000) · [Before (L11107-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11107-L11109)

```diff
- 
-       function eZ(WW) {
-         return WW && gZ(WW.kind)
+       onScroll(CC) {
+         this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(CC)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11111-L11113` → after: `L11002-L11005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11002-L11005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11002-L11005) · [Before (L11111-L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11111-L11113)

```diff
- 
-       function vZ(WW) {
-         return 112 === WW.kind || 97 === WW.kind
+       aE() {
+         this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
+           this.resizeTimeout = -1, this.view.requestMeasure()
+         }), 50))
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11115-L11128` → after: `L11007-L11010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11007-L11010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11007-L11010) · [Before (L11115-L11128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11115-L11128)

```diff
- 
-       function gZ(WW) {
-         switch (WW) {
-           case 263:
-           case 175:
-           case 177:
-           case 178:
-           case 179:
-           case 219:
-           case 220:
-             return !0;
-           default:
-             return !1
-         }
+       onPrint(CC) {
+         ("change" != CC.type && CC.type || CC.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
+           this.view.viewState.printing = !1, this.view.requestMeasure()
+         }), 500))
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11130-L11143` → after: `L11012-L11016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11012-L11016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11012-L11016) · [Before (L11130-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11130-L11143)

```diff
- 
-       function DZ(WW) {
-         switch (WW) {
-           case 174:
-           case 180:
-           case 324:
-           case 181:
-           case 182:
-           case 185:
-           case 318:
-           case 186:
-             return !0;
-           default:
-             return gZ(WW)
+       updateGaps(CC) {
+         if (this.gapIntersection && (CC.length != this.gaps.length || this.gaps.some(((DC, lC) => DC != CC[lC])))) {
+           this.gapIntersection.disconnect();
+           for (let DC of CC) this.gapIntersection.observe(DC);
+           this.gaps = CC
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11146-L11157` → after: `L11019-L11027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11019-L11027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11019-L11027) · [Before (L11146-L11157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11146-L11157)

```diff
- 
-       function VZ(WW) {
-         return ge(WW) || Bd(WW) || bd(WW) && oZ(WW.parent)
-       }
- 
-       function pZ(WW) {
-         const iW = WW.kind;
-         return 177 === iW || 173 === iW || 175 === iW || 178 === iW || 179 === iW || 182 === iW || 176 === iW || 241 === iW
-       }
- 
-       function fZ(WW) {
-         return WW && (264 === WW.kind || 232 === WW.kind)
+       onSelectionChange(CC) {
+         let DC = this.selectionChanged;
+         if (!this.readSelectionRange() || this.delayedAndroidKey) return;
+         let {
+           view: lC
+         } = this, oC = this.selectionRange;
+         if (lC.state.facet(fD) ? lC.root.activeElement != this.dom : !OC(this.dom, oC)) return;
+         let aC = oC.anchorNode && lC.docView.tile.nearest(oC.anchorNode);
+         aC && aC.isWidget() && aC.widget.ignoreEvent(CC) ? DC || (this.selectionChanged = !1) : (wC.ie && wC.ie_version <= 11 || wC.android && wC.chrome) && !lC.state.selection.main.empty && oC.focusNode && HC(oC.focusNode, oC.focusOffset, oC.anchorNode, oC.anchorOffset) ? this.f … [truncated]
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11160-L11161` → after: `L11041-L11061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11041-L11061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11041-L11061) · [Before (L11160-L11161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11160-L11161)

```diff
-       function CZ(WW) {
-         return WW && (178 === WW.kind || 179 === WW.kind)
+           function oC(CC) {
+             CC.preventDefault(), CC.stopImmediatePropagation(), lC = CC.getTargetRanges()[0]
+           }
+           return CC.contentDOM.addEventListener("beforeinput", oC, !0), CC.dom.ownerDocument.execCommand("indent"), CC.contentDOM.removeEventListener("beforeinput", oC, !0), lC ? ja(CC, lC) : null
+         }(this.view, DC) || DC;
+         if (!lC || this.selectionRange.eq(lC)) return !1;
+         let oC = OC(this.dom, lC);
+         return oC && !this.selectionChanged && CC.inputState.lastFocusTime > Date.now() - 200 && CC.inputState.lastTouchTime < Date.now() - 300 && function(CC, DC) {
+           let lC = DC.focusNode,
+             oC = DC.focusOffset;
+           if (!lC || DC.anchorNode != lC || DC.anchorOffset != oC) return !1;
+           for (oC = Math.min(oC, GC(lC));;)
+             if (oC) {
+               if (1 != lC.nodeType) return !1;
+               let CC = lC.childNodes[oC - 1];
+               "false" == CC.contentEditable ? oC-- : (lC = CC, oC = GC(lC))
+ ... (5 more added lines; see GitHub link above)
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11163-L11165` → after: `L11063-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11063-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11063-L11064) · [Before (L11163-L11165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11163-L11165)

```diff
- 
-       function XZ(WW) {
-         return Gu(WW) && uK(WW)
+       setSelectionRange(CC, DC) {
+         this.selectionRange.set(CC.node, CC.offset, DC.node, DC.offset), this.selectionChanged = !1
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11167-L11169` → after: `L11066-L11067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11066-L11067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11066-L11067) · [Before (L11167-L11169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11167-L11169)

```diff
- 
-       function BZ(WW) {
-         return bU(WW) && kh(WW) ? (!RU(WW) || !tS(WW.expression)) && !IU(WW, !0) : WW.parent && fZ(WW.parent) && Gu(WW) && !uK(WW)
+       clearSelectionRange() {
+         this.selectionRange.set(null, 0, null, 0)
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11171-L11179` → after: `L11069-L11080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11069-L11080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11069-L11080) · [Before (L11171-L11179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11171-L11179)

```diff
- 
-       function qZ(WW) {
-         switch (WW.kind) {
-           case 175:
-           case 178:
-           case 179:
-             return !0;
-           default:
-             return !1
+       listenForScroll() {
+         this.parentCheck = -1;
+         let CC = 0,
+           DC = null;
+         for (let lC = this.dom; lC;)
+           if (1 == lC.nodeType) !DC && CC < this.scrollTargets.length && this.scrollTargets[CC] == lC ? CC++ : DC || (DC = this.scrollTargets.slice(0, CC)), DC && DC.push(lC), lC = lC.assignedSlot || lC.parentNode;
+           else {
+             if (11 != lC.nodeType) break;
+             lC = lC.host
+           } if (CC < this.scrollTargets.length && !DC && (DC = this.scrollTargets.slice(0, CC)), DC) {
+           for (let CC of this.scrollTargets) CC.removeEventListener("scroll", this.onScroll);
+           for (let CC of this.scrollTargets = DC) CC.addEventListener("scroll", this.onScroll)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11182-L11209` → after: `L11083-L11088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11083-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11083-L11088) · [Before (L11182-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11182-L11209)

```diff
- 
-       function RZ(WW) {
-         return hZ(WW) || qu(WW)
-       }
- 
-       function GZ(WW) {
-         const iW = WW.kind;
-         return 181 === iW || 180 === iW || 172 === iW || 174 === iW || 182 === iW || 178 === iW || 179 === iW || 355 === iW
-       }
- 
-       function IZ(WW) {
-         return GZ(WW) || pZ(WW)
-       }
- 
-       function aZ(WW) {
-         const iW = WW.kind;
- ... (12 more removed lines; see GitHub link above)
+       ignore(CC) {
+         if (!this.active) return CC();
+         try {
+           return this.stop(), CC()
+         } finally {
+           this.start(), this.clear()
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11213-L11219` → after: `L11091-L11092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11091-L11092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11091-L11092) · [Before (L11213-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11213-L11219)

```diff
- 
-       function FZ(WW) {
-         if (WW) {
-           const iW = WW.kind;
-           return 208 === iW || 207 === iW
-         }
-         return !1
+       start() {
+         this.active || (this.observer.observe(this.dom, xa), na && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11221-L11224` → after: `L11094-L11095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11094-L11095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11094-L11095) · [Before (L11221-L11224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11221-L11224)

```diff
- 
-       function QZ(WW) {
-         const iW = WW.kind;
-         return 210 === iW || 211 === iW
+       stop() {
+         this.active && (this.active = !1, this.observer.disconnect(), na && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11226-L11229` → after: `L11097-L11098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11097-L11098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11097-L11098) · [Before (L11226-L11229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11226-L11229)

```diff
- 
-       function Wx(WW) {
-         const iW = WW.kind;
-         return 209 === iW || 233 === iW
+       clear() {
+         this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11231-L11237` → after: `L11100-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11100-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11100-L11109) · [Before (L11231-L11237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11231-L11237)

```diff
- 
-       function ix(WW) {
-         switch (WW.kind) {
-           case 261:
-           case 170:
-           case 209:
-             return !0
+       delayAndroidKey(CC, DC) {
+         var lC;
+         if (!this.delayedAndroidKey) {
+           let CC = () => {
+             let CC = this.delayedAndroidKey;
+             if (CC) {
+               this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = CC.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && CC.force && aD(this.dom, CC.key, CC.keyCode)
+             }
+           };
+           this.flushingAndroidKey = this.view.win.requestAnimationFrame(CC)
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11239` → after: `L11111-L11115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11111-L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11111-L11115) · [Before (L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11239)

```diff
-         return !1
+         this.delayedAndroidKey && "Enter" != CC || (this.delayedAndroidKey = {
+           key: CC,
+           keyCode: DC,
+           force: this.lastChange < Date.now() - 50 || !!(null === (lC = this.delayedAndroidKey) || void 0 === lC ? void 0 : lC.force)
+         })
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11241-L11243` → after: `L11117-L11118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11117-L11118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11117-L11118) · [Before (L11241-L11243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11241-L11243)

```diff
- 
-       function Ox(WW) {
-         return vd(WW) || Bu(WW) || Nx(WW) || Lx(WW)
+       clearDelayedAndroidKey() {
+         this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11245-L11247` → after: `L11120-L11123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11120-L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11120-L11123) · [Before (L11245-L11247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11245-L11247)

```diff
- 
-       function mx(WW) {
-         return Ex(WW) || Px(WW)
+       flushSoon() {
+         this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
+           this.delayedFlush = -1, this.flush()
+         })))
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11249-L11256` → after: `L11125-L11126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11125-L11126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11125-L11126) · [Before (L11249-L11256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11249-L11256)

```diff
- 
-       function Ex(WW) {
-         switch (WW.kind) {
-           case 207:
-           case 211:
-             return !0
-         }
-         return !1
+       forceFlush() {
+         this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11258-L11267` → after: `L11128-L11130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11128-L11130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11128-L11130) · [Before (L11258-L11267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11258-L11267)

```diff
- 
-       function Nx(WW) {
-         switch (WW.kind) {
-           case 209:
-           case 304:
-           case 305:
-           case 306:
-             return !0
-         }
-         return !1
+       pendingRecords() {
+         for (let CC of this.observer.takeRecords()) this.queue.push(CC);
+         return this.queue
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11269-L11274` → after: `L11132-L11143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11132-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11132-L11143) · [Before (L11269-L11274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11269-L11274)

```diff
- 
-       function Px(WW) {
-         switch (WW.kind) {
-           case 208:
-           case 210:
-             return !0
+       processRecords() {
+         let CC = this.pendingRecords();
+         CC.length && (this.queue = []);
+         let DC = -1,
+           lC = -1,
+           oC = !1;
+         for (let aC of CC) {
+           let CC = this.readMutation(aC);
+           CC && (CC.typeOver && (oC = !0), -1 == DC ? ({
+             from: DC,
+             to: lC
+           } = CC) : (DC = Math.min(CC.from, DC), lC = Math.max(CC.to, lC)))
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11276-L11289` → after: `L11145-L11148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11145-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11145-L11148) · [Before (L11276-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11276-L11289)

```diff
-         return !1
-       }
- 
-       function Lx(WW) {
-         switch (WW.kind) {
-           case 209:
-           case 233:
-           case 231:
-           case 210:
-           case 211:
-           case 80:
-           case 212:
-           case 213:
-             return !0
+         return {
+           from: DC,
+           to: lC,
+           typeOver: oC
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11293-L11296` → after: `L11151-L11162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11151-L11162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11151-L11162) · [Before (L11293-L11296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11293-L11296)

```diff
- 
-       function cx(WW) {
-         const iW = WW.kind;
-         return 212 === iW || 167 === iW || 206 === iW
+       readChange() {
+         let {
+           from: CC,
+           to: DC,
+           typeOver: lC
+         } = this.processRecords(), oC = this.selectionChanged && OC(this.dom, this.selectionRange);
+         if (CC < 0 && !oC) return null;
+         CC > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
+         let aC = new oo(this.view, CC, DC, lC);
+         return this.view.docView.domChanged = {
+           newSel: aC.newSel ? aC.newSel.main : null
+         }, aC
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11298-L11301` → after: `L11164-L11190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11164-L11190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11164-L11190) · [Before (L11298-L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11298-L11301)

```diff
- 
-       function wx(WW) {
-         const iW = WW.kind;
-         return 212 === iW || 167 === iW
+       flush() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
+         CC && this.readSelectionRange();
+         let DC = this.readChange();
+         if (!DC) return this.view.requestMeasure(), !1;
+         let lC = this.view.state,
+           oC = Po(this.view, DC);
+         return this.view.state == lC && (DC.domChanged || DC.newSel && !Lo(this.view.state.selection, DC.newSel.main)) && this.view.update([]), oC
+       }
+       readMutation(CC) {
+         let DC = this.view.docView.tile.nearest(CC.target);
+         if (!DC || DC.isWidget()) return null;
+         if (DC.markDirty("attributes" == CC.type), "childList" == CC.type) {
+           let lC = ua(DC, CC.previousSibling || CC.target.previousSibling, -1),
+             oC = ua(DC, CC.nextSibling || CC.target.nextSibling, 1);
+ ... (11 more added lines; see GitHub link above)
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11303-L11305` → after: `L11192-L11193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11192-L11193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11192-L11193) · [Before (L11303-L11305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11303-L11305)

```diff
- 
-       function tx(WW) {
-         return Zx(WW) || GJ(WW)
+       setWindow(CC) {
+         CC != this.win && (this.removeWindowListeners(this.win), this.win = CC, this.addWindowListeners(this.win))
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11307-L11322` → after: `L11195-L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11195-L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11195-L11196) · [Before (L11307-L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11307-L11322)

```diff
- 
-       function Zx(WW) {
-         switch (WW.kind) {
-           case 214:
-           case 215:
-           case 216:
-           case 171:
-           case 287:
-           case 286:
-           case 290:
-             return !0;
-           case 227:
-             return 104 === WW.operatorToken.kind;
-           default:
-             return !1
-         }
+       addWindowListeners(CC) {
+         CC.addEventListener("resize", this.aE), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : CC.addEventListener("beforeprint", this.onPrint), CC.addEventListener("scrol … [truncated]
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11324-L11326` → after: `L11198-L11199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11198-L11199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11198-L11199) · [Before (L11324-L11326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11324-L11326)

```diff
- 
-       function xx(WW) {
-         return 214 === WW.kind || 215 === WW.kind
+       removeWindowListeners(CC) {
+         CC.removeEventListener("scroll", this.onScroll), CC.removeEventListener("resize", this.aE), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : CC.removeEventL … [truncated]
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11328-L11331` → after: `L11201-L11202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11201-L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11201-L11202) · [Before (L11328-L11331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11328-L11331)

```diff
- 
-       function lx(WW) {
-         const iW = WW.kind;
-         return 229 === iW || 15 === iW
+       update(CC) {
+         this.editContext && (this.editContext.update(CC), CC.startState.facet(fD) != CC.state.facet(fD) && (CC.view.contentDOM.editContext = CC.state.facet(fD) ? this.editContext.editContext : null))
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11333-L11335` → after: `L11204-L11208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11204-L11208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11204-L11208) · [Before (L11333-L11335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11333-L11335)

```diff
- 
-       function Ax(WW) {
-         return bx(zt(WW).kind)
+       destroy() {
+         var CC, DC, lC;
+         this.stop(), null === (CC = this.intersection) || void 0 === CC || CC.disconnect(), null === (DC = this.gapIntersection) || void 0 === DC || DC.disconnect(), null === (lC = this.resizeScroll) || void 0 === lC || lC.disconnect();
+         for (let oC of this.scrollTargets) oC.removeEventListener("scroll", this.onScroll);
+         this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null,  … [truncated]
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11338-L11373` → after: `L11212-L11325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11212-L11325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11212-L11325) · [Before (L11338-L11373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11338-L11373)

```diff
-       function bx(WW) {
-         switch (WW) {
-           case 212:
-           case 213:
-           case 215:
-           case 214:
-           case 285:
-           case 286:
-           case 289:
-           case 216:
-           case 210:
-           case 218:
-           case 211:
-           case 232:
-           case 219:
-           case 80:
- ... (20 more removed lines; see GitHub link above)
+     function ua(CC, DC, lC) {
+       for (; DC;) {
+         let oC = hl.get(DC);
+         if (oC && oC.parent == CC) return oC;
+         let aC = DC.parentNode;
+         DC = aC != CC.dom ? aC : lC > 0 ? DC.nextSibling : DC.previousSibling
+       }
+       return null
+     }
+ 
+     function ja(CC, DC) {
+       let lC = DC.startContainer,
+         oC = DC.startOffset,
+         aC = DC.endContainer,
+         PC = DC.endOffset,
+         AC = CC.docView.domAtPos(CC.state.selection.main.anchor, 1);
+ ... (98 more added lines; see GitHub link above)
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11376-L11378` → after: `L11328-L11345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11328-L11345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11328-L11345) · [Before (L11376-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11376-L11378)

```diff
- 
-       function jx(WW) {
-         return Ux(zt(WW).kind)
+       applyEdits(CC) {
+         let DC = 0,
+           lC = !1,
+           oC = this.pendingContextChange;
+         return CC.changes.iterChanges(((aC, PC, AC, KC, LC) => {
+           if (lC) return;
+           let vC = LC.length - (PC - aC);
+           if (oC && PC >= oC.to) {
+             if (oC.from == aC && oC.to == PC && oC.insert.eq(LC)) return oC = this.pendingContextChange = null, DC += vC, void(this.to += vC);
+             oC = null, this.revertPending(CC.state)
+           }
+           if (aC += DC, (PC += DC) <= this.from) this.from += vC, this.to += vC;
+           else if (aC < this.to) {
+             if (aC < this.from || PC > this.to || this.to - this.from + LC.length > 3e4) return void(lC = !0);
+             this.editContext.updateText(this.toContextPos(aC), this.toContextPos(PC), LC.toString()), this.to += vC
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11380-L11393` → after: `L11347-L11350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11347-L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11347-L11350) · [Before (L11380-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11380-L11393)

```diff
- 
-       function Ux(WW) {
-         switch (WW) {
-           case 225:
-           case 226:
-           case 221:
-           case 222:
-           case 223:
-           case 224:
-           case 217:
-             return !0;
-           default:
-             return bx(WW)
-         }
+       update(CC) {
+         let DC = this.pendingContextChange,
+           lC = CC.startState.selection.main;
+         this.composing && (this.composing.drifted || !CC.changes.touchesRange(lC.from, lC.to) && CC.transactions.some((CC => !CC.isUserEvent("input.type") && CC.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = CC.changes.mapP … [truncated]
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11395-L11404` → after: `L11352-L11356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11352-L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11352-L11356) · [Before (L11395-L11404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11395-L11404)

```diff
- 
-       function kx(WW) {
-         switch (WW.kind) {
-           case 226:
-             return !0;
-           case 225:
-             return 46 === WW.operator || 47 === WW.operator;
-           default:
-             return !1
-         }
+       resetRange(CC) {
+         let {
+           head: DC
+         } = CC.selection.main;
+         this.from = Math.max(0, DC - 1e4), this.to = Math.min(CC.doc.length, DC + 1e4)
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11406-L11416` → after: `L11358-L11359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11358-L11359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11358-L11359) · [Before (L11406-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11406-L11416)

```diff
- 
-       function sx(WW) {
-         switch (WW.kind) {
-           case 106:
-           case 112:
-           case 97:
-           case 225:
-             return !0;
-           default:
-             return LZ(WW)
-         }
+       reset(CC) {
+         this.resetRange(CC), this.editContext.updateText(0, this.editContext.text.length, CC.doc.sliceString(this.from, this.to)), this.setSelection(CC)
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11418-L11436` → after: `L11361-L11363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11361-L11363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11361-L11363) · [Before (L11418-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11418-L11436)

```diff
- 
-       function Mx(WW) {
-         return function(WW) {
-           switch (WW) {
-             case 228:
-             case 230:
-             case 220:
-             case 227:
-             case 231:
-             case 235:
-             case 233:
-             case 357:
-             case 356:
-             case 239:
-               return !0;
-             default:
- ... (3 more removed lines; see GitHub link above)
+       revertPending(CC) {
+         let DC = this.pendingContextChange;
+         this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(DC.from), this.toContextPos(DC.from + DC.insert.length), CC.doc.sliceString(DC.from, DC.to))
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11438-L11441` → after: `L11365-L11369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11365-L11369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11365-L11369) · [Before (L11438-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11438-L11441)

```diff
- 
-       function Kx(WW) {
-         const iW = WW.kind;
-         return 217 === iW || 235 === iW
+       setSelection(CC) {
+         let {
+           main: DC
+         } = CC.selection, lC = this.toContextPos(Math.max(this.from, Math.min(this.to, DC.anchor))), oC = this.toContextPos(DC.head);
+         this.editContext.selectionStart == lC && this.editContext.selectionEnd == oC || this.editContext.updateSelection(lC, oC)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11443-L11455` → after: `L11371-L11375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11371-L11375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11371-L11375) · [Before (L11443-L11455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11443-L11455)

```diff
- 
-       function Sx(WW, iW) {
-         switch (WW.kind) {
-           case 249:
-           case 250:
-           case 251:
-           case 247:
-           case 248:
-             return !0;
-           case 257:
-             return iW && Sx(WW.statement, iW)
-         }
-         return !1
+       rangeIsValid(CC) {
+         let {
+           head: DC
+         } = CC.selection.main;
+         return !(this.from > 0 && DC - this.from < 500 || this.to < CC.doc.length && this.to - DC < 500 || this.to - this.from > 3e4)
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11457-L11459` → after: `L11377-L11381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11377-L11381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11377-L11381) · [Before (L11457-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11457-L11459)

```diff
- 
-       function Yx(WW) {
-         return Pe(WW) || Le(WW)
+       toEditorPos(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
+         CC = Math.min(CC, DC);
+         let lC = this.composing;
+         return lC && lC.drifted ? lC.editorBase + (CC - lC.contextBase) : CC + this.from
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11461-L11463` → after: `L11383-L11385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11383-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11383-L11385) · [Before (L11461-L11463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11461-L11463)

```diff
- 
-       function yx(WW) {
-         return IW(WW, Yx)
+       toContextPos(CC) {
+         let DC = this.composing;
+         return DC && DC.drifted ? DC.contextBase + (CC - DC.editorBase) : CC - this.from
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11465-L11467` → after: `L11387-L11388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11387-L11388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11387-L11388) · [Before (L11465-L11467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11465-L11467)

```diff
- 
-       function Tx(WW) {
-         return !tb(WW) && !Pe(WW) && !yK(WW, 32) && !BA(WW)
+       destroy() {
+         for (let CC in this.handlers) this.editContext.removeEventListener(CC, this.handlers[CC])
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11469-L11471` → after: `L11390-L11393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11390-L11393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11390-L11393) · [Before (L11469-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11469-L11471)

```diff
- 
-       function Jx(WW) {
-         return tb(WW) || Pe(WW) || yK(WW, 32)
+     }
+     class Ba {
+       get state() {
+         return this.viewState.state
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11473-L11475` → after: `L11395-L11396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11395-L11396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11395-L11396) · [Before (L11473-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11473-L11475)

```diff
- 
-       function hx(WW) {
-         return 250 === WW.kind || 251 === WW.kind
+       get viewport() {
+         return this.viewState.viewport
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11477-L11479` → after: `L11398-L11399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11398-L11399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11398-L11399) · [Before (L11477-L11479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11477-L11479)

```diff
- 
-       function Hx(WW) {
-         return bd(WW) || Mx(WW)
+       get xDC() {
+         return this.viewState.xDC
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11481-L11483` → after: `L11401-L11402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11401-L11402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11401-L11402) · [Before (L11481-L11483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11481-L11483)

```diff
- 
-       function nx(WW) {
-         return bd(WW)
+       get inView() {
+         return this.viewState.inView
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11485-L11487` → after: `L11404-L11405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11404-L11405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11404-L11405) · [Before (L11485-L11487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11485-L11487)

```diff
- 
-       function ux(WW) {
-         return gd(WW) || Mx(WW)
+       get composing() {
+         return !!this.inputState && this.inputState.composing > 0
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11489-L11492` → after: `L11407-L11408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11407-L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11407-L11408) · [Before (L11489-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11489-L11492)

```diff
- 
-       function ox(WW) {
-         const iW = WW.kind;
-         return 269 === iW || 268 === iW || 80 === iW
+       get compositionStarted() {
+         return !!this.inputState && this.inputState.composing >= 0
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11494-L11497` → after: `L11410-L11411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11410-L11411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11410-L11411) · [Before (L11494-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11494-L11497)

```diff
- 
-       function dx(WW) {
-         const iW = WW.kind;
-         return 269 === iW || 268 === iW
+       get root() {
+         return this._root
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11499-L11502` → after: `L11413-L11414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11413-L11414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11413-L11414) · [Before (L11499-L11502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11499-L11502)

```diff
- 
-       function ex(WW) {
-         const iW = WW.kind;
-         return 80 === iW || 268 === iW
+       get win() {
+         return this.dom.ownerDocument.defaultView || window
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11504-L11507` → after: `L11416-L11433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11416-L11433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11416-L11433) · [Before (L11504-L11507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11504-L11507)

```diff
- 
-       function vx(WW) {
-         const iW = WW.kind;
-         return 276 === iW || 275 === iW
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         var DC;
+         this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollD … [truncated]
+         let {
+           dispatch: lC
+         } = CC;
+         this.dispatchTransactions = CC.dispatchTransactions || lC && (CC => CC.forEach((CC => lC(CC, this)))) || (CC => this.update(CC)), this.dispatch = this.dispatch.bind(this), this._root = CC.root || function(CC) {
+           for (; CC;) {
+             if (CC && (9 == CC.nodeType || 11 == CC.nodeType && CC.host)) return CC;
+             CC = CC.assignedSlot || CC.parentNode
+           }
+           return null
+         }(CC.parent) || document, this.viewState = new Pa(this, CC.state || oC.k.create(CC)), CC.scrollTo && CC.scrollTo.is(HD) && (this.viewState.scrollTarget = CC.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(gD).map((CC => new YD(CC)));
+         for (let oC of this.plugins) oC.update(this);
+         this.observer = new wa(this), this.inputState = new vo(this), this.inputState.ensureHandlers(this.plugins), this.docView = new el(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (DC = document.fonts) || void 0 === DC ? … [truncated]
+ ... (2 more added lines; see GitHub link above)
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11509-L11511` → after: `L11435-L11438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11435-L11438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11435-L11438) · [Before (L11509-L11511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11509-L11511)

```diff
- 
-       function gx(WW) {
-         return 268 === WW.kind || 267 === WW.kind
+       dispatch() {
+         for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
+         let aC = 1 == DC.length && DC[0] instanceof oC.M ? DC : 1 == DC.length && Array.isArray(DC[0]) ? DC[0] : [this.state.update(...DC)];
+         this.dispatchTransactions(aC, this)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11513-L11582` → after: `L11440-L11475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11440-L11475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11440-L11475) · [Before (L11513-L11582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11513-L11582)

```diff
- 
-       function Dx(WW) {
-         switch (WW.kind) {
-           case 220:
-           case 227:
-           case 209:
-           case 214:
-           case 180:
-           case 264:
-           case 232:
-           case 176:
-           case 177:
-           case 186:
-           case 181:
-           case 213:
-           case 267:
- ... (54 more removed lines; see GitHub link above)
+       update(CC) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
+         let DC, lC = !1,
+           aC = !1,
+           PC = this.state;
+         for (let oC of CC) {
+           if (oC.startState != PC) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
+           PC = oC.state
+         }
+         if (this.destroyed) return void(this.viewState.state = PC);
+         let AC = this.hasFocus,
+           KC = 0,
+           LC = null;
+         CC.some((CC => CC.annotation(Uo))) ? (this.inputState.notifiedFocused = AC, KC = 1) : AC != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = AC, LC = To(PC, AC), LC || (KC = 1));
+         let vC = this.observer.delayedAndroidKey,
+           bC = null;
+ ... (20 more added lines; see GitHub link above)
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11585-L11620` → after: `L11486-L11497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11486-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11486-L11497) · [Before (L11585-L11620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11585-L11620)

```diff
- 
-       function Vx(WW) {
-         switch (WW.kind) {
-           case 220:
-           case 242:
-           case 180:
-           case 270:
-           case 300:
-           case 176:
-           case 195:
-           case 177:
-           case 186:
-           case 181:
-           case 249:
-           case 250:
-           case 251:
- ... (20 more removed lines; see GitHub link above)
+       setState(CC) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
+         if (this.destroyed) return void(this.viewState.state = CC);
+         this.updateState = 2;
+         let DC = this.hasFocus;
+         try {
+           for (let CC of this.plugins) CC.destroy(this);
+           this.viewState = new Pa(this, CC), this.plugins = CC.facet(gD).map((CC => new YD(CC))), this.pluginMap.clear();
+           for (let CC of this.plugins) CC.update(this);
+           this.docView.destroy(), this.docView = new el(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
+         } finally {
+           this.updateState = 0
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11623-L11625` → after: `L11501-L11529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11501-L11529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11501-L11529) · [Before (L11623-L11625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11623-L11625)

```diff
- 
-       function px(WW) {
-         return 263 === WW || 283 === WW || 264 === WW || 265 === WW || 266 === WW || 267 === WW || 268 === WW || 273 === WW || 272 === WW || 279 === WW || 278 === WW || 271 === WW
+       updatePlugins(CC) {
+         let DC = CC.startState.facet(gD),
+           lC = CC.state.facet(gD);
+         if (DC != lC) {
+           let oC = [];
+           for (let aC of lC) {
+             let lC = DC.indexOf(aC);
+             if (lC < 0) oC.push(new YD(aC));
+             else {
+               let DC = this.plugins[lC];
+               DC.mustUpdate = CC, oC.push(DC)
+             }
+           }
+           for (let DC of this.plugins) DC.mustUpdate != CC && DC.destroy(this);
+           this.plugins = oC, this.pluginMap.clear()
+         } else
+ ... (13 more added lines; see GitHub link above)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11627-L11629` → after: `L11531-L11597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11531-L11597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11531-L11597) · [Before (L11627-L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11627-L11629)

```diff
- 
-       function fx(WW) {
-         return 253 === WW || 252 === WW || 260 === WW || 247 === WW || 245 === WW || 243 === WW || 250 === WW || 251 === WW || 249 === WW || 246 === WW || 257 === WW || 254 === WW || 256 === WW || 258 === WW || 259 === WW || 244 === WW || 248 === WW || 255 === WW || 354 === WW
+       measure() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this.destroyed) return;
+         if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
+         this.measureScheduled = 0, CC && this.observer.forceFlush();
+         let DC = null,
+           lC = this.viewState.scrollParent,
+           oC = this.viewState.getScrollOffset(),
+           {
+             scrollAnchorPos: aC,
+             scrollAnchorHeight: PC
+           } = this.viewState;
+         Math.abs(oC - this.viewState.scrollOffset) > 1 && (PC = -1), this.viewState.scrollAnchorHeight = -1;
+         try {
+           for (let CC = 0;; CC++) {
+             if (PC < 0)
+ ... (51 more added lines; see GitHub link above)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11631-L11634` → after: `L11599-L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11599-L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11599-L11600) · [Before (L11631-L11634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11631-L11634)

```diff
- 
-       function Cx(WW) {
-         return 169 === WW.kind ? WW.parent && 346 !== WW.parent.kind || bU(WW) : 220 === (iW = WW.kind) || 209 === iW || 264 === iW || 232 === iW || 176 === iW || 177 === iW || 267 === iW || 307 === iW || 282 === iW || 263 === iW || 219 === iW || 178 === iW || 274 === iW || 272 = … [truncated]
-         var iW
+       get themeClasses() {
+         return ra + " " + (this.state.facet(Qa) ? ia : ya) + " " + this.state.facet(ka)
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11636-L11638` → after: `L11602-L11624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11602-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11602-L11624) · [Before (L11636-L11638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11636-L11638)

```diff
- 
-       function Xx(WW) {
-         return px(WW.kind)
+       updateAttrs() {
+         let CC = Ta(this, ND, {
+             class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
+           }),
+           DC = {
+             spellcheck: "false",
+             autocorrect: "off",
+             autocapitalize: "off",
+             writingsuggestions: "false",
+             translate: "no",
+             contenteditable: this.state.facet(fD) ? "true" : "false",
+             class: "cm-content",
+             style: `${wC.tabSize}: ${this.state.tabSize}`,
+             role: "textbox",
+             "aria-multiline": "true"
+           };
+ ... (7 more added lines; see GitHub link above)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11640-L11642` → after: `L11626-L11632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11626-L11632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11626-L11632) · [Before (L11640-L11642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11640-L11642)

```diff
- 
-       function Bx(WW) {
-         return fx(WW.kind)
+       showAnnouncements(CC) {
+         let DC = !0;
+         for (let lC of CC)
+           for (let CC of lC.effects)
+             if (CC.is(Ba.announce)) {
+               DC && (this.announceDOM.textContent = ""), DC = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = CC.value
+             }
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11644-L11651` → after: `L11634-L11639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11634-L11639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11634-L11639) · [Before (L11644-L11651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11644-L11651)

```diff
- 
-       function qx(WW) {
-         const iW = WW.kind;
-         return fx(iW) || px(iW) || function(WW) {
-           if (242 !== WW.kind) return !1;
-           if (void 0 !== WW.parent && (259 === WW.parent.kind || 300 === WW.parent.kind)) return !1;
-           return !Sj(WW)
-         }(WW)
+       mountStyles() {
+         this.styleModules = this.state.facet(Ll);
+         let CC = this.state.facet(Ba.cspNonce);
+         aC.c.mount(this.root, this.styleModules.concat(Ea).reverse(), CC ? {
+           nonce: CC
+         } : void 0)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11653-L11656` → after: `L11641-L11643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11641-L11643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11641-L11643) · [Before (L11653-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11653-L11656)

```diff
- 
-       function Rx(WW) {
-         const iW = WW.kind;
-         return fx(iW) || px(iW) || 242 === iW
+       readMeasured() {
+         if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
+         0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11658-L11661` → after: `L11645-L11652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11645-L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11645-L11652) · [Before (L11658-L11661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11658-L11661)

```diff
- 
-       function Gx(WW) {
-         const iW = WW.kind;
-         return 284 === iW || 167 === iW || 80 === iW
+       requestMeasure(CC) {
+         if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), CC) {
+           if (this.measureRequests.indexOf(CC) > -1) return;
+           if (null != CC.key)
+             for (let DC = 0; DC < this.measureRequests.length; DC++)
+               if (this.measureRequests[DC].key === CC.key) return void(this.measureRequests[DC] = CC);
+           this.measureRequests.push(CC)
+         }
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11663-L11666` → after: `L11654-L11656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11654-L11656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11654-L11656) · [Before (L11663-L11666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11663-L11666)

```diff
- 
-       function Ix(WW) {
-         const iW = WW.kind;
-         return 110 === iW || 80 === iW || 212 === iW || 296 === iW
+       plugin(CC) {
+         let DC = this.pluginMap.get(CC);
+         return (void 0 === DC || DC && DC.plugin != CC) && this.pluginMap.set(CC, DC = this.plugins.find((DC => DC.plugin == CC)) || null), DC && DC.update(this).value
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11668-L11671` → after: `L11658-L11659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11658-L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11658-L11659) · [Before (L11668-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11668-L11671)

```diff
- 
-       function ax(WW) {
-         const iW = WW.kind;
-         return 285 === iW || 295 === iW || 286 === iW || 12 === iW || 289 === iW
+       get documentTop() {
+         return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11673-L11676` → after: `L11661-L11665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11661-L11665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11661-L11665) · [Before (L11673-L11676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11673-L11676)

```diff
- 
-       function rx(WW) {
-         const iW = WW.kind;
-         return 292 === iW || 294 === iW
+       get documentPadding() {
+         return {
+           top: this.viewState.paddingTop,
+           bottom: this.viewState.paddingBottom
+         }
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11678-L11681` → after: `L11667-L11668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11667-L11668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11667-L11668) · [Before (L11678-L11681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11678-L11681)

```diff
- 
-       function zx(WW) {
-         const iW = WW.kind;
-         return 11 === iW || 295 === iW
+       get scaleX() {
+         return this.viewState.scaleX
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11683-L11686` → after: `L11670-L11671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11670-L11671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11670-L11671) · [Before (L11683-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11683-L11686)

```diff
- 
-       function Fx(WW) {
-         const iW = WW.kind;
-         return 287 === iW || 286 === iW
+       get scaleY() {
+         return this.viewState.scaleY
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11688-L11691` → after: `L11673-L11674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11673-L11674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11673-L11674) · [Before (L11688-L11691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11688-L11691)

```diff
- 
-       function Qx(WW) {
-         const iW = WW.kind;
-         return 287 === iW || 286 === iW || 290 === iW
+       elementAtHeight(CC) {
+         return this.readMeasured(), this.viewState.elementAtHeight(CC)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11693-L11696` → after: `L11676-L11677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11676-L11677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11676-L11677) · [Before (L11693-L11696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11693-L11696)

```diff
- 
-       function Wl(WW) {
-         const iW = WW.kind;
-         return 297 === iW || 298 === iW
+       lineBlockAtHeight(CC) {
+         return this.readMeasured(), this.viewState.lineBlockAtHeight(CC)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11698-L11700` → after: `L11679-L11680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11679-L11680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11679-L11680) · [Before (L11698-L11700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11698-L11700)

```diff
- 
-       function il(WW) {
-         return WW.kind >= 310 && WW.kind <= 352
+       get viewportLineBlocks() {
+         return this.viewState.viewportLines
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11702-L11704` → after: `L11682-L11683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11682-L11683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11682-L11683) · [Before (L11702-L11704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11702-L11704)

```diff
- 
-       function Ol(WW) {
-         return 321 === WW.kind || 320 === WW.kind || 322 === WW.kind || bl(WW) || ml(WW) || Wv(WW) || iv(WW)
+       lineBlockAt(CC) {
+         return this.viewState.lineBlockAt(CC)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11706-L11708` → after: `L11685-L11686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11685-L11686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11685-L11686) · [Before (L11706-L11708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11706-L11708)

```diff
- 
-       function ml(WW) {
-         return WW.kind >= 328 && WW.kind <= 352
+       get contentHeight() {
+         return this.viewState.contentHeight
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11710-L11712` → after: `L11688-L11689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11688-L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11688-L11689) · [Before (L11710-L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11710-L11712)

```diff
- 
-       function El(WW) {
-         return 179 === WW.kind
+       moveByChar(CC, DC, lC) {
+         return fl(this, CC, Hl(this, CC, DC, lC))
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11714-L11716` → after: `L11691-L11699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11691-L11699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11691-L11699) · [Before (L11714-L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11714-L11716)

```diff
- 
-       function Nl(WW) {
-         return 178 === WW.kind
+       moveByGroup(CC, DC) {
+         return fl(this, CC, Hl(this, CC, DC, (DC => function(CC, DC, lC) {
+           let aC = CC.state.charCategorizer(DC),
+             PC = aC(lC);
+           return CC => {
+             let DC = aC(CC);
+             return PC == oC.i.Space && (PC = DC), PC == DC
+           }
+         }(this, CC.head, DC))))
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11718-L11724` → after: `L11701-L11705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11701-L11705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11701-L11705) · [Before (L11718-L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11718-L11724)

```diff
- 
-       function Pl(WW) {
-         if (!Sk(WW)) return !1;
-         const {
-           jsDoc: iW
-         } = WW;
-         return !!iW && iW.length > 0
+       visualLineSide(CC, DC) {
+         let lC = this.bidiSpans(CC),
+           aC = this.textDirectionAt(CC.from),
+           PC = lC[DC ? lC.length - 1 : 0];
+         return oC.j.cursor(PC.side(DC, aC) + CC.from, PC.forward(!DC, aC) ? 1 : -1)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11726-L11728` → after: `L11707-L11751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11707-L11751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11707-L11751) · [Before (L11726-L11728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11726-L11728)

```diff
- 
-       function Ll(WW) {
-         return !!WW.type
+       moveToLineBoundary(CC, DC) {
+         return function(CC, DC, lC, aC) {
+           let PC = Vl(CC, DC.head, DC.assoc || -1),
+             AC = aC && PC.type == UC.Text && (CC.lineWrapping || PC.widgetLineBreaks) ? CC.coordsAtPos(DC.assoc < 0 && DC.head > PC.from ? DC.head - 1 : DC.head) : null;
+           if (AC) {
+             let DC = CC.dom.getBoundingClientRect(),
+               aC = CC.textDirectionAt(PC.from),
+               KC = CC.posAtCoords({
+                 x: lC == (aC == vD.LTR) ? DC.right - 1 : DC.left + 1,
+                 y: (AC.top + AC.bottom) / 2
+               });
+             if (null != KC) return oC.j.cursor(KC, lC ? -1 : 1)
+           }
+           return oC.j.cursor(lC ? PC.to : PC.from, lC ? -1 : 1)
+         }(this, CC, DC, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11730-L11732` → after: `L11753-L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11753-L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11753-L11755) · [Before (L11730-L11732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11730-L11732)

```diff
- 
-       function cl(WW) {
-         return !!WW.initializer
+       domAtPos(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return this.docView.domAtPos(CC, DC)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11734-L11746` → after: `L11757-L11759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11757-L11759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11757-L11759) · [Before (L11734-L11746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11734-L11746)

```diff
- 
-       function wl(WW) {
-         switch (WW.kind) {
-           case 261:
-           case 170:
-           case 209:
-           case 173:
-           case 304:
-           case 307:
-             return !0;
-           default:
-             return !1
-         }
+       posAtDOM(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.docView.posFromDOM(CC, DC)
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11748-L11750` → after: `L11761-L11765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11761-L11765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11761-L11765) · [Before (L11748-L11750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11748-L11750)

```diff
- 
-       function tl(WW) {
-         return 292 === WW.kind || 294 === WW.kind || aZ(WW)
+       posAtCoords(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this.readMeasured();
+         let lC = gl(this, CC, DC);
+         return lC && lC.pos
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11752-L11754` → after: `L11767-L11769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11767-L11769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11767-L11769) · [Before (L11752-L11754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11752-L11754)

```diff
- 
-       function Zl(WW) {
-         return 184 === WW.kind || 234 === WW.kind
+       posAndSideAtCoords(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return this.readMeasured(), gl(this, CC, DC)
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11756-L11766` → after: `L11771-L11778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11771-L11778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11771-L11778) · [Before (L11756-L11766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11756-L11766)

```diff
-       var xl = 1073741823;
- 
-       function ll(WW) {
-         let iW = xl;
-         for (const OW of WW) {
-           if (!OW.length) continue;
-           let WW = 0;
-           for (; WW < OW.length && WW < iW && cc(OW.charCodeAt(WW)); WW++);
-           if (WW < iW && (iW = WW), 0 === iW) return 0
-         }
-         return iW === xl ? void 0 : iW
+       coordsAtPos(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.readMeasured();
+         let lC = this.docView.coordsAt(CC, DC);
+         if (!lC || lC.left == lC.right) return lC;
+         let oC = this.state.doc.lineAt(CC),
+           aC = this.bidiSpans(oC);
+         return gC(lC, aC[RD.find(aC, CC - oC.from, -1, DC)].dir == vD.LTR == DC > 0)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11768-L11770` → after: `L11780-L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11780-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11780-L11781) · [Before (L11768-L11770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11768-L11770)

```diff
- 
-       function Al(WW) {
-         return 11 === WW.kind || 15 === WW.kind
+       coordsForChar(CC) {
+         return this.readMeasured(), this.docView.coordsForChar(CC)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11772-L11774` → after: `L11783-L11784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11783-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11783-L11784) · [Before (L11772-L11774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11772-L11774)

```diff
- 
-       function bl(WW) {
-         return 325 === WW.kind || 326 === WW.kind || 327 === WW.kind
+       get defaultCharacterWidth() {
+         return this.viewState.heightOracle.charWidth
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11776-L11779` → after: `L11786-L11787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11786-L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11786-L11787) · [Before (L11776-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11776-L11779)

```diff
- 
-       function jl(WW) {
-         const iW = Ki(WW.parameters);
-         return !!iW && Ul(iW)
+       get defaultLineHeight() {
+         return this.viewState.heightOracle.lineHeight
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11781-L11784` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11789-L11790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11789-L11790) · [Before (L11781-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11781-L11784)

```diff
- 
-       function Ul(WW) {
-         const iW = bv(WW) ? WW.typeExpression && WW.typeExpression.type : WW.type;
-         return void 0 !== WW.dotDotDotToken || !!iW && 319 === iW.kind
+       get textDirection() {
+         return this.viewState.defaultTextDirection
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11786-L11788` → after: `L11792-L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11792-L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11792-L11793) · [Before (L11786-L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11786-L11788)

```diff
- 
-       function kl(WW, iW) {
-         return iW.text.substring(WW.pos, WW.end).includes("@internal")
+       textDirectionAt(CC) {
+         return !this.state.facet(FD) || CC < this.viewport.from || CC > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(CC))
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11790-L11801` → after: `L11795-L11796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11795-L11796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11795-L11796) · [Before (L11790-L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11790-L11801)

```diff
- 
-       function sl(WW, iW) {
-         iW ?? (iW = Ql(WW));
-         const OW = Dw(WW);
-         if (OW && 170 === OW.kind) {
-           const mW = OW.parent.parameters.indexOf(OW),
-             EW = mW > 0 ? OW.parent.parameters[mW - 1] : void 0,
-             NW = iW.text,
-             PW = EW ? rW(oc(NW, Uc(NW, EW.end + 1, !1, !0)), uc(NW, WW.pos)) : oc(NW, Uc(NW, WW.pos, !1, !0));
-           return IW(PW) && kl(Si(PW), iW)
-         }
-         return !!xW(OW && ij(OW, iW), (WW => kl(WW, iW)))
+       get lineWrapping() {
+         return this.viewState.heightOracle.lineWrapping
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11803-L11813` → after: `L11798-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11798-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11798-L11805) · [Before (L11803-L11813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11803-L11813)

```diff
-       var Ml = [],
-         Kl = "tslib",
-         Sl = 160,
-         Yl = 1e6,
-         yl = 500;
- 
-       function Tl(WW, iW) {
-         const OW = WW.declarations;
-         if (OW)
-           for (const mW of OW)
-             if (mW.kind === iW) return mW
+       bidiSpans(CC) {
+         if (CC.length > sa) return jD(CC.length);
+         let DC, lC = this.textDirectionAt(CC.from);
+         for (let aC of this.bidiCache)
+           if (aC.from == CC.from && aC.dir == lC && (aC.fresh || ED(aC.isolates, DC = Pl(this, CC)))) return aC.order;
+         DC || (DC = Pl(this, CC));
+         let oC = uD(CC.text, lC, DC);
+         return this.bidiCache.push(new Ua(CC.from, CC.to, lC, DC, !0, oC)), oC
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11815-L11817` → after: `L11807-L11809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11807-L11809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11807-L11809) · [Before (L11815-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11815-L11817)

```diff
- 
-       function Jl(WW, iW) {
-         return hW(WW.declarations || wW, (WW => WW.kind === iW))
+       get hasFocus() {
+         var CC;
+         return (this.dom.ownerDocument.hasFocus() || wC.safari && (null === (CC = this.inputState) || void 0 === CC ? void 0 : CC.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11819-L11824` → after: `L11811-L11814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11811-L11814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11811-L11814) · [Before (L11819-L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11819-L11824)

```diff
- 
-       function hl(WW) {
-         const iW = new Map;
-         if (WW)
-           for (const OW of WW) iW.set(OW.escapedName, OW);
-         return iW
+       focus() {
+         this.observer.ignore((() => {
+           lD(this.contentDOM), this.docView.updateSelection()
+         }))
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11826-L11828` → after: `L11816-L11817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11816-L11817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11816-L11817) · [Before (L11826-L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11826-L11828)

```diff
- 
-       function Hl(WW) {
-         return 0 !== (33554432 & WW.flags)
+       setRoot(CC) {
+         this._root != CC && (this._root = CC, this.observer.setWindow((9 == CC.nodeType ? CC : CC.ownerDocument).defaultView || window), this.mountStyles())
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11830-L11832` → after: `L11819-L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11819-L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11819-L11822) · [Before (L11830-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11830-L11832)

```diff
- 
-       function nl(WW) {
-         return !!(1536 & WW.flags) && 34 === WW.escapedName.charCodeAt(0)
+       destroy() {
+         this.root.activeElement == this.contentDOM && this.contentDOM.blur();
+         for (let CC of this.plugins) CC.destroy(this);
+         this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11834-L11869` → after: `L11824-L11827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11824-L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11824-L11827) · [Before (L11834-L11869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11834-L11869)

```diff
-       var ul = function() {
-         var WW = "";
-         const iW = iW => WW += iW;
-         return {
-           getText: () => WW,
-           write: iW,
-           rawWrite: iW,
-           writeKeyword: iW,
-           writeOperator: iW,
-           writePunctuation: iW,
-           writeSpace: iW,
-           writeStringLiteral: iW,
-           writeLiteral: iW,
-           writeParameter: iW,
-           writeProperty: iW,
-           writeSymbol: (WW, OW) => iW(WW),
- ... (20 more removed lines; see GitHub link above)
+       static scrollIntoView(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var lC, aC, PC, AC;
+         return HD.of(new VD("number" == typeof CC ? oC.j.cursor(CC) : CC, null !== (lC = DC.y) && void 0 !== lC ? lC : "nearest", null !== (aC = DC.x) && void 0 !== aC ? aC : "nearest", null !== (PC = DC.yMargin) && void 0 !== PC ? PC : 5, null !== (AC = DC.xMargin) && void 0 !== … [truncated]
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11871-L11873` → after: `L11829-L11834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11829-L11834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11829-L11834) · [Before (L11871-L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11871-L11873)

```diff
- 
-       function dl(WW, iW) {
-         return el(WW, iW, yV)
+       scrollSnapshot() {
+         let {
+           scrollTop: CC,
+           scrollLeft: DC
+         } = this.scrollDOM, lC = this.viewState.scrollAnchorAt(CC);
+         return HD.of(new VD(oC.j.cursor(lC.from), "start", "start", lC.top - CC, DC, !0))
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11875-L11877` → after: `L11836-L11837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11836-L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11836-L11837) · [Before (L11875-L11877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11875-L11877)

```diff
- 
-       function el(WW, iW, OW) {
-         return WW !== iW && OW.some((OW => !KJ(zy(WW, OW), zy(iW, OW))))
+       setTabFocusMode(CC) {
+         null == CC ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof CC ? this.inputState.tabFocusMode = CC ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + CC)
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11879-L11887` → after: `L11839-L11842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11839-L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11839-L11842) · [Before (L11879-L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11879-L11887)

```diff
- 
-       function vl(WW, iW) {
-         for (;;) {
-           const OW = iW(WW);
-           if ("quit" === OW) return;
-           if (void 0 !== OW) return OW;
-           if (ge(WW)) return;
-           WW = WW.parent
-         }
+       static domEventHandlers(CC) {
+         return zD.define((() => ({})), {
+           eventHandlers: CC
+         })
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11889-L11895` → after: `L11844-L11847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11844-L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11844-L11847) · [Before (L11889-L11895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11889-L11895)

```diff
- 
-       function gl(WW, iW) {
-         const OW = WW.entries();
-         for (const [mW, EW] of OW) {
-           const WW = iW(EW, mW);
-           if (WW) return WW
-         }
+       static domEventObservers(CC) {
+         return zD.define((() => ({})), {
+           eventObservers: CC
+         })
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11897-L11903` → after: `L11849-L11852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11849-L11852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11849-L11852) · [Before (L11897-L11903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11897-L11903)

```diff
- 
-       function Dl(WW, iW) {
-         const OW = WW.keys();
-         for (const mW of OW) {
-           const WW = iW(mW);
-           if (WW) return WW
-         }
+       static theme(CC, DC) {
+         let lC = aC.c.newName(),
+           oC = [ka.of(lC), Ll.of(Ra(`.${lC}`, CC))];
+         return DC && DC.dark && oC.push(Qa.of(!0)), oC
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11905-L11909` → after: `L11854-L11855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11854-L11855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11854-L11855) · [Before (L11905-L11909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11905-L11909)

```diff
- 
-       function Vl(WW, iW) {
-         WW.forEach(((WW, OW) => {
-           iW.set(OW, WW)
-         }))
+       static baseTheme(CC) {
+         return oC.u.lowest(Ll.of(Ra("." + ra, CC, Xa)))
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11911-L11917` → after: `L11857-L11874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11857-L11874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11857-L11874) · [Before (L11911-L11917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11911-L11917)

```diff
- 
-       function pl(WW) {
-         const iW = ul.getText();
-         try {
-           return WW(ul), ul.getText()
-         } finally {
-           ul.clear(), ul.writeKeyword(iW)
+       static findFromDOM(CC) {
+         var DC;
+         let lC = CC.querySelector(".cm-content"),
+           oC = lC && hl.get(lC) || hl.get(CC);
+         return (null === (DC = null === oC || void 0 === oC ? void 0 : oC.root) || void 0 === DC ? void 0 : DC.view) || null
+       }
+     }
+     Ba.styleModule = Ll, Ba.inputHandler = ID, Ba.clipboardInputFilter = qD, Ba.clipboardOutputFilter = tD, Ba.scrollHandler = OD, Ba.focusChangeEffect = eD, Ba.perLineTextDirection = FD, Ba.exceptionSink = dD, Ba.updateListener = MD, Ba.editable = fD, Ba.mouseSelectionStyle = TD … [truncated]
+       combine: CC => {
+         let DC = 5,
+           lC = 5;
+         for (let oC of CC) "number" == typeof oC ? DC = lC = oC : ({
+           x: DC,
+           y: lC
+         } = oC);
+         return {
+ ... (2 more added lines; see GitHub link above)
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11920-L11922` → after: `L11877-L11886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11877-L11886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11877-L11886) · [Before (L11920-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11920-L11922)

```diff
- 
-       function fl(WW) {
-         return WW.end - WW.pos
+     }), Ba.scrollMargins = Al, Ba.darkTheme = Qa, Ba.cspNonce = oC.n.define({
+       combine: CC => CC.length ? CC[0] : ""
+     }), Ba.contentAttributes = pD, Ba.editorAttributes = ND, Ba.lineWrapping = Ba.contentAttributes.of({
+       class: "cm-lineWrapping"
+     }), Ba.announce = oC.D.define();
+     const sa = 4096,
+       Za = {};
+     class Ua {
+       constructor(CC, DC, lC, oC, aC, PC) {
+         this.from = CC, this.to = DC, this.dir = lC, this.isolates = oC, this.fresh = aC, this.order = PC
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11924-L11926` → after: `L11888-L11896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11888-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11888-L11896) · [Before (L11924-L11926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11924-L11926)

```diff
- 
-       function Cl(WW, iW) {
-         return WW.path === iW.path && !WW.prepend === !iW.prepend && !WW.circular === !iW.circular
+       static update(CC, DC) {
+         if (DC.empty && !CC.some((CC => CC.fresh))) return CC;
+         let lC = [],
+           oC = CC.length ? CC[CC.length - 1].dir : vD.LTR;
+         for (let aC = Math.max(0, CC.length - 10); aC < CC.length; aC++) {
+           let PC = CC[aC];
+           PC.dir != oC || DC.touchesRange(PC.from, PC.to) || lC.push(new Ua(DC.mapPos(PC.from, 1), DC.mapPos(PC.to, -1), PC.dir, PC.isolates, !1, PC.order))
+         }
+         return lC
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11928-L11931` → after: `L11898-L12036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R11898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L11898-L12036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L11898-L12036) · [Before (L11928-L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11928-L11931)

```diff
- 
-       function Xl(WW, iW) {
-         return WW === iW || WW.resolvedModule === iW.resolvedModule || !!WW.resolvedModule && !!iW.resolvedModule && WW.resolvedModule.isExternalLibraryImport === iW.resolvedModule.isExternalLibraryImport && WW.resolvedModule.extension === iW.resolvedModule.extension && WW.resolv … [truncated]
-         var OW, mW
+     }
+ 
+     function Ta(CC, DC, lC) {
+       for (let oC = CC.state.facet(DC), aC = oC.length - 1; aC >= 0; aC--) {
+         let DC = oC[aC],
+           PC = "function" == typeof DC ? DC(CC) : DC;
+         PC && uC(PC, lC)
+       }
+       return lC
+     }
+     const da = wC.mac ? "mac" : wC.windows ? "win" : wC.linux ? "linux" : "key";
+ 
+     function Ma(CC, DC, lC) {
+       return DC.altKey && (CC = "Alt-" + CC), DC.ctrlKey && (CC = "Ctrl-" + CC), DC.metaKey && (CC = "Meta-" + CC), !1 !== lC && DC.shiftKey && (CC = "Shift-" + CC), CC
+     }
+     const Ia = oC.u.default(Ba.domEventHandlers({
+ ... (123 more added lines; see GitHub link above)
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11933-L11935` → after: `L12038-L12040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12038-L12040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12038-L12040) · [Before (L11933-L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11933-L11935)

```diff
- 
-       function Bl(WW) {
-         return WW.resolvedModule
+       draw() {
+         let CC = document.createElement("div");
+         return CC.className = this.className, this.adjust(CC), CC
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11937-L11939` → after: `L12042-L12043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12042-L12043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12042-L12043) · [Before (L11937-L11939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11937-L11939)

```diff
- 
-       function ql(WW) {
-         return WW.resolvedTypeReferenceDirective
+       update(CC, DC) {
+         return DC.className == this.className && (this.adjust(CC), !0)
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11941-L11951` → after: `L12045-L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12045-L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12045-L12046) · [Before (L11941-L11951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11941-L11951)

```diff
- 
-       function Rl(WW, iW, OW, mW, EW) {
-         var NW;
-         const PW = null == (NW = iW.getResolvedModule(WW, OW, mW)) ? void 0 : NW.alternateResult,
-           LW = PW && (2 === Yy(iW.getCompilerOptions()) ? [HL.There_are_types_at_0_but_this_result_could_not_be_resolved_under_your_current_moduleResolution_setting_Consider_updating_to_node16_nodenext_or_bundler, [PW]] : [HL.There_are_types_at_0_but_this_result_could_not_be_reso … [truncated]
-           cW = LW ? Oy(void 0, LW[0], ...LW[1]) : iW.typesPackageExists(EW) ? Oy(void 0, HL.If_the_0_package_actually_exposes_this_module_consider_sending_a_pull_request_to_amend_https_Colon_Slash_Slashgithub_com_SlashDefinitelyTyped_SlashDefinitelyTyped_Slashtree_Slashmaster_Sla … [truncated]
-         return cW && (cW.repopulateInfo = () => ({
-           moduleReference: OW,
-           mode: mW,
-           packageName: EW === OW ? void 0 : EW
-         })), cW
+       adjust(CC) {
+         CC.style.left = this.left + "px", CC.style.top = this.top + "px", null != this.width && (CC.style.width = this.width + "px"), CC.style.height = this.height + "px"
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11953-L11959` → after: `L12048-L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12048-L12049) · [Before (L11953-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11953-L11959)

```diff
- 
-       function Gl(WW) {
-         const iW = cJ(WW.fileName),
-           OW = WW.packageJsonScope,
-           mW = ".ts" === iW ? ".mts" : ".js" === iW ? ".mjs" : void 0,
-           EW = OW && !OW.contents.packageJsonContent.type ? mW ? Oy(void 0, HL.To_convert_this_file_to_an_ECMAScript_module_change_its_file_extension_to_0_or_add_the_field_type_Colon_module_to_1, mW, WL(OW.packageDirectory, "package.json")) : Oy(void 0, HL.To_convert_this_file_to … [truncated]
-         return EW.repopulateInfo = () => !0, EW
+       eq(CC) {
+         return this.left == CC.left && this.top == CC.top && this.width == CC.width && this.height == CC.height && this.className == CC.className
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11961-L11983` → after: `L12051-L12056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12051-L12056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12051-L12056) · [Before (L11961-L11983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11961-L11983)

```diff
- 
-       function Il(WW) {
-         let {
-           name: iW,
-           subModuleName: OW
-         } = WW;
-         return OW ? `${iW}/${OW}` : iW
-       }
- 
-       function al(WW) {
-         return `${Il(WW)}@${WW.version}${WW.peerDependencies??""}`
-       }
- 
-       function rl(WW, iW) {
-         return WW === iW || WW.resolvedTypeReferenceDirective === iW.resolvedTypeReferenceDirective || !!WW.resolvedTypeReferenceDirective && !!iW.resolvedTypeReferenceDirective && WW.resolvedTypeReferenceDirective.resolvedFileName === iW.resolvedTypeReferenceDirective.resolvedFi … [truncated]
-       }
- ... (7 more removed lines; see GitHub link above)
+       static forRange(CC, DC, lC) {
+         if (lC.empty) {
+           let oC = CC.coordsAtPos(lC.head, lC.assoc || 1);
+           if (!oC) return [];
+           let aC = ma(CC);
+           return [new Wa(DC, oC.left - aC.left, oC.top - aC.top, null, oC.bottom - oC.top)]
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L11985-L11991` → after: `L12058-L12081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12058-L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12058-L12081) · [Before (L11985-L11991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L11985-L11991)

```diff
-         return !1
-       }
- 
-       function Fl(WW) {
-         return function(WW) {
-           if (!(2097152 & WW.flags)) {
-             (0 !== (262144 & WW.flags) || eD(WW, Fl)) && (WW.flags |= 1048576), WW.flags |= 2097152
+         return function(CC, DC, lC) {
+           if (lC.to <= CC.viewport.from || lC.from >= CC.viewport.to) return [];
+           let oC = Math.max(lC.from, CC.viewport.from),
+             aC = Math.min(lC.to, CC.viewport.to),
+             PC = CC.textDirection == vD.LTR,
+             AC = CC.contentDOM,
+             KC = AC.getBoundingClientRect(),
+             LC = ma(CC),
+             vC = AC.querySelector(".cm-line"),
+             bC = vC && window.getComputedStyle(vC),
+             cC = KC.left + (bC ? parseInt(bC.paddingLeft) + Math.min(0, parseInt(bC.textIndent)) : 0),
+             hC = KC.right - (bC ? parseInt(bC.paddingRight) : 0),
+             kC = Vl(CC, oC, 1),
+             QC = Vl(CC, aC, -1),
+             rC = kC.type == UC.Text ? kC : null,
+             yC = QC.type == UC.Text ? QC : null;
+ ... (8 more added lines; see GitHub link above)
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12009-L12047` → after: `L12084-L12086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12084-L12086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12084-L12086) · [Before (L12009-L12047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12009-L12047)

```diff
-       function OA(WW) {
-         switch (WW.kind) {
-           case 242:
-           case 270:
-           case 249:
-           case 250:
-           case 251:
-             return !0
-         }
-         return !1
-       }
- 
-       function mA(WW, iW) {
-         return sm.assert(WW >= 0), mc(iW)[WW]
-       }
- 
- ... (23 more removed lines; see GitHub link above)
+           function iC(CC, lC, oC, aC) {
+             return new Wa(DC, CC - LC.left, lC - LC.top, Math.max(0, oC - CC), aC - lC)
+           }
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12049-L12051` → after: `L12088-L12096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12088-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12088-L12096) · [Before (L12049-L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12049-L12051)

```diff
-       function LA(WW) {
-         return void 0 === WW || WW.pos === WW.end && WW.pos >= 0 && 1 !== WW.kind
-       }
+           function XC(CC) {
+             let {
+               top: DC,
+               bottom: lC,
+               horizontal: oC
+             } = CC, aC = [];
+             for (let PC = 0; PC < oC.length; PC += 2) aC.push(iC(oC[PC], DC, oC[PC + 1], lC));
+             return aC
+           }
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12053-L12055` → after: `L12098-L12101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12098-L12101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12098-L12101) · [Before (L12053-L12055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12053-L12055)

```diff
-       function cA(WW) {
-         return !LA(WW)
-       }
+           function RC(DC, lC, oC) {
+             let aC = 1e9,
+               AC = -1e9,
+               KC = [];
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12057-L12059` → after: `L12103-L12127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12103-L12127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12103-L12127) · [Before (L12057-L12059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12057-L12059)

```diff
-       function wA(WW, iW) {
-         return Xu(WW) ? iW === WW.expression : ru(WW) ? iW === WW.modifiers : Ru(WW) ? iW === WW.initializer : Gu(WW) ? iW === WW.questionToken && XZ(WW) : oe(WW) ? iW === WW.modifiers || iW === WW.questionToken || iW === WW.exclamationToken || tA(WW.modifiers, iW, RZ) : de(WW) ? … [truncated]
-       }
+             function LC(DC, lC, LC, vC, bC) {
+               let kC = CC.coordsAtPos(DC, DC == oC.to ? -2 : 2),
+                 QC = CC.coordsAtPos(LC, LC == oC.from ? 2 : -2);
+               kC && QC && (aC = Math.min(kC.top, QC.top, aC), AC = Math.max(kC.bottom, QC.bottom, AC), bC == vD.LTR ? KC.push(PC && lC ? cC : kC.left, PC && vC ? hC : QC.right) : KC.push(!PC && vC ? cC : QC.left, !PC && lC ? hC : kC.right))
+             }
+             let vC = null !== DC && void 0 !== DC ? DC : oC.from,
+               bC = null !== lC && void 0 !== lC ? lC : oC.to;
+             for (let PC of CC.xDC)
+               if (PC.to > vC && PC.from < bC)
+                 for (let oC = Math.max(PC.from, vC), aC = Math.min(PC.to, bC);;) {
+                   let PC = CC.state.doc.lineAt(oC);
+                   for (let AC of CC.bidiSpans(PC)) {
+                     let CC = AC.from + PC.from,
+                       KC = AC.to + PC.from;
+                     if (CC >= aC) break;
+                     KC > oC && LC(Math.max(CC, oC), null == DC && CC <= vC, Math.min(KC, aC), null == lC && KC >= bC, AC.dir)
+ ... (9 more added lines; see GitHub link above)
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12061-L12062` → after: `L12129-L12137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12129-L12137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12129-L12137) · [Before (L12061-L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12061-L12062)

```diff
-       function tA(WW, iW, OW) {
-         return !(!WW || EO(iW) || !OW(iW)) && yW(WW, iW)
+           function EC(CC, DC) {
+             let lC = KC.top + (DC ? CC.top : CC.bottom);
+             return {
+               top: lC,
+               bottom: lC,
+               horizontal: []
+             }
+           }
+         }(CC, DC, lC)
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12065-L12069` → after: `L12141-L12145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12141-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12141-L12145) · [Before (L12065-L12069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12065-L12069)

```diff
-       function ZA(WW, iW, OW) {
-         if (void 0 === iW || 0 === iW.length) return WW;
-         let mW = 0;
-         for (; mW < WW.length && OW(WW[mW]); ++mW);
-         return WW.splice(mW, 0, ...iW), WW
+     function ma(CC) {
+       let DC = CC.scrollDOM.getBoundingClientRect();
+       return {
+         left: (CC.textDirection == vD.LTR ? DC.left : DC.right - CC.scrollDOM.clientWidth * CC.scaleX) - CC.scrollDOM.scrollLeft * CC.scaleX,
+         top: DC.top - CC.scrollDOM.scrollTop * CC.scaleY
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12072-L12076` → after: `L12149-L12164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12149-L12164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12149-L12164) · [Before (L12072-L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12072-L12076)

```diff
-       function xA(WW, iW, OW) {
-         if (void 0 === iW) return WW;
-         let mW = 0;
-         for (; mW < WW.length && OW(WW[mW]); ++mW);
-         return WW.splice(mW, 0, iW), WW
+     function fa(CC, DC, lC, oC) {
+       let aC = CC.coordsAtPos(DC, 2 * lC);
+       if (!aC) return oC;
+       let PC = CC.dom.getBoundingClientRect(),
+         AC = (aC.top + aC.bottom) / 2,
+         KC = CC.posAtCoords({
+           x: PC.left + 1,
+           y: AC
+         }),
+         LC = CC.posAtCoords({
+           x: PC.right - 1,
+           y: AC
+         });
+       return null == KC || null == LC ? oC : {
+         from: Math.max(oC.from, Math.min(KC, LC)),
+         to: Math.min(oC.to, Math.max(KC, LC))
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12078-L12080` → after: `L12166-L12172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12166-L12172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12166-L12172) · [Before (L12078-L12080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12078-L12080)

```diff
- 
-       function lA(WW) {
-         return rb(WW) || !!(2097152 & eA(WW))
+     }
+     class Ga {
+       constructor(CC, DC) {
+         this.view = CC, this.layer = DC, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
+           read: this.measure.bind(this),
+           write: this.draw.bind(this)
+         }, this.dom = CC.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), DC.above && this.dom.classList.add("cm-layer-above"), DC.class && this.dom.classList.add(DC.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this. … [truncated]
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12082-L12084` → after: `L12174-L12175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12174-L12175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12174-L12175) · [Before (L12082-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12082-L12084)

```diff
- 
-       function AA(WW, iW) {
-         return ZA(WW, iW, rb)
+       update(CC) {
+         CC.startState.facet(ga) != CC.state.facet(ga) && this.setOrder(CC.state), (this.layer.update(CC, this.dom) || CC.geometryChanged) && (this.scale(), CC.view.requestMeasure(this.measureReq))
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12086-L12088` → after: `L12177-L12178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12177-L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12177-L12178) · [Before (L12086-L12088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12086-L12088)

```diff
- 
-       function bA(WW, iW) {
-         return ZA(WW, iW, lA)
+       docViewUpdate(CC) {
+         !1 !== this.layer.updateOnDocViewUpdate && CC.requestMeasure(this.measureReq)
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12090-L12092` → after: `L12180-L12184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12180-L12184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12180-L12184) · [Before (L12090-L12092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12090-L12092)

```diff
- 
-       function jA(WW, iW) {
-         return xA(WW, iW, rb)
+       setOrder(CC) {
+         let DC = 0,
+           lC = CC.facet(ga);
+         for (; DC < lC.length && lC[DC] != this.layer;) DC++;
+         this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - DC)
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12094-L12096` → after: `L12186-L12187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12186-L12187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12186-L12187) · [Before (L12094-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12094-L12096)

```diff
- 
-       function UA(WW, iW) {
-         return xA(WW, iW, lA)
+       measure() {
+         return this.layer.markers(this.view)
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12098-L12102` → after: `L12189-L12208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12189-L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12189-L12208) · [Before (L12098-L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12098-L12102)

```diff
- 
-       function kA(WW, iW, OW) {
-         if (47 === WW.charCodeAt(iW + 1) && iW + 2 < OW && 47 === WW.charCodeAt(iW + 2)) {
-           const mW = WW.substring(iW, OW);
-           return !!(mj.test(mW) || Pj.test(mW) || Lj.test(mW) || Ej.test(mW) || Nj.test(mW) || cj.test(mW))
+       scale() {
+         let {
+           scaleX: CC,
+           scaleY: DC
+         } = this.view;
+         CC == this.scaleX && DC == this.scaleY || (this.scaleX = CC, this.scaleY = DC, this.dom.style.transform = `scale(${1/CC}, ${1/DC})`)
+       }
+       draw(CC) {
+         if (CC.length != this.drawn.length || CC.some(((CC, DC) => {
+             return lC = CC, oC = this.drawn[DC], !(lC.constructor == oC.constructor && lC.eq(oC));
+             var lC, oC
+           }))) {
+           let DC = this.dom.firstChild,
+             lC = 0;
+           for (let oC of CC) oC.update && DC && oC.constructor && this.drawn[lC].constructor && oC.update(DC, this.drawn[lC]) ? (DC = DC.nextSibling, lC++) : this.dom.insertBefore(oC.draw(), DC);
+           for (; DC;) {
+ ... (4 more added lines; see GitHub link above)
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12106-L12108` → after: `L12211-L12212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12211-L12212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12211-L12212) · [Before (L12106-L12108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12106-L12108)

```diff
- 
-       function sA(WW, iW) {
-         return 42 === WW.charCodeAt(iW + 1) && 33 === WW.charCodeAt(iW + 2)
+       destroy() {
+         this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12111-L12121` → after: `L12217-L12359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12217-L12359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12217-L12359) · [Before (L12111-L12121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12111-L12121)

```diff
-       function MA(WW, iW) {
-         const OW = new Map(iW.map((iW => [`${Lc(WW,iW.range.end).line}`, iW]))),
-           mW = new Map;
-         return {
-           getUnusedExpectations: function() {
-             return fi(OW.entries()).filter((WW => {
-               let [iW, OW] = WW;
-               return 0 === OW.type && !mW.get(iW)
-             })).map((WW => {
-               let [iW, OW] = WW;
-               return OW
+     function za(CC) {
+       return [zD.define((DC => new Ga(DC, CC))), ga.of(CC)]
+     }
+     const Ya = oC.n.define({
+       combine: CC => (0, oC.T)(CC, {
+         cursorBlinkRate: 1200,
+         drawRangeCursor: !0,
+         iosSelectionHandles: !0
+       }, {
+         cursorBlinkRate: (CC, DC) => Math.min(CC, DC),
+         drawRangeCursor: (CC, DC) => CC || DC
+       })
+     });
+ 
+     function Na() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+ ... (127 more added lines; see GitHub link above)
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12124-L12126` → after: `L12362-L12369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12362-L12369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12362-L12369) · [Before (L12124-L12126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12124-L12126)

```diff
-           markUsed: function(WW) {
-             if (!OW.has(`${WW}`)) return !1;
-             return mW.set(`${WW}`, !0), !0
+           dragleave(CC) {
+             CC.target != this.view.contentDOM && this.view.contentDOM.contains(CC.relatedTarget) || this.setDropPos(null)
+           },
+           dragend() {
+             this.setDropPos(null)
+           },
+           drop() {
+             this.setDropPos(null)
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12129` → after: `L12372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12372) · [Before (L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12129)

```diff
-       }
+       });
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12131-L12138` → after: `L12374-L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12374-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12374-L12401) · [Before (L12131-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12131-L12138)

```diff
-       function KA(WW, iW, OW) {
-         if (LA(WW)) return WW.pos;
-         if (il(WW) || 12 === WW.kind) return Uc((iW ?? Ql(WW)).text, WW.pos, !1, !0);
-         if (OW && Pl(WW)) return KA(WW.jsDoc[0], iW);
-         if (353 === WW.kind) {
-           iW ?? (iW = Ql(WW));
-           const mW = Ui(uv(WW, iW));
-           if (mW) return KA(mW, iW, OW)
+     function KP() {
+       return [PP, AP]
+     }
+ 
+     function LP(CC, DC, lC, oC, aC) {
+       DC.lastIndex = 0;
+       for (let PC, AC = CC.iterRange(lC, oC), KC = lC; !AC.next().done; KC += AC.value.length)
+         if (!AC.lineBreak)
+           for (; PC = DC.exec(AC.value);) aC(KC + PC.index, PC)
+     }
+     class vP {
+       constructor(CC) {
+         const {
+           regexp: DC,
+           decoration: lC,
+           decorate: oC,
+ ... (12 more added lines; see GitHub link above)
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12140` → after: `L12403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12403) · [Before (L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12140)

```diff
-         return Uc((iW ?? Ql(WW)).text, WW.pos, !1, !1, kU(WW))
+         this.boundary = aC, this.maxLength = PC
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12142-L12145` → after: `L12405-L12427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12405-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12405-L12427) · [Before (L12142-L12145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12142-L12145)

```diff
- 
-       function SA(WW, iW) {
-         const OW = !LA(WW) && ND(WW) ? KW(WW.modifiers, qu) : void 0;
-         return OW ? Uc((iW || Ql(WW)).text, OW.end) : KA(WW, iW)
+       createDeco(CC) {
+         let DC = new oC.w,
+           lC = DC.add.bind(DC);
+         for (let {
+             from: oC,
+             to: aC
+           }
+           of
+           function(CC, DC) {
+             let lC = CC.xDC;
+             if (1 == lC.length && lC[0].from == CC.viewport.from && lC[0].to == CC.viewport.to) return lC;
+             let oC = [];
+             for (let {
+                 from: aC,
+                 to: PC
+               }
+ ... (7 more added lines; see GitHub link above)
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12147-L12150` → after: `L12429-L12470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12429-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12429-L12470) · [Before (L12147-L12150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12147-L12150)

```diff
- 
-       function YA(WW, iW) {
-         const OW = !LA(WW) && ND(WW) && WW.modifiers ? Si(WW.modifiers) : void 0;
-         return OW ? Uc((iW || Ql(WW)).text, OW.end) : KA(WW, iW)
+       updateDeco(CC, DC) {
+         let lC = 1e9,
+           oC = -1;
+         return CC.docChanged && CC.changes.iterChanges(((DC, aC, PC, AC) => {
+           AC >= CC.view.viewport.from && PC <= CC.view.viewport.to && (lC = Math.min(PC, lC), oC = Math.max(AC, oC))
+         })), CC.viewportMoved || oC - lC > 1e3 ? this.createDeco(CC.view) : oC > -1 ? this.updateRange(CC.view, DC.map(CC.changes), lC, oC) : DC
+       }
+       updateRange(CC, DC, lC, oC) {
+         for (let aC of CC.xDC) {
+           let PC = Math.max(aC.from, lC),
+             AC = Math.min(aC.to, oC);
+           if (AC >= PC) {
+             let lC = CC.state.doc.lineAt(PC),
+               oC = lC.to < AC ? CC.state.doc.lineAt(AC) : lC,
+               KC = Math.max(aC.from, lC.from),
+               LC = Math.min(aC.to, oC.to);
+ ... (26 more added lines; see GitHub link above)
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12152-L12155` → after: `L12472-L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12472-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12472-L12513) · [Before (L12152-L12155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12152-L12155)

```diff
- 
-       function yA(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         return nA(WW.text, iW, OW)
+     }
+     const bP = null != /x/.unicode ? "gu" : "g",
+       cP = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", bP),
+       hP = {
+         0: "null",
+         7: "bell",
+         8: "backspace",
+         10: "newline",
+         11: "vertical tab",
+         13: "carriage return",
+         27: "escape",
+         8203: "zero width space",
+         8204: "zero width non-joiner",
+         8205: "zero width joiner",
+         8206: "left-to-right mark",
+         8207: "right-to-left mark",
+ ... (26 more added lines; see GitHub link above)
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12158-L12159` → after: `L12517-L12569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12517-L12569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12517-L12569) · [Before (L12158-L12159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12158-L12159)

```diff
-       function TA(WW) {
-         return !!(Le(WW) && WW.exportClause && me(WW.exportClause) && HA(WW.exportClause.name))
+     function rP() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [QP.of(CC), yP || (yP = zD.fromClass(class {
+         constructor(CC) {
+           this.view = CC, this.Pl = TC.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(CC.state.facet(QP)), this.Pl = this.decorator.createDeco(CC)
+         }
+         makeDecorator(CC) {
+           return new vP({
+             regexp: CC.specialChars,
+             decoration: (DC, lC, aC) => {
+               let {
+                 doc: PC
+               } = lC.state, AC = (0, oC.N)(DC[0], 0);
+               if (9 == AC) {
+                 let CC = PC.lineAt(aC),
+                   DC = lC.state.tabSize,
+ ... (37 more added lines; see GitHub link above)
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12161-L12163` → after: `L12571-L12572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12571-L12572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12571-L12572) · [Before (L12161-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12161-L12163)

```diff
- 
-       function JA(WW) {
-         return 11 === WW.kind ? WW.text : pw(WW.escapedText)
+       ignoreEvent() {
+         return !1
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12165-L12167` → after: `L12574-L12577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12574-L12577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12574-L12577) · [Before (L12165-L12167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12165-L12167)

```diff
- 
-       function hA(WW) {
-         return 11 === WW.kind ? Vw(WW.text) : WW.escapedText
+     }
+     class XP extends ZC {
+       constructor(CC) {
+         super(), this.width = CC
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12169-L12171` → after: `L12579-L12580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12579-L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12579-L12580) · [Before (L12169-L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12169-L12171)

```diff
- 
-       function HA(WW) {
-         return "default" === (11 === WW.kind ? WW.text : WW.escapedText)
+       eq(CC) {
+         return CC.width == this.width
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12173-L12180` → after: `L12582-L12584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12582-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12582-L12584) · [Before (L12173-L12180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12173-L12180)

```diff
- 
-       function nA(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (LA(iW)) return "";
-         let mW = WW.substring(OW ? iW.pos : Uc(WW, iW.pos), iW.end);
-         return function(WW) {
-           return !!vw(WW, Ve)
-         }(iW) && (mW = mW.split(/\r\n|\n|\r/).map((WW => WW.replace(/^\s*\*/, "").trimStart())).join("\n")), mW
+       toDOM() {
+         let CC = document.createElement("span");
+         return CC.textContent = "\t", CC.className = "cm-tab", CC.style.width = this.width + "px", CC
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12182-L12185` → after: `L12586-L12587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12586-L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12586-L12587) · [Before (L12182-L12185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12182-L12185)

```diff
- 
-       function uA(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return yA(Ql(WW), WW, iW)
+       ignoreEvent() {
+         return !1
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12188-L12189` → after: `L12591-L12635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12591-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12591-L12635) · [Before (L12188-L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12188-L12189)

```diff
-       function oA(WW) {
-         return WW.pos
+     function RP() {
+       return xP
+     }
+     const EP = TC.line({
+         class: "cm-activeLine"
+       }),
+       xP = zD.fromClass(class {
+         constructor(CC) {
+           this.Pl = this.getDeco(CC)
+         }
+         update(CC) {
+           (CC.docChanged || CC.selectionSet) && (this.Pl = this.getDeco(CC.view))
+         }
+         getDeco(CC) {
+           let DC = -1,
+             lC = [];
+ ... (29 more added lines; see GitHub link above)
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12191-L12193` → after: `L12637-L12638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12637-L12638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12637-L12638) · [Before (L12191-L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12191-L12193)

```diff
- 
-       function dA(WW, iW) {
-         return Hi(WW, iW, oA, JO)
+       ignoreEvent() {
+         return !1
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12196-L12199` → after: `L12642-L12741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12642-L12741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12642-L12741) · [Before (L12196-L12199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12196-L12199)

```diff
-       function eA(WW) {
-         const iW = WW.emitNode;
-         return iW && iW.flags || 0
-       }
+     function wP(CC) {
+       let DC = zD.fromClass(class {
+         constructor(DC) {
+           this.view = DC, this.placeholder = CC ? TC.set([TC.widget({
+             widget: new nP(CC),
+             side: 1
+           }).range(0)]) : TC.none
+         }
+         get Pl() {
+           return this.view.state.doc.length ? TC.none : this.placeholder
+         }
+       }, {
+         Pl: CC => CC.Pl
+       });
+       return "string" == typeof CC ? [DC, Ba.contentAttributes.of({
+         "aria-placeholder": CC
+ ... (84 more added lines; see GitHub link above)
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12201-L12400` → after: `L12743-L12762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12743-L12762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12743-L12762) · [Before (L12201-L12400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12201-L12400)

```diff
-       function vA(WW) {
-         const iW = WW.emitNode;
-         return iW && iW.internalFlags || 0
-       }
-       var gA = sO((() => new Map(Object.entries({
-           Array: new Map(Object.entries({
-             es2015: ["find", "findIndex", "fill", "copyWithin", "entries", "keys", "values"],
-             es2016: ["includes"],
-             es2019: ["flat", "flatMap"],
-             es2022: ["at"],
-             es2023: ["findLastIndex", "findLast", "toReversed", "toSorted", "toSpliced", "with"]
-           })),
-           Iterator: new Map(Object.entries({
-             es2015: wW
-           })),
-           AsyncIterator: new Map(Object.entries({
- ... (184 more removed lines; see GitHub link above)
+     function UP() {
+       let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         [DC, lC] = sP[CC.key || "Alt"],
+         oC = zD.fromClass(class {
+           constructor(CC) {
+             this.view = CC, this.isDown = !1
+           }
+           set(CC) {
+             this.isDown != CC && (this.isDown = CC, this.view.update([]))
+           }
+         }, {
+           eventObservers: {
+             keydown(CC) {
+               this.set(CC.keyCode == DC || lC(CC))
+             },
+             keyup(CC) {
+ ... (4 more added lines; see GitHub link above)
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12409-L12423` → after: `L12765-L12799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12765-L12799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12765-L12799) · [Before (L12409-L12423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12409-L12423)

```diff
-           case 15:
-           case 16:
-           case 17:
-           case 18: {
-             const iW = 1 & OW || 16777216 & eA(WW) ? bM : UM,
-               mW = WW.rawText ?? PM(iW(WW.text, 96));
-             switch (WW.kind) {
-               case 15:
-                 return "`" + mW + "`";
-               case 16:
-                 return "`" + mW + "${";
-               case 17:
-                 return "}" + mW + "${";
-               case 18:
-                 return "}" + mW + "`"
+         });
+       return [oC, Ba.contentAttributes.of((CC => {
+         var DC;
+         return (null === (DC = CC.plugin(oC)) || void 0 === DC ? void 0 : DC.isDown) ? ZP : null
+       }))]
+     }
+     const TP = "-10000px";
+     class dP {
+       constructor(CC, DC, lC, oC) {
+         this.facet = DC, this.createTooltipView = lC, this.removeTooltipView = oC, this.input = CC.state.facet(DC), this.tooltips = this.input.filter((CC => CC));
+         let aC = null;
+         this.tooltipViews = this.tooltips.map((CC => aC = lC(CC, aC)))
+       }
+       update(CC, DC) {
+         var lC;
+         let oC = CC.state.facet(this.facet),
+ ... (19 more added lines; see GitHub link above)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12433-L12441` → after: `L12803-L12804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12803-L12804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12803-L12804) · [Before (L12433-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12433-L12441)

```diff
-         return sm.fail(`Literal kind '${WW.kind}' not accounted for.`)
-       }
- 
-       function pA(WW) {
-         return PO(WW) ? `"${bM(WW)}"` : "" + WW
-       }
- 
-       function fA(WW) {
-         return GP(WW).replace(/^(\d)/, "_$1").replace(/\W/g, "_")
+         for (let KC of this.tooltipViews) PC.indexOf(KC) < 0 && (this.removeTooltipView(KC), null === (lC = KC.destroy) || void 0 === lC || lC.call(KC));
+         return DC && (AC.forEach(((CC, lC) => DC[lC] = CC)), DC.length = AC.length), this.input = oC, this.tooltips = aC, this.tooltipViews = PC, !0
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12444-L12450` → after: `L12808-L12814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R12808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L12808-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L12808-L12814) · [Before (L12444-L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12444-L12450)

```diff
-       function CA(WW) {
-         return 0 !== (7 & nw(WW)) || XA(WW)
-       }
- 
-       function XA(WW) {
-         const iW = Rs(WW);
-         return 261 === iW.kind && 300 === iW.parent.kind
+     function MP(CC) {
+       let DC = CC.dom.ownerDocument.documentElement;
+       return {
+         top: 0,
+         left: 0,
+         bottom: DC.clientHeight,
+         right: DC.clientWidth
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12453-L12454` → after: `L13006-L13084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13006-L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13006-L13084) · [Before (L12453-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12453-L12454)

```diff
-       function BA(WW) {
-         return Xd(WW) && (11 === WW.name.kind || aA(WW))
+     function tP(CC, DC) {
+       let lC = parseInt(CC.style.left, 10);
+       (isNaN(lC) || Math.abs(DC - lC) > 1) && (CC.style.left = DC + "px")
+     }
+     const FP = Ba.baseTheme({
+         ".cm-tooltip": {
+           zIndex: 500,
+           boxSizing: "border-box"
+         },
+         "&light .cm-tooltip": {
+           border: "1px solid #bbb",
+           backgroundColor: "#f5f5f5"
+         },
+         "&light .cm-tooltip-section:not(:first-child)": {
+           borderTop: "1px solid #bbb"
+         },
+ ... (63 more added lines; see GitHub link above)
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12456-L12458` → after: `L13086-L13087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13086-L13087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13086-L13087) · [Before (L12456-L12458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12456-L12458)

```diff
- 
-       function qA(WW) {
-         return Xd(WW) && 11 === WW.name.kind
+       constructor(CC) {
+         this.view = CC, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new dP(CC, VP, ((CC, DC) => this.createHostedView(CC, DC)), (CC => CC.dom.remove()))
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12460-L12462` → after: `L13089-L13091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13089-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13089-L13091) · [Before (L12460-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12460-L12462)

```diff
- 
-       function RA(WW) {
-         return Xd(WW) && Lu(WW.name)
+       createHostedView(CC, DC) {
+         let lC = CC.create(this.view);
+         return lC.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(lC.dom, DC ? DC.dom.nextSibling : this.dom.firstChild), this.mounted && lC.mount && lC.mount(this.view), lC
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12464-L12467` → after: `L13093-L13095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13093-L13095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13093-L13095) · [Before (L12464-L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12464-L12467)

```diff
- 
-       function GA(WW) {
-         return !!(iW = WW.valueDeclaration) && 268 === iW.kind && !iW.body;
-         var iW
+       mount(CC) {
+         for (let DC of this.manager.tooltipViews) DC.mount && DC.mount(CC);
+         this.mounted = !0
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12469-L12471` → after: `L13097-L13098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13097-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13097-L13098) · [Before (L12469-L12471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12469-L12471)

```diff
- 
-       function IA(WW) {
-         return 308 === WW.kind || 268 === WW.kind || dZ(WW)
+       positioned(CC) {
+         for (let DC of this.manager.tooltipViews) DC.positioned && DC.positioned(CC)
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12473-L12475` → after: `L13100-L13101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13100-L13101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13100-L13101) · [Before (L12473-L12475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12473-L12475)

```diff
- 
-       function aA(WW) {
-         return !!(2048 & WW.flags)
+       update(CC) {
+         this.manager.update(CC)
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12477-L12479` → after: `L13103-L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13103-L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13103-L13105) · [Before (L12477-L12479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12477-L12479)

```diff
- 
-       function rA(WW) {
-         return BA(WW) && zA(WW)
+       destroy() {
+         var CC;
+         for (let DC of this.manager.tooltipViews) null === (CC = DC.destroy) || void 0 === CC || CC.call(DC)
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12481-L12487` → after: `L13107-L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13107-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13107-L13113) · [Before (L12481-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12481-L12487)

```diff
- 
-       function zA(WW) {
-         switch (WW.parent.kind) {
-           case 308:
-             return CD(WW.parent);
-           case 269:
-             return BA(WW.parent.parent) && ge(WW.parent.parent.parent) && !CD(WW.parent.parent.parent)
+       passProp(CC) {
+         let DC;
+         for (let lC of this.manager.tooltipViews) {
+           let oC = lC[CC];
+           if (void 0 !== oC)
+             if (void 0 === DC) DC = oC;
+             else if (DC !== oC) return
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12489` → after: `L13115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13115) · [Before (L12489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12489)

```diff
-         return !1
+         return DC
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12491-L12494` → after: `L13117-L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13117-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13117-L13118) · [Before (L12491-L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12491-L12494)

```diff
- 
-       function FA(WW) {
-         var iW;
-         return null == (iW = WW.declarations) ? void 0 : iW.find((WW => !rA(WW) && !(Xd(WW) && aA(WW))))
+       get offset() {
+         return this.passProp("offset")
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12496-L12499` → after: `L13120-L13121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13120-L13121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13120-L13121) · [Before (L12496-L12499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12496-L12499)

```diff
- 
-       function QA(WW, iW) {
-         return CD(WW) || (1 === (OW = Sy(iW)) || 100 <= OW && OW <= 199) && !!WW.commonJsModuleIndicator;
-         var OW
+       get getCoords() {
+         return this.passProp("getCoords")
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12501-L12512` → after: `L13123-L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13123-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13123-L13124) · [Before (L12501-L12512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12501-L12512)

```diff
- 
-       function Wb(WW, iW) {
-         switch (WW.scriptKind) {
-           case 1:
-           case 3:
-           case 2:
-           case 4:
-             break;
-           default:
-             return !1
-         }
-         return !WW.isDeclarationFile && (!!qy(iW, "alwaysStrict") || (!!Qv(WW.statements) || !(!CD(WW) && !Ty(iW))))
+       get overlap() {
+         return this.passProp("overlap")
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12514-L12516` → after: `L13126-L13127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13126-L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13126-L13127) · [Before (L12514-L12516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12514-L12516)

```diff
- 
-       function ib(WW) {
-         return !!(33554432 & WW.flags) || yK(WW, 128)
+       get resize() {
+         return this.passProp("resize")
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12518-L12541` → after: `L13129-L13192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13129-L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13129-L13192) · [Before (L12518-L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12518-L12541)

```diff
- 
-       function Ob(WW, iW) {
-         switch (WW.kind) {
-           case 308:
-           case 270:
-           case 300:
-           case 268:
-           case 249:
-           case 250:
-           case 251:
-           case 177:
-           case 175:
-           case 178:
-           case 179:
-           case 263:
-           case 219:
- ... (8 more removed lines; see GitHub link above)
+     }
+     const WP = OP.compute([VP], (CC => {
+       let DC = CC.facet(VP);
+       return 0 === DC.length ? null : {
+         pos: Math.min(...DC.map((CC => CC.pos))),
+         end: Math.max(...DC.map((CC => {
+           var DC;
+           return null !== (DC = CC.end) && void 0 !== DC ? DC : CC.pos
+         }))),
+         create: HP.create,
+         above: DC[0].above,
+         arrow: DC.some((CC => CC.arrow))
+       }
+     }));
+     class mP {
+       constructor(CC, DC, lC, oC, aC) {
+ ... (48 more added lines; see GitHub link above)
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12543-L12552` → after: `L13194-L13197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13194-L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13194-L13197) · [Before (L12543-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12543-L12552)

```diff
- 
-       function mb(WW) {
-         switch (sm.type(WW), WW.kind) {
-           case 339:
-           case 347:
-           case 324:
-             return !0;
-           default:
-             return Eb(WW)
-         }
+       get tooltip() {
+         let CC = this.view.plugin(qP),
+           DC = CC ? CC.manager.tooltips.findIndex((CC => CC.create == HP.create)) : -1;
+         return DC > -1 ? CC.manager.tooltipViews[DC] : null
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12554-L12578` → after: `L13199-L13238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13199-L13238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13199-L13238) · [Before (L12554-L12578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12554-L12578)

```diff
- 
-       function Eb(WW) {
-         switch (sm.type(WW), WW.kind) {
-           case 180:
-           case 181:
-           case 174:
-           case 182:
-           case 185:
-           case 186:
-           case 318:
-           case 264:
-           case 232:
-           case 265:
-           case 266:
-           case 346:
-           case 263:
- ... (9 more removed lines; see GitHub link above)
+       mousemove(CC) {
+         var DC, lC;
+         this.lastMove = {
+           x: CC.clientX,
+           y: CC.clientY,
+           target: CC.target,
+           time: Date.now()
+         }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
+         let {
+           active: oC,
+           tooltip: aC
+         } = this;
+         if (oC.length && aC && ! function(CC, DC) {
+             let lC, {
+               left: oC,
+               right: aC,
+ ... (24 more added lines; see GitHub link above)
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12581-L12588` → after: `L13241-L13252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13241-L13252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13241-L13252) · [Before (L12581-L12588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12581-L12588)

```diff
- 
-       function Nb(WW) {
-         switch (WW.kind) {
-           case 273:
-           case 272:
-             return !0;
-           default:
-             return !1
+       mouseleave(CC) {
+         clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
+         let {
+           active: DC
+         } = this;
+         if (DC.length) {
+           let {
+             tooltip: DC
+           } = this;
+           DC && DC.dom.contains(CC.relatedTarget) ? this.watchTooltipLeave(DC.dom) : this.view.dispatch({
+             effects: this.setHover.of([])
+           })
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12591-L12593` → after: `L13255-L13261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13255-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13255-L13261) · [Before (L12591-L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12591-L12593)

```diff
- 
-       function Pb(WW) {
-         return Nb(WW) || SU(WW)
+       watchTooltipLeave(CC) {
+         let DC = lC => {
+           CC.removeEventListener("mouseleave", DC), this.active.length && !this.view.dom.contains(lC.relatedTarget) && this.view.dispatch({
+             effects: this.setHover.of([])
+           })
+         };
+         CC.addEventListener("mouseleave", DC)
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12595-L12597` → after: `L13263-L13264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13263-L13264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13263-L13264) · [Before (L12595-L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12595-L12597)

```diff
- 
-       function Lb(WW) {
-         return Nb(WW) || TU(WW)
+       destroy() {
+         clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12600-L12614` → after: `L13269-L13344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13269-L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13269-L13344) · [Before (L12600-L12614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12600-L12614)

```diff
-       function cb(WW) {
-         switch (WW.kind) {
-           case 273:
-           case 272:
-           case 244:
-           case 264:
-           case 263:
-           case 268:
-           case 266:
-           case 265:
-           case 267:
-             return !0;
-           default:
-             return !1
-         }
+     function GP(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         lC = oC.D.define(),
+         aC = oC.G.define({
+           create: () => [],
+           update(CC, aC) {
+             if (CC.length && (DC.hideOnChange && (aC.docChanged || aC.selection) ? CC = [] : DC.hideOn && (CC = CC.filter((CC => !DC.hideOn(aC, CC)))), aC.docChanged)) {
+               let DC = [];
+               for (let lC of CC) {
+                 let CC = aC.changes.mapPos(lC.pos, -1, oC.r.TrackDel);
+                 if (null != CC) {
+                   let oC = Object.assign(Object.create(null), lC);
+                   oC.pos = CC, null != oC.end && (oC.end = aC.changes.mapPos(oC.end)), DC.push(oC)
+                 }
+               }
+               CC = DC
+ ... (60 more added lines; see GitHub link above)
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12616-L12618` → after: `L13346-L13347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13346-L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13346-L13347) · [Before (L12616-L12618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12616-L12618)

```diff
- 
-       function wb(WW) {
-         return tb(WW) || Xd(WW) || To(WW) || Gb(WW)
+       destroy() {
+         this.top.sync([]), this.bottom.sync([])
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12621-L12622` → after: `L13431-L13457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13431-L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13431-L13457) · [Before (L12621-L12622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12621-L12622)

```diff
-       function tb(WW) {
-         return Nb(WW) || Le(WW)
+           function AC(DC) {
+             PC.contains(PC.ownerDocument.activeElement) && CC.focus(), lC(DC)
+           }
+           return PC.classList.add("cm-dialog"), {
+             dom: PC,
+             top: DC.top,
+             mount: () => {
+               if (DC.focus) {
+                 let CC;
+                 CC = "string" == typeof DC.focus ? oC.querySelector(DC.focus) : oC.querySelector("input") || oC.querySelector("button"), CC && "select" in CC ? CC.select() : CC && "focus" in CC && CC.focus()
+               }
+             }
+           }
+         }(CC, DC, lC);
+       CC.state.field(aA, !1) ? CC.dispatch({
+         effects: PA.of(PC)
+ ... (11 more added lines; see GitHub link above)
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12624-L12626` → after: `L13459-L13472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13459-L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13459-L13472) · [Before (L12624-L12626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12624-L12626)

```diff
- 
-       function Zb(WW) {
-         return vw(WW.parent, (WW => !!(1 & WB(WW))))
+     }
+     const aA = oC.G.define({
+         create: () => [],
+         update(CC, DC) {
+           for (let lC of DC.effects) lC.is(PA) ? CC = [lC.value].concat(CC) : lC.is(AA) && (CC = CC.filter((CC => CC != lC.value)));
+           return CC
+         },
+         provide: CC => lA.computeN([CC], (DC => DC.field(CC)))
+       }),
+       PA = oC.D.define(),
+       AA = oC.D.define();
+     class KA extends oC.A {
+       compare(CC) {
+         return this == CC || this.constructor == CC.constructor && this.eq(CC)
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12628-L12630` → after: `L13474-L13475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13474-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13474-L13475) · [Before (L12628-L12630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12628-L12630)

```diff
- 
-       function xb(WW) {
-         return vw(WW.parent, (WW => Ob(WW, WW.parent)))
+       eq(CC) {
+         return !1
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12633-L12635` → after: `L13497-L13574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13497-L13574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13497-L13574) · [Before (L12633-L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12633-L12635)

```diff
-       function lb(WW, iW) {
-         let OW = xb(WW);
-         for (; OW;) iW(OW), OW = xb(OW)
+     function hA(CC) {
+       return [QA(), cA.of({
+         ...bA,
+         ...CC
+       })]
+     }
+     const kA = oC.n.define({
+       combine: CC => CC.some((CC => CC))
+     });
+ 
+     function QA(CC) {
+       let DC = [rA];
+       return CC && !1 === CC.fixed && DC.push(kA.of(!0)), DC
+     }
+     const rA = zD.fromClass(class {
+       constructor(CC) {
+ ... (62 more added lines; see GitHub link above)
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12638-L12640` → after: `L13596-L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13596-L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13596-L13598) · [Before (L12638-L12640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12638-L12640)

```diff
-       function Ab(WW) {
-         return WW && 0 !== fl(WW) ? uA(WW) : "(Missing)"
-       }
+     function yA(CC) {
+       return Array.isArray(CC) ? CC : [CC]
+     }
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12642-L12643` → after: `L13600-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13600-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13600-L13605) · [Before (L12642-L12643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12642-L12643)

```diff
-       function bb(WW) {
-         return WW.declaration ? Ab(WW.declaration.parameters[0].name) : void 0
+     function iA(CC, DC, lC) {
+       for (; CC.value && CC.from <= lC;) CC.from == lC && DC.push(CC.value), CC.next()
+     }
+     class XA {
+       constructor(CC, DC, lC) {
+         this.gutter = CC, this.height = lC, this.i = 0, this.cursor = oC.z.iter(CC.markers, DC.from)
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12645-L12647` → after: `L13607-L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13607-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13607-L13655) · [Before (L12645-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12645-L12647)

```diff
- 
-       function jb(WW) {
-         return 168 === WW.kind && !Hs(WW.expression)
+       addElement(CC, DC, lC) {
+         let {
+           gutter: oC
+         } = this, aC = (DC.top - this.height) / CC.scaleY, PC = DC.height / CC.scaleY;
+         if (this.i == oC.elements.length) {
+           let DC = new EA(CC, PC, aC, lC);
+           oC.elements.push(DC), oC.dom.appendChild(DC.dom)
+         } else oC.elements[this.i].update(CC, PC, aC, lC);
+         this.height = DC.bottom, this.i++
+       }
+       line(CC, DC, lC) {
+         let oC = [];
+         iA(this.cursor, oC, DC.from), lC.length && (oC = oC.concat(lC));
+         let aC = this.gutter.config.lineMarker(CC, DC, oC);
+         aC && oC.unshift(aC);
+         let PC = this.gutter;
+ ... (33 more added lines; see GitHub link above)
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12649-L12666` → after: `L13657-L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13657-L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13657-L13661) · [Before (L12649-L12666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12649-L12666)

```diff
- 
-       function Ub(WW) {
-         var iW;
-         switch (WW.kind) {
-           case 80:
-           case 81:
-             return (null == (iW = WW.emitNode) ? void 0 : iW.autoGenerate) ? void 0 : WW.escapedText;
-           case 11:
-           case 9:
-           case 10:
-           case 15:
-             return Vw(WW.text);
-           case 168:
-             return Hs(WW.expression) ? Vw(WW.expression.text) : void 0;
-           case 296:
-             return lh(WW);
- ... (2 more removed lines; see GitHub link above)
+       update(CC) {
+         let DC = this.markers;
+         if (this.markers = yA(this.config.markers(CC.view)), this.spacer && this.config.updateSpacer) {
+           let DC = this.config.updateSpacer(this.spacer.markers[0], CC);
+           DC != this.spacer.markers[0] && this.spacer.update(CC.view, 0, 0, [DC])
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12669-L12671` → after: `L13666-L13667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13666-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13666-L13667) · [Before (L12669-L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12669-L12671)

```diff
- 
-       function kb(WW) {
-         return sm.checkDefined(Ub(WW))
+       destroy() {
+         for (let CC of this.elements) CC.destroy()
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12673-L12690` → after: `L13669-L13708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13669-L13708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13669-L13708) · [Before (L12673-L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12673-L12690)

```diff
- 
-       function sb(WW) {
-         switch (WW.kind) {
-           case 110:
-             return "this";
-           case 81:
-           case 80:
-             return 0 === fl(WW) ? fw(WW) : uA(WW);
-           case 167:
-             return sb(WW.left) + "." + sb(WW.right);
-           case 212:
-             return yu(WW.name) || Tu(WW.name) ? sb(WW.expression) + "." + sb(WW.name) : sm.assertNever(WW.name);
-           case 312:
-             return sb(WW.left) + "#" + sb(WW.right);
-           case 296:
-             return sb(WW.namespace) + ":" + sb(WW.name);
- ... (2 more removed lines; see GitHub link above)
+     }
+     class EA {
+       constructor(CC, DC, lC, oC) {
+         this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(CC, DC, lC, oC)
+       }
+       update(CC, DC, lC, oC) {
+         this.height != DC && (this.height = DC, this.dom.style.height = DC + "px"), this.above != lC && (this.dom.style.marginTop = (this.above = lC) ? lC + "px" : ""),
+           function(CC, DC) {
+             if (CC.length != DC.length) return !1;
+             for (let lC = 0; lC < CC.length; lC++)
+               if (!CC[lC].compare(DC[lC])) return !1;
+             return !0
+           }(this.markers, oC) || this.setMarkers(CC, oC)
+       }
+       setMarkers(CC, DC) {
+         let lC = "cm-gutterElement",
+ ... (24 more added lines; see GitHub link above)
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12693-L12697` → after: `L13712-L13713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13712-L13713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13712-L13713) · [Before (L12693-L12697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12693-L12697)

```diff
- 
-       function Mb(WW, iW) {
-         const OW = Ql(WW);
-         for (var mW = arguments.length, EW = new Array(mW > 2 ? mW - 2 : 0), NW = 2; NW < mW; NW++) EW[NW - 2] = arguments[NW];
-         return Sb(OW, WW, iW, ...EW)
+       destroy() {
+         this.setMarkers(null, [])
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12700-L12703` → after: `L13796-L13876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13796-L13876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13796-L13876) · [Before (L12700-L12703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12700-L12703)

```diff
-       function Kb(WW, iW, OW) {
-         const mW = Uc(WW.text, iW.pos);
-         for (var EW = arguments.length, NW = new Array(EW > 3 ? EW - 3 : 0), PW = 3; PW < EW; PW++) NW[PW - 3] = arguments[PW];
-         return FY(WW, mW, iW.end - mW, OW, ...NW)
+     function TA() {
+       return UA
+     }
+   },
+   54221: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC,
+       f: () => kC,
+       j: () => AC,
+       k: () => bC,
+       m: () => vC,
+       o: () => dC,
+       r: () => IC,
+       u: () => MC,
+       y: () => QC
+     });
+ ... (65 more added lines; see GitHub link above)
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12705-L12709` → after: `L13878-L13879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13878-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13878-L13879) · [Before (L12705-L12709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12705-L12709)

```diff
- 
-       function Sb(WW, iW, OW) {
-         const mW = eb(WW, iW);
-         for (var EW = arguments.length, NW = new Array(EW > 3 ? EW - 3 : 0), PW = 3; PW < EW; PW++) NW[PW - 3] = arguments[PW];
-         return FY(WW, mW.start, mW.length, OW, ...NW)
+       prop(CC) {
+         return this.props[CC.id]
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12711-L12714` → after: `L13881-L13882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13881-L13882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13881-L13882) · [Before (L12711-L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12711-L12714)

```diff
- 
-       function Yb(WW, iW, OW, mW) {
-         const EW = eb(WW, iW);
-         return Jb(WW, EW.start, EW.length, OW, mW)
+       get isTop() {
+         return (1 & this.flags) > 0
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12716-L12719` → after: `L13884-L13885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13884-L13885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13884-L13885) · [Before (L12716-L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12716-L12719)

```diff
- 
-       function yb(WW, iW, OW, mW) {
-         const EW = Uc(WW.text, iW.pos);
-         return Jb(WW, EW, iW.end - EW, OW, mW)
+       get isSkipped() {
+         return (2 & this.flags) > 0
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12721-L12723` → after: `L13887-L13888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13887-L13888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13887-L13888) · [Before (L12721-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12721-L12723)

```diff
- 
-       function Tb(WW, iW, OW) {
-         sm.assertGreaterThanOrEqual(iW, 0), sm.assertGreaterThanOrEqual(OW, 0), sm.assertLessThanOrEqual(iW, WW.length), sm.assertLessThanOrEqual(iW + OW, WW.length)
+       get isError() {
+         return (4 & this.flags) > 0
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12725-L12735` → after: `L13890-L13897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13890-L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13890-L13897) · [Before (L12725-L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12725-L12735)

```diff
- 
-       function Jb(WW, iW, OW, mW, EW) {
-         return Tb(WW.text, iW, OW), {
-           file: WW,
-           start: iW,
-           length: OW,
-           code: mW.code,
-           category: mW.category,
-           messageText: mW.next ? mW : mW.messageText,
-           relatedInformation: EW,
-           canonicalHead: mW.canonicalHead
+       get isAnonymous() {
+         return (8 & this.flags) > 0
+       }
+       is(CC) {
+         if ("string" == typeof CC) {
+           if (this.name == CC) return !0;
+           let DC = this.prop(AC.group);
+           return !!DC && DC.indexOf(CC) > -1
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12738-L12747` → after: `L13901-L13909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13901-L13909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13901-L13909) · [Before (L12738-L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12738-L12747)

```diff
- 
-       function hb(WW, iW, OW) {
-         return {
-           file: WW,
-           start: 0,
-           length: 0,
-           code: iW.code,
-           category: iW.category,
-           messageText: iW.next ? iW : iW.messageText,
-           relatedInformation: OW
+       static match(CC) {
+         let DC = Object.create(null);
+         for (let lC in CC)
+           for (let oC of lC.split(" ")) DC[oC] = CC[lC];
+         return CC => {
+           for (let lC = CC.prop(AC.group), oC = -1; oC < (lC ? lC.length : 0); oC++) {
+             let aC = DC[oC < 0 ? CC.name : lC[oC]];
+             if (aC) return aC
+           }
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12750-L12757` → after: `L13912-L13918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13912-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13912-L13918) · [Before (L12750-L12757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12750-L12757)

```diff
- 
-       function Hb(WW) {
-         return "string" === typeof WW.messageText ? {
-           code: WW.code,
-           category: WW.category,
-           messageText: WW.messageText,
-           next: WW.next
-         } : WW.messageText
+     }
+     vC.none = new vC("", Object.create(null), 0, 8);
+     class bC {
+       constructor(CC) {
+         this.types = CC;
+         for (let DC = 0; DC < CC.length; DC++)
+           if (CC[DC].id != DC) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12759-L12767` → after: `L13920-L13934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13920-L13934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13920-L13934) · [Before (L12759-L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12759-L12767)

```diff
- 
-       function nb(WW, iW, OW) {
-         return {
-           file: WW,
-           start: iW.pos,
-           length: iW.end - iW.pos,
-           code: OW.code,
-           category: OW.category,
-           messageText: OW.message
+       extend() {
+         let CC = [];
+         for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
+         for (let aC of this.types) {
+           let DC = null;
+           for (let CC of lC) {
+             let lC = CC(aC);
+             if (lC) {
+               DC || (DC = Object.assign({}, aC.props));
+               let CC = lC[1],
+                 oC = lC[0];
+               oC.combine && oC.id in DC && (CC = oC.combine(DC[oC.id], CC)), DC[oC.id] = CC
+             }
+           }
+           CC.push(DC ? new vC(aC.name, DC, aC.id, aC.flags) : aC)
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12770-L12775` → after: `L13938-L13949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13938-L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13938-L13949) · [Before (L12770-L12775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12770-L12775)

```diff
- 
-       function ub(WW) {
-         for (var iW = arguments.length, OW = new Array(iW > 1 ? iW - 1 : 0), mW = 1; mW < iW; mW++) OW[mW - 1] = arguments[mW];
-         return {
-           code: WW.code,
-           messageText: QY(WW, ...OW)
+     }
+     const cC = new WeakMap,
+       hC = new WeakMap;
+     var kC;
+     ! function(CC) {
+       CC[CC.ExcludeBuffers = 1] = "ExcludeBuffers", CC[CC.IncludeAnonymous = 2] = "IncludeAnonymous", CC[CC.IgnoreMounts = 4] = "IgnoreMounts", CC[CC.IgnoreOverlays = 8] = "IgnoreOverlays", CC[CC.EnterBracketed = 16] = "EnterBracketed"
+     }(kC || (kC = {}));
+     class QC {
+       constructor(CC, DC, lC, oC, aC) {
+         if (this.type = CC, this.children = DC, this.positions = lC, this.length = oC, this.props = null, aC && aC.length) {
+           this.props = Object.create(null);
+           for (let [CC, DC] of aC) this.props["number" == typeof CC ? CC : CC.id] = DC
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12778-L12782` → after: `L13952-L13960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13952-L13960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13952-L13960) · [Before (L12778-L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12778-L12782)

```diff
- 
-       function ob(WW, iW) {
-         const OW = Dc(WW.languageVersion, !0, WW.languageVariant, WW.text, void 0, iW);
-         OW.scan();
-         return bw(OW.getTokenStart(), OW.getTokenEnd())
+       toString() {
+         let CC = KC.get(this);
+         if (CC && !CC.overlay) return CC.tree.toString();
+         let DC = "";
+         for (let lC of this.children) {
+           let CC = lC.toString();
+           CC && (DC && (DC += ","), DC += CC)
+         }
+         return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (DC.length ? "(" + DC + ")" : "") : DC
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12784-L12787` → after: `L13962-L13964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13962-L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13962-L13964) · [Before (L12784-L12787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12784-L12787)

```diff
- 
-       function db(WW, iW) {
-         const OW = Dc(WW.languageVersion, !0, WW.languageVariant, WW.text, void 0, iW);
-         return OW.scan(), OW.getToken()
+       cursor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return new BC(this.topNode, CC)
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12789-L12825` → after: `L13966-L13997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13966-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13966-L13997) · [Before (L12789-L12825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12789-L12825)

```diff
- 
-       function eb(WW, iW) {
-         let OW = iW;
-         switch (iW.kind) {
-           case 308: {
-             const iW = Uc(WW.text, 0, !1);
-             return iW === WW.text.length ? Aw(0, 0) : ob(WW, iW)
-           }
-           case 261:
-           case 209:
-           case 264:
-           case 232:
-           case 265:
-           case 268:
-           case 267:
-           case 307:
- ... (21 more removed lines; see GitHub link above)
+       cursorAt(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = cC.get(this) || this.topNode,
+           oC = new BC(lC);
+         return oC.moveTo(CC, DC), cC.set(this, oC._tree), oC
+       }
+       get topNode() {
+         return new EC(this, 0, 0, null)
+       }
+       resolve(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = XC(cC.get(this) || this.topNode, CC, DC, !1);
+         return cC.set(this, lC), lC
+       }
+       resolveInner(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+ ... (16 more added lines; see GitHub link above)
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12827-L12845` → after: `L13999-L14017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R13999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L13999-L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L13999-L14017) · [Before (L12827-L12845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12827-L12845)

```diff
-               return bw(OW, iW.end)
-             }(WW, iW);
-           case 297:
-           case 298:
-             return bw(Uc(WW.text, iW.pos), iW.statements.length > 0 ? iW.statements[0].pos : iW.end);
-           case 254:
-           case 230:
-             return ob(WW, Uc(WW.text, iW.pos));
-           case 239:
-             return ob(WW, Uc(WW.text, iW.expression.end));
-           case 351:
-             return ob(WW, Uc(WW.text, iW.tagName.pos));
-           case 177: {
-             const OW = iW,
-               mW = Uc(WW.text, OW.pos),
-               EW = Dc(WW.languageVersion, !0, WW.languageVariant, WW.text, void 0, mW);
- ... (3 more removed lines; see GitHub link above)
+             } return aC ? jC(aC) : oC
+         }(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
+       }
+       iterate(CC) {
+         let {
+           enter: DC,
+           leave: lC,
+           from: oC = 0,
+           to: aC = this.length
+         } = CC, PC = CC.mode || 0, AC = (PC & kC.IncludeAnonymous) > 0;
+         for (let KC = this.cursor(PC | kC.IncludeAnonymous);;) {
+           let CC = !1;
+           if (KC.from <= aC && KC.to >= oC && (!AC && KC.type.isAnonymous || !1 !== DC(KC))) {
+             if (KC.firstChild()) continue;
+             CC = !0
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12854-L12856` → after: `L14021-L14022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14021-L14022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14021-L14022) · [Before (L12854-L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12854-L12856)

```diff
- 
-       function vb(WW) {
-         return 308 === WW.kind && !gb(WW)
+       prop(CC) {
+         return CC.perNode ? this.props ? this.props[CC.id] : void 0 : this.type.prop(CC)
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12858-L12860` → after: `L14024-L14028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14024-L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14024-L14028) · [Before (L12858-L12860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12858-L12860)

```diff
- 
-       function gb(WW) {
-         return void 0 !== (WW.externalModuleIndicator || WW.commonJsModuleIndicator)
+       get propValues() {
+         let CC = [];
+         if (this.props)
+           for (let DC in this.props) CC.push([+DC, this.props[DC]]);
+         return CC
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12862-L12864` → after: `L14030-L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14030-L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14030-L14032) · [Before (L12862-L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12862-L12864)

```diff
- 
-       function Db(WW) {
-         return 6 === WW.scriptKind
+       balance() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return this.children.length <= 8 ? this : TC(vC.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((CC, DC, lC) => new QC(this.type, CC, DC, lC, this.propValues)), CC.makeTree || ((CC, DC, lC) => new QC(vC.none, CC, DC, lC)))
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12867-L12869` → after: `L14045-L14084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14045-L14084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14045-L14084) · [Before (L12867-L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12867-L12869)

```diff
-       function Vb(WW) {
-         return !!(4096 & hw(WW))
-       }
+           function kC(CC, DC, lC, oC, AC, QC) {
+             let {
+               id: rC,
+               start: wC,
+               end: uC,
+               size: jC
+             } = vC, SC = hC, BC = cC;
+             if (jC < 0) {
+               if (vC.next(), -1 == jC) {
+                 let DC = KC[rC];
+                 return lC.push(DC), void oC.push(wC - CC)
+               }
+               if (-3 == jC) return void(cC = rC);
+               if (-4 == jC) return void(hC = rC);
+               throw new RangeError(`Unrecognized record size: ${jC}`)
+             }
+ ... (24 more added lines; see GitHub link above)
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12871-L12873` → after: `L14086-L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14086-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14086-L14109) · [Before (L12871-L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12871-L12873)

```diff
-       function pb(WW) {
-         return !(!(8 & hw(WW)) || Sw(WW, WW.parent))
-       }
+           function iC(CC, DC, lC, oC) {
+             let AC = [],
+               KC = 0,
+               LC = -1;
+             for (; vC.pos > DC;) {
+               let {
+                 id: CC,
+                 start: DC,
+                 end: lC,
+                 size: oC
+               } = vC;
+               if (oC > 4) vC.next();
+               else {
+                 if (LC > -1 && DC < LC) break;
+                 LC < 0 && (LC = lC - PC), AC.push(CC, DC, lC), KC++, vC.next()
+               }
+ ... (8 more added lines; see GitHub link above)
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12875-L12877` → after: `L14111-L14121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14111-L14121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14111-L14121) · [Before (L12875-L12877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12875-L12877)

```diff
-       function fb(WW) {
-         return 6 === (7 & nw(WW))
-       }
+           function XC(CC, DC) {
+             return (lC, oC, aC) => {
+               let PC, KC, LC = 0,
+                 vC = lC.length - 1;
+               if (vC >= 0 && (PC = lC[vC]) instanceof QC) {
+                 if (!vC && PC.type == CC && PC.length == aC) return PC;
+                 (KC = PC.prop(AC.lookAhead)) && (LC = oC[vC] + PC.length + KC)
+               }
+               return EC(CC, lC, oC, aC, LC, DC)
+             }
+           }
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12879-L12881` → after: `L14123-L14128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14123-L14128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14123-L14128) · [Before (L12879-L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12879-L12881)

```diff
-       function Cb(WW) {
-         return 4 === (7 & nw(WW))
-       }
+           function RC(CC, DC, lC, oC, PC, AC, KC, LC, vC) {
+             let bC = [],
+               cC = [];
+             for (; CC.length > oC;) bC.push(CC.pop()), cC.push(DC.pop() + lC - PC);
+             CC.push(EC(aC.types[KC], bC, cC, AC - PC, LC - AC, vC)), DC.push(PC - lC)
+           }
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12883-L12885` → after: `L14130-L14140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14130-L14140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14130-L14140) · [Before (L12883-L12885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12883-L12885)

```diff
-       function Xb(WW) {
-         return 2 === (7 & nw(WW))
-       }
+           function EC(CC, DC, lC, oC, aC, PC, KC) {
+             if (PC) {
+               let CC = [AC.contextHash, PC];
+               KC = KC ? [CC].concat(KC) : [CC]
+             }
+             if (aC > 25) {
+               let CC = [AC.lookAhead, aC];
+               KC = KC ? [CC].concat(KC) : [CC]
+             }
+             return new QC(CC, DC, lC, oC, KC)
+           }
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12887-L12890` → after: `L14142-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14142-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14142-L14173) · [Before (L12887-L12890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12887-L12890)

```diff
-       function Bb(WW) {
-         const iW = 7 & nw(WW);
-         return 2 === iW || 4 === iW || 6 === iW
-       }
+           function xC(CC, DC) {
+             let lC = vC.fork(),
+               oC = 0,
+               aC = 0,
+               AC = 0,
+               KC = lC.end - PC,
+               bC = {
+                 size: 0,
+                 start: 0,
+                 skip: 0
+               };
+             CC: for (let PC = lC.pos - CC; lC.pos > PC;) {
+               let CC = lC.size;
+               if (lC.id == DC && CC >= 0) {
+                 bC.size = oC, bC.start = aC, bC.skip = AC, AC += 4, oC += 4, lC.next();
+                 continue
+ ... (16 more added lines; see GitHub link above)
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12892-L12893` → after: `L14175-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14175-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14175-L14197) · [Before (L12892-L12893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12892-L12893)

```diff
-       function qb(WW) {
-         return 1 === (7 & nw(WW))
+           function nC(CC, DC, lC) {
+             let {
+               id: oC,
+               start: aC,
+               end: PC,
+               size: AC
+             } = vC;
+             if (vC.next(), AC >= 0 && oC < LC) {
+               let KC = lC;
+               if (AC > 4) {
+                 let oC = vC.pos - (AC - 4);
+                 for (; vC.pos > oC;) lC = nC(CC, DC, lC)
+               }
+               DC[--lC] = KC, DC[--lC] = PC - CC, DC[--lC] = aC - CC, DC[--lC] = oC
+             } else - 3 == AC ? cC = oC : -4 == AC && (hC = oC);
+             return lC
+ ... (7 more added lines; see GitHub link above)
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12895-L12897` → after: `L14199-L14203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14199-L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14199-L14203) · [Before (L12895-L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12895-L12897)

```diff
- 
-       function Rb(WW) {
-         return 214 === WW.kind && 108 === WW.expression.kind
+     }
+     QC.empty = new QC(vC.none, [], [], 0);
+     class rC {
+       constructor(CC, DC) {
+         this.buffer = CC, this.index = DC
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12899-L12903` → after: `L14205-L14206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14205-L14206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14205-L14206) · [Before (L12899-L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12899-L12903)

```diff
- 
-       function Gb(WW) {
-         if (214 !== WW.kind) return !1;
-         const iW = WW.expression;
-         return 102 === iW.kind || wd(iW) && 102 === iW.keywordToken && "defer" === iW.name.escapedText
+       get id() {
+         return this.buffer[this.index - 4]
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12905-L12907` → after: `L14208-L14209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14208-L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14208-L14209) · [Before (L12905-L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12905-L12907)

```diff
- 
-       function Ib(WW) {
-         return wd(WW) && 102 === WW.keywordToken && "meta" === WW.name.escapedText
+       get start() {
+         return this.buffer[this.index - 3]
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12909-L12911` → after: `L14211-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14211-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14211-L14212) · [Before (L12909-L12911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12909-L12911)

```diff
- 
-       function ab(WW) {
-         return To(WW) && yo(WW.argument) && Lu(WW.argument.literal)
+       get end() {
+         return this.buffer[this.index - 2]
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12913-L12915` → after: `L14214-L14215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14214-L14215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14214-L14215) · [Before (L12913-L12915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12913-L12915)

```diff
- 
-       function rb(WW) {
-         return 245 === WW.kind && 11 === WW.expression.kind
+       get size() {
+         return this.buffer[this.index - 1]
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12917-L12919` → after: `L14217-L14218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14217-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14217-L14218) · [Before (L12917-L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12917-L12919)

```diff
- 
-       function zb(WW) {
-         return !!(2097152 & eA(WW))
+       get pos() {
+         return this.index
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12921-L12923` → after: `L14220-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14220-L14221) · [Before (L12921-L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12921-L12923)

```diff
- 
-       function Fb(WW) {
-         return zb(WW) && Dd(WW)
+       next() {
+         this.index -= 4
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12925-L12927` → after: `L14223-L14224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14223-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14223-L14224) · [Before (L12925-L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12925-L12927)

```diff
- 
-       function Qb(WW) {
-         return yu(WW.name) && !WW.initializer
+       fork() {
+         return new rC(this.buffer, this.index)
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12929-L12931` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14226-L14229) · [Before (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12929-L12931)

```diff
- 
-       function Wj(WW) {
-         return zb(WW) && jd(WW) && sW(WW.declarationList.declarations, Qb)
+     }
+     class yC {
+       constructor(CC, DC, lC) {
+         this.buffer = CC, this.length = DC, this.set = lC
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12933-L12935` → after: `L14231-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14231-L14232) · [Before (L12933-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12933-L12935)

```diff
- 
-       function ij(WW, iW) {
-         return 12 !== WW.kind ? uc(iW.text, WW.pos) : void 0
+       get type() {
+         return vC.none
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L12937-L13010` → after: `L14234-L14247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14234-L14247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14234-L14247) · [Before (L12937-L13010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L12937-L13010)

```diff
- 
-       function Oj(WW, iW) {
-         return hW(170 === WW.kind || 169 === WW.kind || 219 === WW.kind || 220 === WW.kind || 218 === WW.kind || 261 === WW.kind || 282 === WW.kind ? rW(oc(iW, WW.pos), uc(iW, WW.pos)) : uc(iW, WW.pos), (OW => OW.end <= WW.end && 42 === iW.charCodeAt(OW.pos + 1) && 42 === iW.char … [truncated]
-       }
-       var mj = /^\/\/\/\s*<reference\s+path\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         Ej = /^\/\/\/\s*<reference\s+types\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         Nj = /^\/\/\/\s*<reference\s+lib\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         Pj = /^\/\/\/\s*<amd-dependency\s+path\s*=\s*(?:'[^']*'|"[^"]*").*?\/>/,
-         Lj = /^\/\/\/\s*<amd-module\s+(?:\S.*?)??\/>/,
-         cj = /^\/\/\/\s*<reference\s+no-default-lib\s*=\s*(?:'[^']*'|"[^"]*")\s*\/>/;
- 
-       function wj(WW) {
-         if (183 <= WW.kind && WW.kind <= 206) return !0;
-         switch (WW.kind) {
-           case 133:
-           case 159:
- ... (58 more removed lines; see GitHub link above)
+       toString() {
+         let CC = [];
+         for (let DC = 0; DC < this.buffer.length;) CC.push(this.childString(DC)), DC = this.buffer[DC + 3];
+         return CC.join(",")
+       }
+       childString(CC) {
+         let DC = this.buffer[CC],
+           lC = this.buffer[CC + 3],
+           oC = this.set.types[DC],
+           aC = oC.name;
+         if (/\W/.test(aC) && !oC.isError && (aC = JSON.stringify(aC)), lC == (CC += 4)) return aC;
+         let PC = [];
+         for (; CC < lC;) PC.push(this.childString(CC)), CC = this.buffer[CC + 3];
+         return aC + "(" + PC.join(",") + ")"
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13012-L13014` → after: `L14249-L14254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14249-L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14249-L14254) · [Before (L13012-L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13012-L13014)

```diff
- 
-       function tj(WW) {
-         return Yv(WW.parent) || Ov(WW.parent) || ne(WW.parent) && !ES(WW)
+       findChild(CC, DC, lC, oC, aC) {
+         let {
+           buffer: PC
+         } = this, AC = -1;
+         for (let KC = CC; KC != DC && !(iC(aC, oC, PC[KC + 1], PC[KC + 2]) && (AC = KC, lC > 0)); KC = PC[KC + 3]);
+         return AC
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13016-L13039` → after: `L14256-L14282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14256-L14282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14256-L14282) · [Before (L13016-L13039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13016-L13039)

```diff
- 
-       function Zj(WW, iW) {
-         return function WW(OW) {
-           switch (OW.kind) {
-             case 254:
-               return iW(OW);
-             case 270:
-             case 242:
-             case 246:
-             case 247:
-             case 248:
-             case 249:
-             case 250:
-             case 251:
-             case 255:
-             case 256:
- ... (8 more removed lines; see GitHub link above)
+       slice(CC, DC, lC) {
+         let oC = this.buffer,
+           aC = new Uint16Array(DC - CC),
+           PC = 0;
+         for (let AC = CC, KC = 0; AC < DC;) {
+           aC[KC++] = oC[AC++], aC[KC++] = oC[AC++] - lC;
+           let DC = aC[KC++] = oC[AC++] - lC;
+           aC[KC++] = oC[AC++] - CC, PC = Math.max(PC, DC)
+         }
+         return new yC(aC, PC, this.set)
+       }
+     }
+ 
+     function iC(CC, DC, lC, oC) {
+       switch (CC) {
+         case -2:
+ ... (11 more added lines; see GitHub link above)
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13042-L13059` → after: `L14286-L14290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14286-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14286-L14290) · [Before (L13042-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13042-L13059)

```diff
-       function xj(WW, iW) {
-         return function WW(OW) {
-           switch (OW.kind) {
-             case 230:
-               iW(OW);
-               const mW = OW.expression;
-               return void(mW && WW(mW));
-             case 267:
-             case 265:
-             case 268:
-             case 266:
-               return;
-             default:
-               if (oZ(OW)) {
-                 if (OW.name && 168 === OW.name.kind) return void WW(OW.name.expression)
-               } else wj(OW) || eD(OW, WW)
- ... (2 more removed lines; see GitHub link above)
+     function XC(CC, DC, lC, oC) {
+       for (var aC; CC.from == CC.to || (lC < 1 ? CC.from >= DC : CC.from > DC) || (lC > -1 ? CC.to <= DC : CC.to < DC);) {
+         let DC = !oC && CC instanceof EC && CC.index < 0 ? null : CC.parent;
+         if (!DC) return CC;
+         CC = DC
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13061-L13063` → after: `L14292-L14298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14292-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14292-L14298) · [Before (L13061-L13063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13061-L13063)

```diff
- 
-       function lj(WW) {
-         return WW && 189 === WW.kind ? WW.elementType : WW && 184 === WW.kind ? Yi(WW.typeArguments) : void 0
+       let PC = oC ? 0 : kC.IgnoreOverlays;
+       if (oC)
+         for (let AC = CC, KC = AC.parent; KC; AC = KC, KC = AC.parent) AC instanceof EC && AC.index < 0 && (null === (aC = KC.enter(DC, lC, PC)) || void 0 === aC ? void 0 : aC.from) != AC.from && (CC = KC);
+       for (;;) {
+         let oC = CC.enter(DC, lC, PC);
+         if (!oC) return CC;
+         CC = oC
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13065-L13075` → after: `L14300-L14303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14300-L14303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14300-L14303) · [Before (L13065-L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13065-L13075)

```diff
- 
-       function Aj(WW) {
-         switch (WW.kind) {
-           case 265:
-           case 264:
-           case 232:
-           case 188:
-             return WW.members;
-           case 211:
-             return WW.properties
-         }
+     }
+     class RC {
+       cursor() {
+         return new BC(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13077-L13090` → after: `L14305-L14307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14305-L14307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14305-L14307) · [Before (L13077-L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13077-L13090)

```diff
- 
-       function bj(WW) {
-         if (WW) switch (WW.kind) {
-           case 209:
-           case 307:
-           case 170:
-           case 304:
-           case 173:
-           case 172:
-           case 305:
-           case 261:
-             return !0
-         }
-         return !1
+       getChild(CC) {
+         let DC = xC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
+         return DC.length ? DC[0] : null
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13092-L13094` → after: `L14309-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14309-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14309-L14310) · [Before (L13092-L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13092-L13094)

```diff
- 
-       function jj(WW) {
-         return 262 === WW.parent.kind && 244 === WW.parent.parent.kind
+       getChildren(CC) {
+         return xC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13096-L13098` → after: `L14312-L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14312-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14312-L14313) · [Before (L13096-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13096-L13098)

```diff
- 
-       function Uj(WW) {
-         return !!bU(WW) && (eo(WW.parent) && zo(WW.parent.parent) && 2 === CU(WW.parent.parent) || kj(WW.parent))
+       resolve(CC) {
+         return XC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13100-L13102` → after: `L14315-L14316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14315-L14316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14315-L14316) · [Before (L13100-L13102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13100-L13102)

```diff
- 
-       function kj(WW) {
-         return !!bU(WW) && (zo(WW) && 1 === CU(WW))
+       resolveInner(CC) {
+         return XC(this, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13104-L13106` → after: `L14318-L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14318-L14319) · [Before (L13104-L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13104-L13106)

```diff
- 
-       function sj(WW) {
-         return (vd(WW) ? Xb(WW) && yu(WW.name) && jj(WW) : Gu(WW) ? oK(WW) && JK(WW) : Ru(WW) && oK(WW)) || kj(WW)
+       matchContext(CC) {
+         return nC(this.parent, CC)
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13108-L13118` → after: `L14321-L14327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14321-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14321-L14327) · [Before (L13108-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13108-L13118)

```diff
- 
-       function Mj(WW) {
-         switch (WW.kind) {
-           case 175:
-           case 174:
-           case 177:
-           case 178:
-           case 179:
-           case 263:
-           case 219:
-             return !0
+       enterUnfinishedNodesBefore(CC) {
+         let DC = this.childBefore(CC),
+           lC = this;
+         for (; DC;) {
+           let CC = DC.lastChild;
+           if (!CC || CC.to != DC.to) break;
+           CC.type.isError && CC.from == CC.to ? (lC = DC, DC = CC.prevSibling) : DC = CC
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13120` → after: `L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14329) · [Before (L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13120)

```diff
-         return !1
+         return lC
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13122-L13127` → after: `L14331-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14331-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14331-L14332) · [Before (L13122-L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13122-L13127)

```diff
- 
-       function Kj(WW, iW) {
-         for (;;) {
-           if (iW && iW(WW), 257 !== WW.statement.kind) return WW.statement;
-           WW = WW.statement
-         }
+       get node() {
+         return this
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13129-L13131` → after: `L14334-L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14334-L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14334-L14335) · [Before (L13129-L13131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13129-L13131)

```diff
- 
-       function Sj(WW) {
-         return WW && 242 === WW.kind && oZ(WW.parent)
+       get next() {
+         return this.parent
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13133-L13135` → after: `L14337-L14340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14337-L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14337-L14340) · [Before (L13133-L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13133-L13135)

```diff
- 
-       function Yj(WW) {
-         return WW && 175 === WW.kind && 211 === WW.parent.kind
+     }
+     class EC extends RC {
+       constructor(CC, DC, lC, oC) {
+         super(), this._tree = CC, this.from = DC, this.index = lC, this._parent = oC
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13137-L13143` → after: `L14342-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14342-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14342-L14343) · [Before (L13137-L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13137-L13143)

```diff
- 
-       function yj(WW) {
-         return (175 === WW.kind || 178 === WW.kind || 179 === WW.kind) && (211 === WW.parent.kind || 232 === WW.parent.kind)
-       }
- 
-       function Tj(WW) {
-         return WW && 1 === WW.kind
+       get type() {
+         return this._tree.type
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13145-L13147` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14345-L14346) · [Before (L13145-L13147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13145-L13147)

```diff
- 
-       function Jj(WW) {
-         return WW && 0 === WW.kind
+       get name() {
+         return this._tree.type.name
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13149-L13155` → after: `L14348-L14349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14348-L14349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14348-L14349) · [Before (L13149-L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13149-L13155)

```diff
- 
-       function hj(WW, iW, OW, mW) {
-         return xW(null == WW ? void 0 : WW.properties, (WW => {
-           if (!oe(WW)) return;
-           const EW = Ub(WW.name);
-           return iW === EW || mW && mW === EW ? OW(WW) : void 0
-         }))
+       get to() {
+         return this.from + this._tree.length
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13157-L13160` → after: `L14351-L14373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14351-L14373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14351-L14373) · [Before (L13157-L13160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13157-L13160)

```diff
- 
-       function Hj(WW) {
-         if (WW && WW.statements.length) {
-           return cO(WW.statements[0].expression, eo)
+       nextChild(CC, DC, lC, oC) {
+         let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         for (let PC = this;;) {
+           for (let {
+               children: AC,
+               positions: LC
+             } = PC._tree, vC = DC > 0 ? AC.length : -1; CC != vC; CC += DC) {
+             let vC, bC = AC[CC],
+               cC = LC[CC] + PC.from;
+             if (aC & kC.EnterBracketed && bC instanceof QC && (vC = KC.get(bC)) && !vC.overlay && vC.bracketed && lC >= cC && lC <= cC + bC.length || iC(oC, lC, cC, cC + bC.length))
+               if (bC instanceof yC) {
+                 if (aC & kC.ExcludeBuffers) continue;
+                 let AC = bC.findChild(0, bC.buffer.length, DC, lC - cC, oC);
+                 if (AC > -1) return new uC(new wC(PC, bC, CC, cC), null, AC)
+               } else if (aC & kC.IncludeAnonymous || !bC.type.isAnonymous || sC(bC)) {
+               let AC;
+ ... (7 more added lines; see GitHub link above)
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13163-L13165` → after: `L14376-L14377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14376-L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14376-L14377) · [Before (L13163-L13165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13163-L13165)

```diff
- 
-       function nj(WW, iW, OW) {
-         return uj(WW, iW, (WW => oo(WW.initializer) ? MW(WW.initializer.elements, (WW => Lu(WW) && WW.text === OW)) : void 0))
+       get firstChild() {
+         return this.nextChild(0, 1, 0, 4)
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13167-L13169` → after: `L14379-L14380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14379-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14379-L14380) · [Before (L13167-L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13167-L13169)

```diff
- 
-       function uj(WW, iW, OW) {
-         return hj(Hj(WW), iW, OW)
+       get lastChild() {
+         return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13171-L13173` → after: `L14382-L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14382-L14383) · [Before (L13171-L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13171-L13173)

```diff
- 
-       function oj(WW) {
-         return vw(WW.parent, oZ)
+       childAfter(CC) {
+         return this.nextChild(0, 1, CC, 2)
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13175-L13177` → after: `L14385-L14386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14385-L14386) · [Before (L13175-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13175-L13177)

```diff
- 
-       function dj(WW) {
-         return vw(WW.parent, eZ)
+       childBefore(CC) {
+         return this.nextChild(this._tree.children.length - 1, -1, CC, -2)
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13179-L13181` → after: `L14388-L14389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14388-L14389) · [Before (L13179-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13179-L13181)

```diff
- 
-       function ej(WW) {
-         return vw(WW.parent, fZ)
+       prop(CC) {
+         return this._tree.prop(CC)
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13183-L13185` → after: `L14391-L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14391-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14391-L14403) · [Before (L13183-L13185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13183-L13185)

```diff
- 
-       function vj(WW) {
-         return vw(WW.parent, (WW => fZ(WW) || oZ(WW) ? "quit" : ru(WW)))
+       enter(CC, DC) {
+         let lC, oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (!(oC & kC.IgnoreOverlays) && (lC = KC.get(this._tree)) && lC.overlay) {
+           let aC = CC - this.from,
+             PC = oC & kC.EnterBracketed && lC.bracketed;
+           for (let {
+               from: CC,
+               to: oC
+             }
+             of lC.overlay)
+             if ((DC > 0 || PC ? CC <= aC : CC < aC) && (DC < 0 || PC ? oC >= aC : oC > aC)) return new EC(lC.tree, lC.overlay[0].from + this.from, -1, this)
+         }
+         return this.nextChild(0, 1, CC, DC, oC)
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13187-L13189` → after: `L14405-L14408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14405-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14405-L14408) · [Before (L13187-L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13187-L13189)

```diff
- 
-       function gj(WW) {
-         return vw(WW.parent, dZ)
+       nextSignificantParent() {
+         let CC = this;
+         for (; CC.type.isAnonymous && CC._parent;) CC = CC._parent;
+         return CC
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13191-L13194` → after: `L14410-L14411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14410-L14411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14410-L14411) · [Before (L13191-L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13191-L13194)

```diff
- 
-       function Dj(WW) {
-         const iW = vw(WW.parent, (WW => fZ(WW) ? "quit" : qu(WW)));
-         return iW && fZ(iW.parent) ? ej(iW.parent) : ej(iW ?? WW)
+       get parent() {
+         return this._parent ? this._parent.nextSignificantParent() : null
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13196-L13228` → after: `L14413-L14414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14413-L14414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14413-L14414) · [Before (L13196-L13228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13196-L13228)

```diff
- 
-       function Vj(WW, iW, OW) {
-         for (sm.assert(308 !== WW.kind);;) {
-           if (!(WW = WW.parent)) return sm.fail();
-           switch (WW.kind) {
-             case 168:
-               if (OW && fZ(WW.parent.parent)) return WW;
-               WW = WW.parent.parent;
-               break;
-             case 171:
-               170 === WW.parent.kind && pZ(WW.parent.parent) ? WW = WW.parent.parent : pZ(WW.parent) && (WW = WW.parent);
-               break;
-             case 220:
-               if (!iW) continue;
-             case 263:
-             case 219:
- ... (17 more removed lines; see GitHub link above)
+       get nextSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13230-L13250` → after: `L14416-L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14416-L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14416-L14417) · [Before (L13230-L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13230-L13250)

```diff
- 
-       function pj(WW) {
-         switch (WW.kind) {
-           case 220:
-           case 263:
-           case 219:
-           case 173:
-             return !0;
-           case 242:
-             switch (WW.parent.kind) {
-               case 177:
-               case 175:
-               case 178:
-               case 179:
-                 return !0;
-               default:
- ... (5 more removed lines; see GitHub link above)
+       get prevSibling() {
+         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13252-L13255` → after: `L14419-L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14419-L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14419-L14420) · [Before (L13252-L13255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13252-L13255)

```diff
- 
-       function fj(WW) {
-         yu(WW) && (Vd(WW.parent) || Dd(WW.parent)) && WW.parent.name === WW && (WW = WW.parent);
-         return ge(Vj(WW, !0, !1))
+       get tree() {
+         return this._tree
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13257-L13265` → after: `L14422-L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14422-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14422-L14423) · [Before (L13257-L13265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13257-L13265)

```diff
- 
-       function Cj(WW) {
-         const iW = Vj(WW, !1, !1);
-         if (iW) switch (iW.kind) {
-           case 177:
-           case 263:
-           case 219:
-             return iW
-         }
+       toTree() {
+         return this._tree
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13267-L13291` → after: `L14425-L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14425-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14425-L14426) · [Before (L13267-L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13267-L13291)

```diff
- 
-       function Xj(WW, iW) {
-         for (;;) {
-           if (!(WW = WW.parent)) return;
-           switch (WW.kind) {
-             case 168:
-               WW = WW.parent;
-               break;
-             case 263:
-             case 219:
-             case 220:
-               if (!iW) continue;
-             case 173:
-             case 172:
-             case 175:
-             case 174:
- ... (9 more removed lines; see GitHub link above)
+       toString() {
+         return this._tree.toString()
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13294-L13299` → after: `L14430-L14449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14430-L14449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14430-L14449) · [Before (L13294-L13299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13294-L13299)

```diff
-       function Bj(WW) {
-         if (219 === WW.kind || 220 === WW.kind) {
-           let iW = WW,
-             OW = WW.parent;
-           for (; 218 === OW.kind;) iW = OW, OW = OW.parent;
-           if (214 === OW.kind && OW.expression === iW) return OW
+     function xC(CC, DC, lC, oC) {
+       let aC = CC.cursor(),
+         PC = [];
+       if (!aC.firstChild()) return PC;
+       if (null != lC)
+         for (let AC = !1; !AC;)
+           if (AC = aC.type.is(lC), !aC.nextSibling()) return PC;
+       for (;;) {
+         if (null != oC && aC.type.is(oC)) return PC;
+         if (aC.type.is(DC) && PC.push(aC.node), !aC.nextSibling()) return null == oC ? PC : []
+       }
+     }
+ 
+     function nC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC.length - 1;
+       for (let oC = CC; lC >= 0; oC = oC.parent) {
+ ... (4 more added lines; see GitHub link above)
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13302-L13305` → after: `L14452-L14456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14452-L14456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14452-L14456) · [Before (L13302-L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13302-L13305)

```diff
- 
-       function qj(WW) {
-         const iW = WW.kind;
-         return (212 === iW || 213 === iW) && 108 === WW.expression.kind
+       return !0
+     }
+     class wC {
+       constructor(CC, DC, lC, oC) {
+         this.parent = CC, this.buffer = DC, this.index = lC, this.start = oC
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13307-L13310` → after: `L14458-L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14458-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14458-L14461) · [Before (L13307-L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13307-L13310)

```diff
- 
-       function Rj(WW) {
-         const iW = WW.kind;
-         return (212 === iW || 213 === iW) && 110 === WW.expression.kind
+     }
+     class uC extends RC {
+       get name() {
+         return this.type.name
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13312-L13315` → after: `L14463-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14463-L14464) · [Before (L13312-L13315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13312-L13315)

```diff
- 
-       function Gj(WW) {
-         var iW;
-         return !!WW && vd(WW) && 110 === (null == (iW = WW.initializer) ? void 0 : iW.kind)
+       get from() {
+         return this.context.start + this.context.buffer.buffer[this.index + 1]
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13317-L13319` → after: `L14466-L14467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14466-L14467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14466-L14467) · [Before (L13317-L13319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13317-L13319)

```diff
- 
-       function Ij(WW) {
-         return !!WW && (de(WW) || oe(WW)) && zo(WW.parent.parent) && 64 === WW.parent.parent.operatorToken.kind && 110 === WW.parent.parent.right.kind
+       get to() {
+         return this.context.start + this.context.buffer.buffer[this.index + 2]
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13321-L13331` → after: `L14469-L14470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14469-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14469-L14470) · [Before (L13321-L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13321-L13331)

```diff
- 
-       function aj(WW) {
-         switch (WW.kind) {
-           case 184:
-             return WW.typeName;
-           case 234:
-             return NS(WW.expression) ? WW.expression : void 0;
-           case 80:
-           case 167:
-             return WW
-         }
+       constructor(CC, DC, lC) {
+         super(), this.context = CC, this._parent = DC, this.index = lC, this.type = CC.buffer.set.types[CC.buffer.buffer[lC]]
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13333-L13347` → after: `L14472-L14476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14472-L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14472-L14476) · [Before (L13333-L13347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13333-L13347)

```diff
- 
-       function rj(WW) {
-         switch (WW.kind) {
-           case 216:
-             return WW.tag;
-           case 287:
-           case 286:
-             return WW.tagName;
-           case 227:
-             return WW.right;
-           case 290:
-             return WW;
-           default:
-             return WW.expression
-         }
+       child(CC, DC, lC) {
+         let {
+           buffer: oC
+         } = this.context, aC = oC.findChild(this.index + 4, oC.buffer[this.index + 3], CC, DC - this.context.start, lC);
+         return aC < 0 ? null : new uC(this.context, this, aC)
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13349-L13366` → after: `L14478-L14479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14478-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14478-L14479) · [Before (L13349-L13366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13349-L13366)

```diff
- 
-       function zj(WW, iW, OW, mW) {
-         if (WW && Iw(iW) && Tu(iW.name)) return !1;
-         switch (iW.kind) {
-           case 264:
-             return !0;
-           case 232:
-             return !WW;
-           case 173:
-             return void 0 !== OW && (WW ? Vd(OW) : fZ(OW) && !HK(iW) && !nK(iW));
-           case 178:
-           case 179:
-           case 175:
-             return void 0 !== iW.body && void 0 !== OW && (WW ? Vd(OW) : fZ(OW));
-           case 170:
-             return !!WW && (void 0 !== OW && void 0 !== OW.body && (177 === OW.kind || 175 === OW.kind || 179 === OW.kind) && mK(OW) !== iW && void 0 !== mW && 264 === mW.kind)
- ... (2 more removed lines; see GitHub link above)
+       get firstChild() {
+         return this.child(1, 0, 4)
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13368-L13370` → after: `L14481-L14482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14481-L14482) · [Before (L13368-L13370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13368-L13370)

```diff
- 
-       function Fj(WW, iW, OW, mW) {
-         return dK(iW) && zj(WW, iW, OW, mW)
+       get lastChild() {
+         return this.child(-1, 0, 4)
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13372-L13374` → after: `L14484-L14485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14484-L14485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14484-L14485) · [Before (L13372-L13374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13372-L13374)

```diff
- 
-       function Qj(WW, iW, OW, mW) {
-         return Fj(WW, iW, OW, mW) || WU(WW, iW, OW)
+       childAfter(CC) {
+         return this.child(1, CC, 2)
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13376-L13389` → after: `L14487-L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14487-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14487-L14488) · [Before (L13376-L13389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13376-L13389)

```diff
- 
-       function WU(WW, iW, OW) {
-         switch (iW.kind) {
-           case 264:
-             return IW(iW.members, (mW => Qj(WW, mW, iW, OW)));
-           case 232:
-             return !WW && IW(iW.members, (mW => Qj(WW, mW, iW, OW)));
-           case 175:
-           case 179:
-           case 177:
-             return IW(iW.parameters, (mW => Fj(WW, mW, iW, OW)));
-           default:
-             return !1
-         }
+       childBefore(CC) {
+         return this.child(-1, CC, -2)
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13391-L13395` → after: `L14490-L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14490-L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14490-L14491) · [Before (L13391-L13395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13391-L13395)

```diff
- 
-       function iU(WW, iW) {
-         if (Fj(WW, iW)) return !0;
-         const OW = WK(iW);
-         return !!OW && WU(WW, OW, iW)
+       prop(CC) {
+         return this.type.prop(CC)
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13397-L13413` → after: `L14493-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14493-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14493-L14498) · [Before (L13397-L13413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13397-L13413)

```diff
- 
-       function OU(WW, iW, OW) {
-         let mW;
-         if (CZ(iW)) {
-           const {
-             firstAccessor: WW,
-             secondAccessor: EW,
-             setAccessor: NW
-           } = wK(OW.members, iW), PW = dK(WW) ? WW : EW && dK(EW) ? EW : void 0;
-           if (!PW || iW !== PW) return !1;
-           mW = null == NW ? void 0 : NW.parameters
-         } else au(iW) && (mW = iW.parameters);
-         if (Fj(WW, iW, OW)) return !0;
-         if (mW)
-           for (const EW of mW)
-             if (!EK(EW) && Fj(WW, EW, iW, OW)) return !0;
- ... (1 more removed lines; see GitHub link above)
+       enter(CC, DC) {
+         if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & kC.ExcludeBuffers) return null;
+         let {
+           buffer: lC
+         } = this.context, oC = lC.findChild(this.index + 4, lC.buffer[this.index + 3], DC > 0 ? 1 : -1, CC - this.context.start, DC);
+         return oC < 0 ? null : new uC(this.context, this, oC)
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13415-L13426` → after: `L14500-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14500-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14500-L14501) · [Before (L13415-L13426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13415-L13426)

```diff
- 
-       function mU(WW) {
-         if (WW.textSourceNode) {
-           switch (WW.textSourceNode.kind) {
-             case 11:
-               return mU(WW.textSourceNode);
-             case 15:
-               return "" === WW.text
-           }
-           return !1
-         }
-         return "" === WW.text
+       get parent() {
+         return this._parent || this.context.parent.nextSignificantParent()
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13428-L13433` → after: `L14503-L14504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14503-L14504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14503-L14504) · [Before (L13428-L13433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13428-L13433)

```diff
- 
-       function EU(WW) {
-         const {
-           parent: iW
-         } = WW;
-         return (287 === iW.kind || 286 === iW.kind || 288 === iW.kind) && iW.tagName === WW
+       externalSibling(CC) {
+         return this._parent ? null : this.context.parent.nextChild(this.context.index + CC, CC, 0, 4)
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13435-L13496` → after: `L14506-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14506-L14510) · [Before (L13435-L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13435-L13496)

```diff
- 
-       function NU(WW) {
-         switch (WW.kind) {
-           case 108:
-           case 106:
-           case 112:
-           case 97:
-           case 14:
-           case 210:
-           case 211:
-           case 212:
-           case 213:
-           case 214:
-           case 215:
-           case 216:
-           case 235:
- ... (46 more removed lines; see GitHub link above)
+       get nextSibling() {
+         let {
+           buffer: CC
+         } = this.context, DC = CC.buffer[this.index + 3];
+         return DC < (this._parent ? CC.buffer[this._parent.index + 3] : CC.buffer.length) ? new uC(this.context, this._parent, DC) : this.externalSibling(1)
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13498-L13546` → after: `L14512-L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14512-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14512-L14516) · [Before (L13498-L13546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13498-L13546)

```diff
- 
-       function PU(WW) {
-         const {
-           parent: iW
-         } = WW;
-         switch (iW.kind) {
-           case 261:
-           case 170:
-           case 173:
-           case 172:
-           case 307:
-           case 304:
-           case 209:
-             return iW.initializer === WW;
-           case 245:
-           case 246:
- ... (33 more removed lines; see GitHub link above)
+       get prevSibling() {
+         let {
+           buffer: CC
+         } = this.context, DC = this._parent ? this._parent.index + 4 : 0;
+         return this.index == DC ? this.externalSibling(-1) : new uC(this.context, this._parent, CC.findChild(DC, this.index, -1, 0, 4))
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13548-L13551` → after: `L14518-L14519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14518-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14518-L14519) · [Before (L13548-L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13548-L13551)

```diff
- 
-       function LU(WW) {
-         for (; 167 === WW.kind || 80 === WW.kind;) WW = WW.parent;
-         return 187 === WW.kind
+       get tree() {
+         return null
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13553-L13555` → after: `L14521-L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14521-L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14521-L14546) · [Before (L13553-L13555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13553-L13555)

```diff
- 
-       function cU(WW) {
-         return me(WW) && !!WW.parent.moduleSpecifier
+       toTree() {
+         let CC = [],
+           DC = [],
+           {
+             buffer: lC
+           } = this.context,
+           oC = this.index + 4,
+           aC = lC.buffer[this.index + 3];
+         if (aC > oC) {
+           let PC = lC.buffer[this.index + 1];
+           CC.push(lC.slice(oC, aC, PC)), DC.push(0)
+         }
+         return new QC(this.type, CC, DC, this.to - this.from)
+       }
+       toString() {
+         return this.context.buffer.childString(this.index)
+ ... (10 more added lines; see GitHub link above)
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13557-L13559` → after: `L14548-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14548-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14548-L14554) · [Before (L13557-L13559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13557-L13559)

```diff
- 
-       function wU(WW) {
-         return 272 === WW.kind && 284 === WW.moduleReference.kind
+       let oC = lC instanceof EC && lC.index < 0 ? null : lC.parent,
+         aC = CC.slice();
+       return oC ? aC[DC] = oC : aC.splice(DC, 1), new SC(aC, lC)
+     }
+     class SC {
+       constructor(CC, DC) {
+         this.heads = CC, this.node = DC
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13561-L13563` → after: `L14556-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14556-L14557) · [Before (L13561-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13561-L13563)

```diff
- 
-       function tU(WW) {
-         return sm.assert(wU(WW)), WW.moduleReference.expression
+       get next() {
+         return jC(this.heads)
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13565-L13567` → after: `L14559-L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14559-L14562) · [Before (L13565-L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13565-L13567)

```diff
- 
-       function ZU(WW) {
-         return SU(WW) && hY(WW.initializer).arguments[0]
+     }
+     class BC {
+       get name() {
+         return this.type.name
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13569-L13571` → after: `L14564-L14571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14564-L14571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14564-L14571) · [Before (L13569-L13571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13569-L13571)

```diff
- 
-       function xU(WW) {
-         return 272 === WW.kind && 284 !== WW.moduleReference.kind
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = DC & ~kC.EnterBracketed, CC instanceof EC) this.yieldNode(CC);
+         else {
+           this._tree = CC.context.parent, this.buffer = CC.context;
+           for (let DC = CC._parent; DC; DC = DC._parent) this.stack.unshift(DC.index);
+           this.bufferNode = CC, this.yieldBuf(CC.index)
+         }
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13573-L13575` → after: `L14573-L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14573-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14573-L14574) · [Before (L13573-L13575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13573-L13575)

```diff
- 
-       function lU(WW) {
-         return 308 === (null == WW ? void 0 : WW.kind)
+       yieldNode(CC) {
+         return !!CC && (this._tree = CC, this.type = CC.type, this.from = CC.from, this.to = CC.to, !0)
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13577-L13579` → after: `L14576-L14582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14576-L14582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14576-L14582) · [Before (L13577-L13579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13577-L13579)

```diff
- 
-       function AU(WW) {
-         return bU(WW)
+       yieldBuf(CC, DC) {
+         this.index = CC;
+         let {
+           start: lC,
+           buffer: oC
+         } = this.buffer;
+         return this.type = DC || oC.set.types[oC.buffer[CC]], this.from = lC + oC.buffer[CC + 1], this.to = lC + oC.buffer[CC + 2], !0
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13581-L13583` → after: `L14584-L14585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14584-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14584-L14585) · [Before (L13581-L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13581-L13583)

```diff
- 
-       function bU(WW) {
-         return !!WW && !!(524288 & WW.flags)
+       yield(CC) {
+         return !!CC && (CC instanceof EC ? (this.buffer = null, this.yieldNode(CC)) : (this.buffer = CC.context, this.yieldBuf(CC.index, CC.type)))
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13585-L13587` → after: `L14587-L14588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14587-L14588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14587-L14588) · [Before (L13585-L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13585-L13587)

```diff
- 
-       function jU(WW) {
-         return !!WW && !!(134217728 & WW.flags)
+       toString() {
+         return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13589-L13591` → after: `L14590-L14595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14590-L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14590-L14595) · [Before (L13589-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13589-L13591)

```diff
- 
-       function UU(WW) {
-         return !Db(WW)
+       enterChild(CC, DC, lC) {
+         if (!this.buffer) return this.yield(this._tree.nextChild(CC < 0 ? this._tree._tree.children.length - 1 : 0, CC, DC, lC, this.mode));
+         let {
+           buffer: oC
+         } = this.buffer, aC = oC.findChild(this.index + 4, oC.buffer[this.index + 3], CC, DC - this.buffer.start, lC);
+         return !(aC < 0) && (this.stack.push(this.index), this.yieldBuf(aC))
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13593-L13595` → after: `L14597-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14597-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14597-L14598) · [Before (L13593-L13595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13593-L13595)

```diff
- 
-       function kU(WW) {
-         return !!WW && !!(16777216 & WW.flags)
+       firstChild() {
+         return this.enterChild(1, 0, 4)
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13597-L13599` → after: `L14600-L14601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14600-L14601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14600-L14601) · [Before (L13597-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13597-L13599)

```diff
- 
-       function sU(WW) {
-         return Eo(WW) && yu(WW.typeName) && "Object" === WW.typeName.escapedText && WW.typeArguments && 2 === WW.typeArguments.length && (154 === WW.typeArguments[0].kind || 150 === WW.typeArguments[0].kind)
+       lastChild() {
+         return this.enterChild(-1, 0, 4)
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13601-L13611` → after: `L14603-L14604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14603-L14604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14603-L14604) · [Before (L13601-L13611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13601-L13611)

```diff
- 
-       function MU(WW, iW) {
-         if (214 !== WW.kind) return !1;
-         const {
-           expression: OW,
-           arguments: mW
-         } = WW;
-         if (80 !== OW.kind || "require" !== OW.escapedText) return !1;
-         if (1 !== mW.length) return !1;
-         const EW = mW[0];
-         return !iW || Al(EW)
+       childAfter(CC) {
+         return this.enterChild(1, CC, 2)
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13613-L13615` → after: `L14606-L14607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14606-L14607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14606-L14607) · [Before (L13613-L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13613-L13615)

```diff
- 
-       function KU(WW) {
-         return yU(WW, !1)
+       childBefore(CC) {
+         return this.enterChild(-1, CC, -2)
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13617-L13619` → after: `L14609-L14611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14609-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14609-L14611) · [Before (L13617-L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13617-L13619)

```diff
- 
-       function SU(WW) {
-         return yU(WW, !0)
+       enter(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
+         return this.buffer ? !(lC & kC.ExcludeBuffers) && this.enterChild(1, CC, DC) : this.yield(this._tree.enter(CC, DC, lC))
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13621-L13623` → after: `L14613-L14617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14613-L14617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14613-L14617) · [Before (L13621-L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13621-L13623)

```diff
- 
-       function YU(WW) {
-         return uo(WW) && SU(WW.parent.parent)
+       parent() {
+         if (!this.buffer) return this.yieldNode(this.mode & kC.IncludeAnonymous ? this._tree._parent : this._tree.parent);
+         if (this.stack.length) return this.yieldBuf(this.stack.pop());
+         let CC = this.mode & kC.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
+         return this.buffer = null, this.yieldNode(CC)
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13625-L13627` → after: `L14619-L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14619-L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14619-L14631) · [Before (L13625-L13627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13625-L13627)

```diff
- 
-       function yU(WW, iW) {
-         return vd(WW) && !!WW.initializer && MU(iW ? hY(WW.initializer) : WW.initializer, !0)
+       sibling(CC) {
+         if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + CC, CC, 0, 4, this.mode));
+         let {
+           buffer: DC
+         } = this.buffer, lC = this.stack.length - 1;
+         if (CC < 0) {
+           let CC = lC < 0 ? 0 : this.stack[lC] + 4;
+           if (this.index != CC) return this.yieldBuf(DC.findChild(CC, this.index, -1, 0, 4))
+         } else {
+           let CC = DC.buffer[this.index + 3];
+           if (CC < (lC < 0 ? DC.buffer.length : DC.buffer[this.stack[lC] + 3])) return this.yieldBuf(CC)
+         }
+         return lC < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + CC, CC, 0, 4, this.mode))
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13629-L13631` → after: `L14633-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14633-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14633-L14634) · [Before (L13629-L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13629-L13631)

```diff
- 
-       function TU(WW) {
-         return jd(WW) && WW.declarationList.declarations.length > 0 && sW(WW.declarationList.declarations, (WW => KU(WW)))
+       nextSibling() {
+         return this.sibling(1)
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13633-L13635` → after: `L14636-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14636-L14637) · [Before (L13633-L13635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13633-L13635)

```diff
- 
-       function JU(WW) {
-         return 39 === WW || 34 === WW
+       prevSibling() {
+         return this.sibling(-1)
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13637-L13639` → after: `L14639-L14667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14639-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14639-L14667) · [Before (L13637-L13639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13637-L13639)

```diff
- 
-       function hU(WW, iW) {
-         return 34 === yA(iW, WW).charCodeAt(0)
+       atLastNode(CC) {
+         let DC, lC, {
+           buffer: oC
+         } = this;
+         if (oC) {
+           if (CC > 0) {
+             if (this.index < oC.buffer.buffer.length) return !1
+           } else
+             for (let CC = 0; CC < this.index; CC++)
+               if (oC.buffer.buffer[CC + 3] < this.index) return !1;
+           ({
+             index: DC,
+             parent: lC
+           } = oC)
+         } else({
+           index: DC,
+ ... (13 more added lines; see GitHub link above)
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13641-L13643` → after: `L14669-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14669-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14669-L14674) · [Before (L13641-L13643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13641-L13643)

```diff
- 
-       function HU(WW) {
-         return zo(WW) || yY(WW) || yu(WW) || Do(WW)
+       move(CC, DC) {
+         if (DC && this.enterChild(CC, 0, 4)) return !0;
+         for (;;) {
+           if (this.sibling(CC)) return !0;
+           if (this.atLastNode(CC) || !this.parent()) return !1
+         }
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13645-L13647` → after: `L14676-L14678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14676-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14676-L14678) · [Before (L13645-L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13645-L13647)

```diff
- 
-       function nU(WW) {
-         return bU(WW) && WW.initializer && zo(WW.initializer) && (57 === WW.initializer.operatorToken.kind || 61 === WW.initializer.operatorToken.kind) && WW.name && NS(WW.name) && gU(WW.name, WW.initializer.left) ? WW.initializer.right : WW.initializer
+       next() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this.move(1, CC)
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13649-L13652` → after: `L14680-L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14680-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14680-L14682) · [Before (L13649-L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13649-L13652)

```diff
- 
-       function uU(WW) {
-         const iW = nU(WW);
-         return iW && dU(iW, tS(WW.name))
+       prev() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this.move(-1, CC)
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13654-L13661` → after: `L14684-L14702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14684-L14702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14684-L14702) · [Before (L13654-L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13654-L13661)

```diff
- 
-       function oU(WW) {
-         if (WW && WW.parent && zo(WW.parent) && 64 === WW.parent.operatorToken.kind) {
-           const iW = tS(WW.parent.left);
-           return dU(WW.parent.right, iW) || function(WW, iW, OW) {
-             const mW = zo(iW) && (57 === iW.operatorToken.kind || 61 === iW.operatorToken.kind) && dU(iW.right, OW);
-             if (mW && gU(WW, iW.left)) return mW
-           }(WW.parent.left, WW.parent.right, iW)
+       moveTo(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         for (;
+           (this.from == this.to || (DC < 1 ? this.from >= CC : this.from > CC) || (DC > -1 ? this.to <= CC : this.to < CC)) && this.parent(););
+         for (; this.enterChild(1, CC, DC););
+         return this
+       }
+       get node() {
+         if (!this.buffer) return this._tree;
+         let CC = this.bufferNode,
+           DC = null,
+           lC = 0;
+         if (CC && CC.context == this.buffer) CC: for (let oC = this.index, aC = this.stack.length; aC >= 0;) {
+           for (let PC = CC; PC; PC = PC._parent)
+             if (PC.index == oC) {
+               if (oC == this.index) return PC;
+ ... (3 more added lines; see GitHub link above)
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13663-L13667` → after: `L14704-L14724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14704-L14724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14704-L14724) · [Before (L13663-L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13663-L13667)

```diff
-         if (WW && Do(WW) && XU(WW)) {
-           const iW = function(WW, iW) {
-             return xW(WW.properties, (WW => oe(WW) && yu(WW.name) && "value" === WW.name.escapedText && WW.initializer && dU(WW.initializer, iW)))
-           }(WW.arguments[2], "prototype" === WW.arguments[1].text);
-           if (iW) return iW
+         for (let oC = lC; oC < this.stack.length; oC++) DC = new uC(this.buffer, DC, this.stack[oC]);
+         return this.bufferNode = new uC(this.buffer, DC, this.index)
+       }
+       get tree() {
+         return this.buffer ? null : this._tree._tree
+       }
+       iterate(CC, DC) {
+         for (let lC = 0;;) {
+           let oC = !1;
+           if (this.type.isAnonymous || !1 !== CC(this)) {
+             if (this.firstChild()) {
+               lC++;
+               continue
+             }
+             this.type.isAnonymous || (oC = !0)
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13670-L13674` → after: `L14727-L14740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14727-L14740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14727-L14740) · [Before (L13670-L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13670-L13674)

```diff
- 
-       function dU(WW, iW) {
-         if (Do(WW)) {
-           const iW = rk(WW.expression);
-           return 219 === iW.kind || 220 === iW.kind ? WW : void 0
+       matchContext(CC) {
+         if (!this.buffer) return nC(this.node.parent, CC);
+         let {
+           buffer: DC
+         } = this.buffer, {
+           types: lC
+         } = DC.set;
+         for (let oC = CC.length - 1, aC = this.stack.length - 1; oC >= 0; aC--) {
+           if (aC < 0) return nC(this._tree, CC, oC);
+           let PC = lC[DC.buffer[this.stack[aC]]];
+           if (!PC.isAnonymous) {
+             if (CC[oC] && CC[oC] != PC.name) return !1;
+             oC--
+           }
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13676` → after: `L14742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14742) · [Before (L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13676)

```diff
-         return 219 === WW.kind || 232 === WW.kind || 220 === WW.kind || eo(WW) && (0 === WW.properties.length || iW) ? WW : void 0
+         return !0
```
