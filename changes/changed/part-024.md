# Changed — Bundle Modifications Report (Part 024 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `24 / 76` (**272** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/617.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/617.js` (867 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56)

#### 791. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13679-L13682` → after: `L14746-L14749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14746-L14749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14746-L14749) · [Before (L13679-L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13679-L13682)

```diff
-       function eU(WW) {
-         const iW = vd(WW.parent) ? WW.parent.name : zo(WW.parent) && 64 === WW.parent.operatorToken.kind ? WW.parent.left : void 0;
-         return iW && dU(WW.right, tS(iW)) && NS(iW) && gU(iW, WW.left)
-       }
+     function sC(CC) {
+       return CC.children.some((CC => CC instanceof yC || !CC.type.isAnonymous || sC(CC)))
+     }
+     const ZC = new WeakMap;
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13684-L13688` → after: `L14751-L14763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14751-L14763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14751-L14763) · [Before (L13684-L13688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13684-L13688)

```diff
-       function vU(WW) {
-         if (zo(WW.parent)) {
-           const iW = 57 !== WW.parent.operatorToken.kind && 61 !== WW.parent.operatorToken.kind || !zo(WW.parent.parent) ? WW.parent : WW.parent.parent;
-           if (64 === iW.operatorToken.kind && yu(iW.left)) return iW.left
-         } else if (vd(WW.parent)) return WW.parent.name
+     function UC(CC, DC) {
+       if (!CC.isAnonymous || DC instanceof yC || DC.type != CC) return 1;
+       let lC = ZC.get(DC);
+       if (null == lC) {
+         lC = 1;
+         for (let oC of DC.children) {
+           if (oC.type != CC || !(oC instanceof QC)) {
+             lC = 1;
+             break
+           }
+           lC += UC(CC, oC)
+         }
+         ZC.set(DC, lC)
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13691-L13692` → after: `L14768-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14768-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14768-L14801) · [Before (L13691-L13692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13691-L13692)

```diff
-       function gU(WW, iW) {
-         return es(WW) && es(iW) ? vs(WW) === vs(iW) : Vt(WW) && BU(iW) && (110 === iW.expression.kind || yu(iW.expression) && ("window" === iW.expression.escapedText || "self" === iW.expression.escapedText || "global" === iW.expression.escapedText)) ? gU(WW, aU(iW)) : !(!BU(WW) | … [truncated]
+     function TC(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
+       let vC = 0;
+       for (let kC = oC; kC < aC; kC++) vC += UC(CC, DC[kC]);
+       let bC = Math.ceil(1.5 * vC / 8),
+         cC = [],
+         hC = [];
+       return function DC(lC, oC, aC, AC, KC) {
+         for (let vC = aC; vC < AC;) {
+           let aC = vC,
+             kC = oC[vC],
+             QC = UC(CC, lC[vC]);
+           for (vC++; vC < AC; vC++) {
+             let DC = UC(CC, lC[vC]);
+             if (QC + DC >= bC) break;
+             QC += DC
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13694-L13697` → after: `L14803-L14805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14803-L14805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14803-L14805) · [Before (L13694-L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13694-L13697)

```diff
- 
-       function DU(WW) {
-         for (; OS(WW, !0);) WW = WW.right;
-         return WW
+       setBuffer(CC, DC, lC) {
+         let oC = this.map.get(CC);
+         oC || this.map.set(CC, oC = new Map), oC.set(DC, lC)
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13699-L13701` → after: `L14807-L14809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14807-L14809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14807-L14809) · [Before (L13699-L13701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13699-L13701)

```diff
- 
-       function VU(WW) {
-         return yu(WW) && "exports" === WW.escapedText
+       getBuffer(CC, DC) {
+         let lC = this.map.get(CC);
+         return lC && lC.get(DC)
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13703-L13705` → after: `L14811-L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14811-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14811-L14812) · [Before (L13703-L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13703-L13705)

```diff
- 
-       function pU(WW) {
-         return yu(WW) && "module" === WW.escapedText
+       set(CC, DC) {
+         CC instanceof uC ? this.setBuffer(CC.context.buffer, CC.index, DC) : CC instanceof EC && this.map.set(CC.tree, DC)
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13707-L13709` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14814-L14815) · [Before (L13707-L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13707-L13709)

```diff
- 
-       function fU(WW) {
-         return (vo(WW) || qU(WW)) && pU(WW.expression) && "exports" === zU(WW)
+       get(CC) {
+         return CC instanceof uC ? this.getBuffer(CC.context.buffer, CC.index) : CC instanceof EC ? this.map.get(CC.tree) : void 0
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13711-L13724` → after: `L14817-L14818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14817-L14818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14817-L14818) · [Before (L13711-L13724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13711-L13724)

```diff
- 
-       function CU(WW) {
-         const iW = function(WW) {
-           if (Do(WW)) {
-             if (!XU(WW)) return 0;
-             const iW = WW.arguments[0];
-             return VU(iW) || fU(iW) ? 8 : RU(iW) && "prototype" === zU(iW) ? 9 : 7
-           }
-           if (64 !== WW.operatorToken.kind || !yY(WW.left) || (iW = DU(WW), Go(iW) && Nu(iW.expression) && "0" === iW.expression.text)) return 0;
-           var iW;
-           if (IU(WW.left.expression, !0) && "prototype" === zU(WW.left) && eo(QU(WW))) return 6;
-           return FU(WW.left)
-         }(WW);
-         return 5 === iW || bU(WW) ? iW : 0
+       cursorSet(CC, DC) {
+         CC.buffer ? this.setBuffer(CC.buffer.buffer, CC.index, DC) : this.map.set(CC.tree, DC)
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13726-L13728` → after: `L14820-L14821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14820-L14821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14820-L14821) · [Before (L13726-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13726-L13728)

```diff
- 
-       function XU(WW) {
-         return 3 === ZW(WW.arguments) && vo(WW.expression) && yu(WW.expression.expression) && "Object" === fw(WW.expression.expression) && "defineProperty" === fw(WW.expression.name) && Hs(WW.arguments[1]) && IU(WW.arguments[0], !0)
+       cursorGet(CC) {
+         return CC.buffer ? this.getBuffer(CC.buffer.buffer, CC.index) : this.map.get(CC.tree)
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13730-L13732` → after: `L14823-L14828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14823-L14828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14823-L14828) · [Before (L13730-L13732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13730-L13732)

```diff
- 
-       function BU(WW) {
-         return vo(WW) || qU(WW)
+     }
+     class MC {
+       constructor(CC, DC, lC, oC) {
+         let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         this.from = CC, this.to = DC, this.tree = lC, this.offset = oC, this.open = (aC ? 1 : 0) | (PC ? 2 : 0)
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13734-L13736` → after: `L14830-L14831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14830-L14831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14830-L14831) · [Before (L13734-L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13734-L13736)

```diff
- 
-       function qU(WW) {
-         return go(WW) && Hs(WW.argumentExpression)
+       get openStart() {
+         return (1 & this.open) > 0
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13738-L13740` → after: `L14833-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14833-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14833-L14834) · [Before (L13738-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13738-L13740)

```diff
- 
-       function RU(WW, iW) {
-         return vo(WW) && (!iW && 110 === WW.expression.kind || yu(WW.name) && IU(WW.expression, !0)) || GU(WW, iW)
+       get openEnd() {
+         return (2 & this.open) > 0
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13742-L13744` → after: `L14836-L14841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14836-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14836-L14841) · [Before (L13742-L13744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13742-L13744)

```diff
- 
-       function GU(WW, iW) {
-         return qU(WW) && (!iW && 110 === WW.expression.kind || NS(WW.expression) || RU(WW.expression, !0))
+       static addTree(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           oC = [new MC(0, CC.length, CC, 0, !1, lC)];
+         for (let aC of DC) aC.to > CC.length && oC.push(aC);
+         return oC
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13746-L13778` → after: `L14843-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14843-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14843-L14864) · [Before (L13746-L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13746-L13778)

```diff
- 
-       function IU(WW, iW) {
-         return NS(WW) || RU(WW, iW)
-       }
- 
-       function aU(WW) {
-         return vo(WW) ? WW.name : WW.argumentExpression
-       }
- 
-       function rU(WW) {
-         if (vo(WW)) return WW.name;
-         const iW = rk(WW.argumentExpression);
-         return Nu(iW) || Al(iW) ? iW : WW
-       }
- 
-       function zU(WW) {
- ... (17 more removed lines; see GitHub link above)
+       static applyChanges(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
+         if (!DC.length) return CC;
+         let oC = [],
+           aC = 1,
+           PC = CC.length ? CC[0] : null;
+         for (let AC = 0, KC = 0, LC = 0;; AC++) {
+           let vC = AC < DC.length ? DC[AC] : null,
+             bC = vC ? vC.fromA : 1e9;
+           if (bC - KC >= lC)
+             for (; PC && PC.from < bC;) {
+               let DC = PC;
+               if (KC >= DC.from || bC <= DC.to || LC) {
+                 let CC = Math.max(DC.from, KC) - LC,
+                   lC = Math.min(DC.to, bC) - LC;
+                 DC = CC >= lC ? null : new MC(CC, lC, DC.tree, DC.offset + LC, AC > 0, !!vC)
+ ... (6 more added lines; see GitHub link above)
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13780` → after: `L14866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14866) · [Before (L13780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13780)

```diff
-         return 0
+         return oC
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13782-L13785` → after: `L14868-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14868-L14871) · [Before (L13782-L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13782-L13785)

```diff
- 
-       function QU(WW) {
-         for (; zo(WW.right);) WW = WW.right;
-         return WW.right
+     }
+     class IC {
+       startParse(CC, DC, lC) {
+         return "string" == typeof CC && (CC = new eC(CC)), lC = lC ? lC.length ? lC.map((CC => new PC(CC.from, CC.to))) : [new PC(0, 0)] : [new PC(0, CC.length)], this.createParse(CC, DC || [], lC)
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13787-L13789` → after: `L14873-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14873-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14873-L14878) · [Before (L13787-L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13787-L13789)

```diff
- 
-       function Wk(WW) {
-         return zo(WW) && 3 === CU(WW)
+       parse(CC, DC, lC) {
+         let oC = this.startParse(CC, DC, lC);
+         for (;;) {
+           let CC = oC.advance();
+           if (CC) return CC
+         }
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13791-L13793` → after: `L14880-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14880-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14880-L14883) · [Before (L13791-L13793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13791-L13793)

```diff
- 
-       function ik(WW) {
-         return bU(WW) && WW.parent && 245 === WW.parent.kind && (!go(WW) || qU(WW)) && !!Jt(WW.parent)
+     }
+     class eC {
+       constructor(CC) {
+         this.string = CC
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13795-L13802` → after: `L14885-L14886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14885-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14885-L14886) · [Before (L13795-L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13795-L13802)

```diff
- 
-       function Ok(WW, iW) {
-         const {
-           valueDeclaration: OW
-         } = WW;
-         (!OW || (!(33554432 & iW.flags) || bU(iW) || 33554432 & OW.flags) && HU(OW) && !HU(iW) || OW.kind !== iW.kind && function(WW) {
-           return Xd(WW) || yu(WW)
-         }(OW)) && (WW.valueDeclaration = iW)
+       get length() {
+         return this.string.length
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13804-L13808` → after: `L14888-L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14888-L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14888-L14889) · [Before (L13804-L13808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13804-L13808)

```diff
- 
-       function mk(WW) {
-         if (!WW || !WW.valueDeclaration) return !1;
-         const iW = WW.valueDeclaration;
-         return 263 === iW.kind || vd(iW) && iW.initializer && oZ(iW.initializer)
+       chunk(CC) {
+         return this.string.slice(CC)
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13810-L13825` → after: `L14891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14891) · [Before (L13810-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13810-L13825)

```diff
- 
-       function Ek(WW) {
-         switch (null == WW ? void 0 : WW.kind) {
-           case 261:
-           case 209:
-           case 273:
-           case 279:
-           case 272:
-           case 274:
-           case 281:
-           case 275:
-           case 282:
-           case 277:
-           case 206:
-             return !0
-         }
+       get lineChunks() {
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13828-L13853` → after: `L14894-L14895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14894-L14895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14894-L14895) · [Before (L13828-L13853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13828-L13853)

```diff
- 
-       function Nk(WW) {
-         var iW, OW;
-         switch (WW.kind) {
-           case 261:
-           case 209:
-             return null == (iW = vw(WW.initializer, (WW => MU(WW, !0)))) ? void 0 : iW.arguments[0];
-           case 273:
-           case 279:
-           case 352:
-             return cO(WW.moduleSpecifier, Al);
-           case 272:
-             return cO(null == (OW = cO(WW.moduleReference, Ae)) ? void 0 : OW.expression, Al);
-           case 274:
-           case 281:
-             return cO(WW.parent.moduleSpecifier, Al);
- ... (10 more removed lines; see GitHub link above)
+       read(CC, DC) {
+         return this.string.slice(CC, DC)
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13855-L13857` → after: `L14897-L14920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14897-L14920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14897-L14920) · [Before (L13855-L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13855-L13857)

```diff
- 
-       function Pk(WW) {
-         return Lk(WW) || sm.failBadSyntaxKind(WW.parent)
+     }
+     new AC({
+       perNode: !0
+     })
+   },
+   54227: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => hC,
+       g: () => LC,
+       k: () => cC,
+       m: () => ZC
+     });
+     var oC = lC(54221);
+     let aC = 0;
+     class PC {
+       constructor(CC, DC, lC, oC) {
+ ... (8 more added lines; see GitHub link above)
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13859-L13875` → after: `L14922-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14922-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14922-L14928) · [Before (L13859-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13859-L13875)

```diff
- 
-       function Lk(WW) {
-         switch (WW.parent.kind) {
-           case 273:
-           case 279:
-           case 352:
-             return WW.parent;
-           case 284:
-             return WW.parent.parent;
-           case 214:
-             return Gb(WW.parent) || MU(WW.parent, !1) ? WW.parent : void 0;
-           case 202:
-             if (!Lu(WW)) break;
-             return cO(WW.parent.parent, To);
-           default:
-             return
- ... (1 more removed lines; see GitHub link above)
+       static define(CC, DC) {
+         let lC = "string" == typeof CC ? CC : "?";
+         if (CC instanceof PC && (DC = CC), null === DC || void 0 === DC ? void 0 : DC.base) throw new Error("Can not derive from a modified tag");
+         let oC = new PC(lC, [], null, []);
+         if (oC.set.push(oC), DC)
+           for (let aC of DC.set) oC.set.push(aC);
+         return oC
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13877-L13879` → after: `L14930-L14932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14930-L14932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14930-L14932) · [Before (L13877-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13877-L13879)

```diff
- 
-       function ck(WW, iW) {
-         return !!iW.rewriteRelativeImportExtensions && gP(WW) && !rD(WW) && CT(WW)
+       static defineModifier(CC) {
+         let DC = new KC(CC);
+         return CC => CC.modified.indexOf(DC) > -1 ? CC : KC.get(CC.base || CC, CC.modified.concat(DC).sort(((CC, DC) => CC.id - DC.id)))
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13881-L13898` → after: `L14934-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14934-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14934-L14938) · [Before (L13881-L13898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13881-L13898)

```diff
- 
-       function wk(WW) {
-         switch (WW.kind) {
-           case 273:
-           case 279:
-           case 352:
-             return WW.moduleSpecifier;
-           case 272:
-             return 284 === WW.moduleReference.kind ? WW.moduleReference.expression : void 0;
-           case 206:
-             return ab(WW) ? WW.argument.literal : void 0;
-           case 214:
-             return WW.arguments[0];
-           case 268:
-             return 11 === WW.name.kind ? WW.name : void 0;
-           default:
- ... (2 more removed lines; see GitHub link above)
+     }
+     let AC = 0;
+     class KC {
+       constructor(CC) {
+         this.name = CC, this.instances = [], this.id = AC++
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13900-L13911` → after: `L14940-L14961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14940-L14961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14940-L14961) · [Before (L13900-L13911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13900-L13911)

```diff
- 
-       function tk(WW) {
-         switch (WW.kind) {
-           case 273:
-             return WW.importClause && cO(WW.importClause.namedBindings, Oe);
-           case 272:
-             return WW;
-           case 279:
-             return WW.exportClause && cO(WW.exportClause, me);
-           default:
-             return sm.assertNever(WW)
-         }
+       static get(CC, DC) {
+         if (!DC.length) return CC;
+         let lC = DC[0].instances.find((lC => {
+           return lC.base == CC && (oC = DC, aC = lC.modified, oC.length == aC.length && oC.every(((CC, DC) => CC == aC[DC])));
+           var oC, aC
+         }));
+         if (lC) return lC;
+         let oC = [],
+           aC = new PC(CC.name, oC, CC, DC);
+         for (let PC of DC) PC.instances.push(aC);
+         let AC = function(CC) {
+           let DC = [
+             []
+           ];
+           for (let lC = 0; lC < CC.length; lC++)
+             for (let oC = 0, aC = DC.length; oC < aC; oC++) DC.push(DC[oC].concat(CC[lC]));
+ ... (6 more added lines; see GitHub link above)
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13914-L13915` → after: `L14965-L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14965-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14965-L14996) · [Before (L13914-L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13914-L13915)

```diff
-       function Zk(WW) {
-         return (273 === WW.kind || 352 === WW.kind) && !!WW.importClause && !!WW.importClause.name
+     function LC(CC) {
+       let DC = Object.create(null);
+       for (let lC in CC) {
+         let oC = CC[lC];
+         Array.isArray(oC) || (oC = [oC]);
+         for (let CC of lC.split(" "))
+           if (CC) {
+             let lC = [],
+               aC = 2,
+               PC = CC;
+             for (let DC = 0;;) {
+               if ("..." == PC && DC > 0 && DC + 3 == CC.length) {
+                 aC = 1;
+                 break
+               }
+               let oC = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(PC);
+ ... (16 more added lines; see GitHub link above)
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13917-L13925` → after: `L14998-L15006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R14998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L14998-L15006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L14998-L15006) · [Before (L13917-L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13917-L13925)

```diff
- 
-       function xk(WW, iW) {
-         if (WW.name) {
-           const OW = iW(WW);
-           if (OW) return OW
-         }
-         if (WW.namedBindings) {
-           const OW = Oe(WW.namedBindings) ? iW(WW.namedBindings) : xW(WW.namedBindings.elements, iW);
-           if (OW) return OW
+       return vC.add(DC)
+     }
+     const vC = new oC.j({
+       combine(CC, DC) {
+         let lC, oC, aC;
+         for (; CC || DC;) {
+           if (!CC || DC && CC.depth >= DC.depth ? (aC = DC, DC = DC.next) : (aC = CC, CC = CC.next), lC && lC.mode == aC.mode && !aC.context && !lC.context) continue;
+           let PC = new bC(aC.tags, aC.mode, aC.context);
+           lC ? lC.next = PC : oC = PC, lC = PC
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13928-L13940` → after: `L15010-L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15010-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15010-L15052) · [Before (L13928-L13940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13928-L13940)

```diff
- 
-       function lk(WW) {
-         switch (WW.kind) {
-           case 170:
-           case 175:
-           case 174:
-           case 305:
-           case 304:
-           case 173:
-           case 172:
-             return void 0 !== WW.questionToken
-         }
-         return !1
+     });
+     class bC {
+       constructor(CC, DC, lC, oC) {
+         this.tags = CC, this.mode = DC, this.context = lC, this.next = oC
+       }
+       get opaque() {
+         return 0 == this.mode
+       }
+       get inherit() {
+         return 1 == this.mode
+       }
+       sort(CC) {
+         return !CC || CC.depth < this.depth ? (this.next = CC, this) : (CC.next = this.sort(CC.next), CC)
+       }
+       get depth() {
+         return this.context ? this.context.length : 0
+ ... (27 more added lines; see GitHub link above)
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13943-L13946` → after: `L15056-L15065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15056-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15056-L15065) · [Before (L13943-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13943-L13946)

```diff
-       function Ak(WW) {
-         const iW = re(WW) ? Ui(WW.parameters) : void 0,
-           OW = cO(iW && iW.name, yu);
-         return !!OW && "new" === OW.escapedText
+     function hC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : CC.length,
+         PC = new kC(oC, Array.isArray(DC) ? DC : [DC], lC);
+       PC.highlightRange(CC.cursor(), oC, aC, "", PC.highlighters), PC.flush(aC)
+     }
+     bC.empty = new bC([], 2, null);
+     class kC {
+       constructor(CC, DC, lC) {
+         this.at = CC, this.highlighters = DC, this.span = lC, this.class = ""
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13948-L13950` → after: `L15067-L15068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15067-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15067-L15068) · [Before (L13948-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13948-L13950)

```diff
- 
-       function bk(WW) {
-         return 347 === WW.kind || 339 === WW.kind || 341 === WW.kind
+       startSpan(CC, DC) {
+         DC != this.class && (this.flush(CC), CC > this.at && (this.at = CC), this.class = DC)
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13952-L13954` → after: `L15070-L15071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15070-L15071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15070-L15071) · [Before (L13952-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13952-L13954)

```diff
- 
-       function jk(WW) {
-         return bk(WW) || fd(WW)
+       flush(CC) {
+         CC > this.at && this.class && this.span(this.at, CC, this.class)
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13956-L13958` → after: `L15073-L15348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15073-L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15073-L15348) · [Before (L13956-L13958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13956-L13958)

```diff
- 
-       function Uk(WW) {
-         return kd(WW) && zo(WW.expression) && 0 !== CU(WW.expression) && zo(WW.expression.right) && (57 === WW.expression.right.operatorToken.kind || 61 === WW.expression.right.operatorToken.kind) ? WW.expression.right.right : void 0
+       highlightRange(CC, DC, lC, aC, PC) {
+         let {
+           type: AC,
+           from: KC,
+           to: LC
+         } = CC;
+         if (KC >= lC || LC <= DC) return;
+         AC.isTop && (PC = this.highlighters.filter((CC => !CC.scope || CC.scope(AC))));
+         let cC = aC,
+           hC = function(CC) {
+             let DC = CC.type.prop(vC);
+             for (; DC && DC.context && !CC.matchContext(DC.context);) DC = DC.next;
+             return DC || null
+           }(CC) || bC.empty,
+           kC = function(CC, DC) {
+             let lC = null;
+ ... (260 more added lines; see GitHub link above)
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13960-L13968` → after: `L15350-L15363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15350-L15363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15350-L15363) · [Before (L13960-L13968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13960-L13968)

```diff
- 
-       function kk(WW) {
-         switch (WW.kind) {
-           case 244:
-             const iW = sk(WW);
-             return iW && iW.initializer;
-           case 173:
-           case 304:
-             return WW.initializer
+     }
+     const cC = bC(iC, 0),
+       hC = bC(yC, 0),
+       kC = bC(((CC, DC) => yC(CC, DC, function(CC) {
+         let DC = [];
+         for (let lC of CC.selection.Ey) {
+           let oC = CC.doc.lineAt(lC.from),
+             aC = lC.to <= oC.to ? oC : CC.doc.lineAt(lC.to);
+           aC.from > oC.from && aC.from == lC.to && (aC = lC.to == oC.to + 1 ? oC : CC.doc.lineAt(lC.to - 1));
+           let PC = DC.length - 1;
+           PC >= 0 && DC[PC].to > oC.from ? DC[PC].to = aC.to : DC.push({
+             from: oC.from + /^\s*/.exec(oC.text)[0].length,
+             to: aC.to
+           })
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L13970-L13998` → after: `L15365-L15439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15365-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15365-L15439) · [Before (L13970-L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L13970-L13998)

```diff
-       }
- 
-       function sk(WW) {
-         return jd(WW) ? Ui(WW.declarationList.declarations) : void 0
-       }
- 
-       function Mk(WW) {
-         return Xd(WW) && WW.body && 268 === WW.body.kind ? WW.body : void 0
-       }
- 
-       function Kk(WW) {
-         if (WW.kind >= 244 && WW.kind <= 260) return !0;
-         switch (WW.kind) {
-           case 80:
-           case 110:
-           case 108:
- ... (13 more removed lines; see GitHub link above)
+         return DC
+       }(DC))), 0);
+ 
+     function QC(CC, DC) {
+       let lC = CC.languageDataAt("commentTokens", DC, 1);
+       return lC.length ? lC[0] : {}
+     }
+     const rC = 50;
+ 
+     function yC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC.selection.Ey,
+         oC = lC.map((CC => QC(DC, CC.from).block));
+       if (!oC.every((CC => CC))) return null;
+       let aC = lC.map(((CC, lC) => function(CC, DC, lC, oC) {
+         let aC, PC, {
+             open: AC,
+ ... (59 more added lines; see GitHub link above)
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14002-L14072` → after: `L15445-L15473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15445-L15473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15445-L15473) · [Before (L14002-L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14002-L14072)

```diff
-       function Sk(WW) {
-         switch (WW.kind) {
-           case 220:
-           case 227:
-           case 242:
-           case 253:
-           case 180:
-           case 297:
-           case 264:
-           case 232:
-           case 176:
-           case 177:
-           case 186:
-           case 181:
-           case 252:
-           case 260:
- ... (55 more removed lines; see GitHub link above)
+     function iC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : DC.selection.Ey,
+         oC = [],
+         aC = -1;
+       CC: for (let {
+           from: PC,
+           to: AC
+         }
+         of lC) {
+         let CC, lC = oC.length,
+           KC = 1e9;
+         for (let LC = PC; LC <= AC;) {
+           let lC = DC.doc.lineAt(LC);
+           if (void 0 == CC && (CC = QC(DC, lC.from).line, !CC)) continue CC;
+           if (lC.from > aC && (PC == AC || AC > lC.from)) {
+             aC = lC.from;
+ ... (13 more added lines; see GitHub link above)
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14075-L14087` → after: `L15479-L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15479-L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15479-L15486) · [Before (L14075-L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14075-L14087)

```diff
- 
-       function Yk(WW, iW) {
-         let OW;
-         bj(WW) && cl(WW) && Pl(WW.initializer) && (OW = ti(OW, yk(WW, WW.initializer.jsDoc)));
-         let mW = WW;
-         for (; mW && mW.parent;) {
-           if (Pl(mW) && (OW = ti(OW, yk(WW, mW.jsDoc))), 170 === mW.kind) {
-             OW = ti(OW, (iW ? Ot : it)(mW));
-             break
-           }
-           if (169 === mW.kind) {
-             OW = ti(OW, (iW ? Nt : Et)(mW));
-             break
+       if (2 != CC && oC.some((CC => CC.comment < 0 && (!CC.empty || CC.single)))) {
+         let CC = [];
+         for (let {
+             line: DC,
+             token: aC,
+             indent: PC,
+             empty: AC,
+             single: KC
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14089` → after: `L15488-L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15488-L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15488-L15495) · [Before (L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14089)

```diff
-           mW = Tk(mW)
+           of oC) !KC && AC || CC.push({
+           from: DC.from + PC,
+           insert: aC + " "
+         });
+         let lC = DC.changes(CC);
+         return {
+           changes: lC,
+           selection: DC.selection.map(lC, 1)
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14093-L14101` → after: `L15498-L15503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15498-L15503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15498-L15503) · [Before (L14093-L14101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14093-L14101)

```diff
- 
-       function yk(WW, iW) {
-         const OW = Si(iW);
-         return vW(iW, (iW => {
-           if (iW === OW) {
-             const OW = hW(iW.tags, (iW => function(WW, iW) {
-               return !(kv(iW) || yv(iW)) || !iW.parent || !Qe(iW.parent) || !Co(iW.parent.parent) || iW.parent.parent === WW
-             }(WW, iW)));
-             return iW.tags === OW ? [iW] : OW
+       if (1 != CC && oC.some((CC => CC.comment >= 0))) {
+         let CC = [];
+         for (let {
+             line: DC,
+             comment: lC,
+             token: aC
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14103-L14105` → after: `L15505-L15556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15505-L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15505-L15556) · [Before (L14103-L14105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14103-L14105)

```diff
-           return hW(iW.tags, Zv)
-         }))
-       }
+           of oC)
+           if (lC >= 0) {
+             let oC = DC.from + lC,
+               PC = oC + aC.length;
+             " " == DC.text[PC - DC.from] && PC++, CC.push({
+               from: oC,
+               to: PC
+             })
+           } return {
+           changes: CC
+         }
+       }
+       return null
+     }
+     const XC = AC.c.define(),
+       RC = AC.c.define(),
+ ... (36 more added lines; see GitHub link above)
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14107-L14109` → after: `L15558-L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15558-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15558-L15589) · [Before (L14107-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14107-L14109)

```diff
-       function Tk(WW) {
-         const iW = WW.parent;
-         return 304 === iW.kind || 278 === iW.kind || 173 === iW.kind || 245 === iW.kind && 212 === WW.kind || 254 === iW.kind || Mk(iW) || OS(WW) ? iW : iW.parent && (sk(iW.parent) === WW || OS(iW)) ? iW.parent : iW.parent && iW.parent.parent && (sk(iW.parent.parent) || kk(iW.par … [truncated]
+     function wC(CC, DC) {
+       return function(lC) {
+         let {
+           state: oC,
+           dispatch: aC
+         } = lC;
+         if (!DC && oC.readOnly) return !1;
+         let PC = oC.field(nC, !1);
+         if (!PC) return !1;
+         let AC = PC.pop(CC, oC, DC);
+         return !!AC && (aC(AC), !0)
+       }
+     }
+     const uC = wC(0, !1),
+       jC = wC(1, !1),
+       SC = wC(0, !0),
+ ... (16 more added lines; see GitHub link above)
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14111-L14119` → after: `L15591-L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15591-L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15591-L15592) · [Before (L14111-L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14111-L14119)

```diff
- 
-       function Jk(WW) {
-         if (WW.symbol) return WW.symbol;
-         if (!yu(WW.name)) return;
-         const iW = WW.name.escapedText,
-           OW = nk(WW);
-         if (!OW) return;
-         const mW = MW(OW.parameters, (WW => 80 === WW.name.kind && WW.name.escapedText === iW));
-         return mW && mW.symbol
+       static fromJSON(CC) {
+         return new sC(CC.changes && AC.ChangeSet.fromJSON(CC.changes), [], CC.mapped && AC.e.fromJSON(CC.mapped), CC.startSelection && AC.j.fromJSON(CC.startSelection), CC.selectionsAfter.map(AC.j.fromJSON))
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14121-L14125` → after: `L15594-L15598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15594-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15594-L15598) · [Before (L14121-L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14121-L14125)

```diff
- 
-       function hk(WW) {
-         if (Qe(WW.parent) && WW.parent.tags) {
-           const iW = MW(WW.parent.tags, bk);
-           if (iW) return iW
+       static fromTransaction(CC, DC) {
+         let lC = TC;
+         for (let oC of CC.startState.facet(EC)) {
+           let DC = oC(CC);
+           DC.length && (lC = lC.concat(DC))
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14127` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15600) · [Before (L14127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14127)

```diff
-         return nk(WW)
+         return !lC.length && CC.changes.empty ? null : new sC(CC.changes.invert(CC.startState.doc), lC, void 0, DC || CC.startState.selection, TC)
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14129-L14131` → after: `L15602-L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15602-L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15602-L15603) · [Before (L14129-L14131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14129-L14131)

```diff
- 
-       function Hk(WW) {
-         return dt(WW, Zv)
+       static selection(CC) {
+         return new sC(void 0, TC, void 0, void 0, CC)
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14134-L14137` → after: `L15607-L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15607-L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15607-L15611) · [Before (L14134-L14137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14134-L14137)

```diff
-       function nk(WW) {
-         const iW = uk(WW);
-         if (iW) return Ru(iW) && iW.type && oZ(iW.type) ? iW.type : oZ(iW) ? iW : void 0
-       }
+     function ZC(CC, DC, lC, oC) {
+       let aC = DC + 1 > lC + 20 ? DC - lC - 1 : 0,
+         PC = CC.slice(aC, DC);
+       return PC.push(oC), PC
+     }
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14139-L14144` → after: `L15613-L15617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15613-L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15613-L15617) · [Before (L14139-L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14139-L14144)

```diff
-       function uk(WW) {
-         const iW = dk(WW);
-         if (iW) return Uk(iW) || function(WW) {
-           return kd(WW) && zo(WW.expression) && 64 === WW.expression.operatorToken.kind ? DU(WW.expression) : void 0
-         }(iW) || kk(iW) || sk(iW) || Mk(iW) || iW
-       }
+     function UC(CC, DC) {
+       return CC.length ? DC.length ? CC.concat(DC) : CC : DC
+     }
+     const TC = [],
+       dC = 200;
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14146-L14150` → after: `L15619-L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15619-L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15619-L15623) · [Before (L14146-L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14146-L14150)

```diff
-       function dk(WW) {
-         const iW = ek(WW);
-         if (!iW) return;
-         const OW = iW.parent;
-         return OW && OW.jsDoc && iW === Ki(OW.jsDoc) ? OW : void 0
+     function MC(CC, DC) {
+       if (CC.length) {
+         let lC = CC[CC.length - 1],
+           oC = lC.selectionsAfter.slice(Math.max(0, lC.selectionsAfter.length - dC));
+         return oC.length && oC[oC.length - 1].eq(DC) ? CC : (oC.push(DC), ZC(CC, CC.length - 1, 1e9, lC.setSelAfter(oC)))
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14153-L14155` → after: `L15628-L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15628-L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15628-L15632) · [Before (L14153-L14155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14153-L14155)

```diff
-       function ek(WW) {
-         return vw(WW.parent, Qe)
-       }
+     function IC(CC) {
+       let DC = CC[CC.length - 1],
+         lC = CC.slice();
+       return lC[CC.length - 1] = DC.setSelAfter(DC.selectionsAfter.slice(0, DC.selectionsAfter.length - 1)), lC
+     }
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14157-L14162` → after: `L15634-L15662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15634-L15662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15634-L15662) · [Before (L14157-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14157-L14162)

```diff
-       function vk(WW) {
-         const iW = WW.name.escapedText,
-           {
-             typeParameters: OW
-           } = WW.parent.parent.parent;
-         return OW && MW(OW, (WW => WW.name.escapedText === iW))
+     function eC(CC, DC) {
+       if (!CC.length) return CC;
+       let lC = CC.length,
+         oC = TC;
+       for (; lC;) {
+         let aC = qC(CC[lC - 1], DC, oC);
+         if (aC.changes && !aC.changes.empty || aC.effects.length) {
+           let DC = CC.slice(0, lC);
+           return DC[lC - 1] = aC, DC
+         }
+         DC = aC.mapped, lC--, oC = aC.selectionsAfter
+       }
+       return oC.length ? [sC.selection(oC)] : TC
+     }
+ 
+     function qC(CC, DC, lC) {
+ ... (13 more added lines; see GitHub link above)
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14164-L14166` → after: `L15664-L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15664-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15664-L15665) · [Before (L14164-L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14164-L14166)

```diff
- 
-       function gk(WW) {
-         return !!WW.typeArguments
+       isolate() {
+         return this.prevTime ? new FC(this.done, this.undone) : this
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14168-L14207` → after: `L15667-L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15667-L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15667-L15680) · [Before (L14168-L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14168-L14207)

```diff
-       var Dk = (WW => (WW[WW.None = 0] = "None", WW[WW.Definite = 1] = "Definite", WW[WW.Compound = 2] = "Compound", WW))(Dk || {});
- 
-       function Vk(WW) {
-         let iW = WW.parent;
-         for (;;) {
-           switch (iW.kind) {
-             case 227:
-               const OW = iW;
-               return QK(OW.operatorToken.kind) && OW.left === WW ? OW : void 0;
-             case 225:
-             case 226:
-               const mW = iW,
-                 EW = mW.operator;
-               return 46 === EW || 47 === EW ? mW : void 0;
-             case 250:
-             case 251:
- ... (24 more removed lines; see GitHub link above)
+       addChanges(CC, DC, lC, oC, aC) {
+         let PC = this.done,
+           KC = PC[PC.length - 1];
+         return PC = KC && KC.changes && !KC.changes.empty && CC.changes && (!lC || tC.test(lC)) && (!KC.selectionsAfter.length && DC - this.prevTime < oC.newGroupDelay && oC.joinToEvent(aC, function(CC, DC) {
+           let lC = [],
+             oC = !1;
+           return CC.iterChangedRanges(((CC, DC) => lC.push(CC, DC))), DC.iterChangedRanges(((CC, DC, aC, PC) => {
+             for (let AC = 0; AC < lC.length;) {
+               let CC = lC[AC++],
+                 DC = lC[AC++];
+               PC >= CC && aC <= DC && (oC = !0)
+             }
+           })), oC
+         }(KC.changes, CC.changes)) || "input.type.compose" == lC) ? ZC(PC, PC.length - 1, oC.minDepth, new sC(CC.changes.compose(KC.changes), UC(AC.D.mapEffects(CC.effects, KC.changes), KC.effects), KC.mapped, KC.startSelection, TC)) : ZC(PC, PC.length, oC.minDepth, CC), new FC(P … [truncated]
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14209-L14222` → after: `L15682-L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15682-L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15682-L15822) · [Before (L14209-L14222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14209-L14222)

```diff
- 
-       function pk(WW) {
-         const iW = Vk(WW);
-         if (!iW) return 0;
-         switch (iW.kind) {
-           case 227:
-             const WW = iW.operatorToken.kind;
-             return 64 === WW || aK(WW) ? 1 : 2;
-           case 225:
-           case 226:
-             return 2;
-           case 250:
-           case 251:
-             return 1
+       addSelection(CC, DC, lC, oC) {
+         let aC = this.done.length ? this.done[this.done.length - 1].selectionsAfter : TC;
+         return aC.length > 0 && DC - this.prevTime < oC && lC == this.prevUserEvent && lC && /^select($|\.)/.test(lC) && (PC = aC[aC.length - 1], AC = CC, PC.Ey.length == AC.Ey.length && 0 === PC.Ey.filter(((CC, DC) => CC.empty != AC.Ey[DC].empty)).length) ? this : new FC(MC(this … [truncated]
+         var PC, AC
+       }
+       addMapping(CC) {
+         return new FC(eC(this.done, CC), eC(this.undone, CC), this.prevTime, this.prevUserEvent)
+       }
+       pop(CC, DC, lC) {
+         let oC = 0 == CC ? this.done : this.undone;
+         if (0 == oC.length) return null;
+         let aC = oC[oC.length - 1],
+           PC = aC.selectionsAfter[0] || (aC.startSelection ? aC.startSelection.map(aC.changes.invertedDesc, 1) : DC.selection);
+         if (lC && aC.selectionsAfter.length) return DC.update({
+           selection: aC.selectionsAfter[aC.selectionsAfter.length - 1],
+           annotations: XC.of({
+ ... (125 more added lines; see GitHub link above)
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14226-L14235` → after: `L15834-L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15834-L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15834-L15849) · [Before (L14226-L14235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14226-L14235)

```diff
-       function fk(WW) {
-         return !!Vk(WW)
-       }
- 
-       function Ck(WW) {
-         const iW = Vk(WW);
-         return !!iW && OS(iW, !0) && function(WW) {
-           const iW = rk(WW.right);
-           return 227 === iW.kind && og(iW.operatorToken.kind)
-         }(iW)
+     function oD(CC, DC) {
+       let lC, oC = lD(CC),
+         {
+           state: aC
+         } = CC,
+         PC = OC(aC.selection, (lC => lC.empty ? CC.moveVertically(lC, DC, oC.height) : WC(lC, DC)));
+       if (PC.eq(aC.selection)) return !1;
+       if (oC.selfScroll) {
+         let DC = CC.coordsAtPos(aC.selection.main.head),
+           AC = CC.scrollDOM.getBoundingClientRect(),
+           LC = AC.top + oC.marginTop,
+           vC = AC.bottom - oC.marginBottom;
+         DC && DC.top > LC && DC.bottom < vC && (lC = KC.j.scrollIntoView(PC.main.head, {
+           y: "start",
+           yMargin: DC.top - LC
+         }))
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14238-L14259` → after: `L15880-L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15880-L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15880-L15946) · [Before (L14238-L14259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14238-L14259)

```diff
-       function Xk(WW) {
-         switch (WW.kind) {
-           case 242:
-           case 244:
-           case 255:
-           case 246:
-           case 256:
-           case 270:
-           case 297:
-           case 298:
-           case 257:
-           case 249:
-           case 250:
-           case 251:
-           case 247:
-           case 248:
- ... (6 more removed lines; see GitHub link above)
+     function LD(CC, DC) {
+       let lC = OC(CC.state.selection, (CC => {
+         let lC = DC(CC);
+         return AC.j.range(CC.anchor, lC.head, lC.goalColumn, lC.bidiLevel || void 0, lC.assoc)
+       }));
+       return !lC.eq(CC.state.selection) && (CC.dispatch(VC(CC.state, lC)), !0)
+     }
+ 
+     function vD(CC, DC) {
+       return LD(CC, (lC => CC.moveByChar(lC, DC)))
+     }
+     const bD = CC => vD(CC, !fC(CC)),
+       cD = CC => vD(CC, fC(CC));
+ 
+     function hD(CC, DC) {
+       return LD(CC, (lC => CC.moveByGroup(lC, DC)))
+ ... (51 more added lines; see GitHub link above)
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14261-L14262` → after: `L15948-L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15948-L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15948-L15963) · [Before (L14261-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14261-L14262)

```diff
-       function Bk(WW) {
-         return Xo(WW) || Bo(WW) || qZ(WW) || Dd(WW) || zu(WW)
+     function wD(CC, DC) {
+       let {
+         state: lC
+       } = CC, oC = lC.selection, aC = lC.selection.Ey.slice();
+       for (let PC of lC.selection.Ey) {
+         let oC = lC.doc.lineAt(PC.head);
+         if (DC ? oC.to < CC.state.doc.length : oC.from > 0)
+           for (let lC = PC;;) {
+             let PC = CC.moveVertically(lC, DC);
+             if (PC.head < oC.from || PC.head > oC.to) {
+               aC.some((CC => CC.head == PC.head)) || aC.push(PC);
+               break
+             }
+             if (PC.head == lC.head) break;
+             lC = PC
+           }
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14265-L14266` → after: `L15968-L16018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L15968-L16018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L15968-L16018) · [Before (L14265-L14266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14265-L14266)

```diff
-       function qk(WW, iW) {
-         for (; WW && WW.kind === iW;) WW = WW.parent;
+     function uD(CC, DC) {
+       if (CC.state.readOnly) return !1;
+       let lC = "delete.selection",
+         {
+           state: oC
+         } = CC,
+         aC = oC.changeByRange((oC => {
+           let {
+             from: aC,
+             to: PC
+           } = oC;
+           if (aC == PC) {
+             let AC = DC(oC);
+             AC < aC ? (lC = "delete.backward", AC = jD(CC, AC, !1)) : AC > aC && (lC = "delete.forward", AC = jD(CC, AC, !0)), aC = Math.min(aC, AC), PC = Math.max(PC, AC)
+           } else aC = jD(CC, aC, !1), PC = jD(CC, PC, !0);
+           return aC == PC ? {
+ ... (35 more added lines; see GitHub link above)
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14268-L14285` → after: `L16020-L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16020-L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16020-L16040) · [Before (L14268-L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14268-L14285)

```diff
-       }
- 
-       function Rk(WW) {
-         return qk(WW, 197)
-       }
- 
-       function Gk(WW) {
-         return qk(WW, 218)
-       }
- 
-       function Ik(WW) {
-         let iW;
-         for (; WW && 197 === WW.kind;) iW = WW, WW = WW.parent;
-         return [iW, WW]
-       }
- 
- ... (2 more removed lines; see GitHub link above)
+       })),
+       BD = CC => SD(CC, !1, !0),
+       sD = CC => SD(CC, !0, !1),
+       ZD = (CC, DC) => uD(CC, (lC => {
+         let oC = lC.head,
+           {
+             state: aC
+           } = CC,
+           PC = aC.doc.lineAt(oC),
+           KC = aC.charCategorizer(oC);
+         for (let CC = null;;) {
+           if (oC == (DC ? PC.to : PC.from)) {
+             oC == lC.head && PC.number != (DC ? aC.doc.lines : 1) && (oC += DC ? 1 : -1);
+             break
+           }
+           let LC = (0, AC.V)(PC.text, oC - PC.from, DC) + PC.from,
+ ... (5 more added lines; see GitHub link above)
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14289-L14294` → after: `L16064-L16168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16064-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16064-L16168) · [Before (L14289-L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14289-L14294)

```diff
-       function rk(WW, iW) {
-         return Ng(WW, iW ? -2147483647 : 1)
-       }
- 
-       function zk(WW) {
-         return (212 === WW.kind || 213 === WW.kind) && ((WW = Gk(WW.parent)) && 221 === WW.kind)
+     function dD(CC, DC, lC) {
+       if (CC.readOnly) return !1;
+       let oC = [],
+         aC = [];
+       for (let PC of TD(CC)) {
+         if (lC ? PC.to == CC.doc.length : 0 == PC.from) continue;
+         let DC = CC.doc.lineAt(lC ? PC.to + 1 : PC.from - 1),
+           KC = DC.length + 1;
+         if (lC) {
+           oC.push({
+             from: PC.to,
+             to: DC.to
+           }, {
+             from: PC.from,
+             insert: DC.text + CC.lineBreak
+           });
+ ... (89 more added lines; see GitHub link above)
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14297-L14300` → after: `L16172-L16178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16172-L16178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16172-L16178) · [Before (L14297-L14300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14297-L14300)

```diff
-       function Fk(WW, iW) {
-         for (; WW;) {
-           if (WW === iW) return !0;
-           WW = WW.parent
+     function qD(CC, DC) {
+       let lC = -1;
+       return CC.changeByRange((oC => {
+         let aC = [];
+         for (let AC = oC.from; AC <= oC.to;) {
+           let PC = CC.doc.lineAt(AC);
+           PC.number > lC && (oC.empty || oC.to > PC.from) && (DC(PC, aC, oC), lC = PC.number), AC = PC.to + 1
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14302-L14323` → after: `L16180-L16322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16180-L16322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16180-L16322) · [Before (L14302-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14302-L14323)

```diff
-         return !1
-       }
- 
-       function Qk(WW) {
-         return !ge(WW) && !FZ(WW) && Cx(WW.parent) && WW.parent.name === WW
-       }
- 
-       function Ws(WW) {
-         const iW = WW.parent;
-         switch (WW.kind) {
-           case 11:
-           case 15:
-           case 9:
-             if (Cu(iW)) return iW.parent;
-           case 80:
-             if (Cx(iW)) return iW.name === WW ? iW : void 0;
- ... (6 more removed lines; see GitHub link above)
+         let PC = CC.changes(aC);
+         return {
+           changes: aC,
+           range: AC.j.range(PC.mapPos(oC.anchor, 1), PC.mapPos(oC.head, 1))
+         }
+       }))
+     }
+     const tD = CC => {
+         let {
+           state: DC,
+           dispatch: lC
+         } = CC;
+         return !DC.readOnly && (lC(DC.update(qD(DC, ((CC, lC) => {
+           lC.push({
+             from: CC.from,
+             insert: DC.facet(LC.Y)
+ ... (127 more added lines; see GitHub link above)
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14325-L14328` → after: `L16324-L16395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16324-L16395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16324-L16395) · [Before (L14325-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14325-L14328)

```diff
-           case 81:
-             return Cx(iW) && iW.name === WW ? iW : void 0;
-           default:
-             return
+             return CC
+           }));
+           return !oC.eq(DC.selection) && (lC(VC(DC, oC)), !0)
+         },
+         preventDefault: !0
+       }, {
+         key: "Mod-[",
+         run: FD
+       }, {
+         key: "Mod-]",
+         run: tD
+       }, {
+         key: "Mod-Alt-\\",
+         run: CC => {
+           let {
+             state: DC,
+ ... (56 more added lines; see GitHub link above)
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14330-L14359` → after: `L16397-L16404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16397-L16404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16397-L16404) · [Before (L14330-L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14330-L14359)

```diff
-       }
- 
-       function is(WW) {
-         return Hs(WW) && 168 === WW.parent.kind && Cx(WW.parent.parent)
-       }
- 
-       function Os(WW) {
-         const iW = WW.parent;
-         switch (iW.kind) {
-           case 173:
-           case 172:
-           case 175:
-           case 174:
-           case 178:
-           case 179:
-           case 307:
- ... (14 more removed lines; see GitHub link above)
+       }, {
+         key: "Shift-Mod-\\",
+         run: CC => {
+           let {
+             state: DC,
+             dispatch: lC
+           } = CC;
+           return KD(DC, lC, !1)
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14361-L14378` → after: `L16406-L16847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16406-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16406-L16847) · [Before (L14361-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14361-L14378)

```diff
-         return !1
-       }
- 
-       function ms(WW) {
-         switch (WW.parent.kind) {
-           case 274:
-           case 277:
-           case 275:
-           case 282:
-           case 278:
-           case 272:
-           case 281:
-             return WW.parent;
-           case 167:
-             do {
-               WW = WW.parent
- ... (2 more removed lines; see GitHub link above)
+       }, {
+         key: "Mod-/",
+         run: CC => {
+           let {
+             state: DC
+           } = CC, lC = DC.doc.lineAt(DC.selection.main.from), oC = QC(CC.state, lC.from);
+           return oC.line ? cC(CC) : !!oC.block && kC(CC)
+         }
+       }, {
+         key: "Alt-A",
+         run: hC
+       }, {
+         key: "Ctrl-m",
+         mac: "Shift-Alt-m",
+         run: CC => (CC.setTabFocusMode(), !0)
+       }].concat([{
+ ... (426 more added lines; see GitHub link above)
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14381-L14383` → after: `L16850-L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16850-L16851) · [Before (L14381-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14381-L14383)

```diff
- 
-       function Es(WW) {
-         return NS(WW) || md(WW)
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14385-L14387` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16853-L16854) · [Before (L14385-L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14385-L14387)

```diff
- 
-       function Ns(WW) {
-         return Es(Ps(WW))
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14389-L14391` → after: `L16856-L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16856-L16857) · [Before (L14389-L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14389-L14391)

```diff
- 
-       function Ps(WW) {
-         return Pe(WW) ? WW.expression : WW.right
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14393-L14395` → after: `L16859-L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16859-L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16859-L16862) · [Before (L14393-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14393-L14395)

```diff
- 
-       function Ls(WW) {
-         return 305 === WW.kind ? WW.name : 304 === WW.kind ? WW.initializer : WW.parent.right
+     }
+     class rl {
+       constructor() {
+         this.interval = null, this.latches = new Set
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14397-L14404` → after: `L16864-L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16864-L16865) · [Before (L14397-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14397-L14404)

```diff
- 
-       function cs(WW) {
-         const iW = ws(WW);
-         if (iW && bU(WW)) {
-           const iW = Lt(WW);
-           if (iW) return iW.class
-         }
-         return iW
+       add(CC) {
+         this.latches.add(CC), this.start()
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14406-L14409` → after: `L16867-L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L16867-L16868) · [Before (L14406-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14406-L14409)

```diff
- 
-       function ws(WW) {
-         const iW = ls(WW.heritageClauses, 96);
-         return iW && iW.types.length > 0 ? iW.types[0] : void 0
+       remove(CC) {
+         this.latches.delete(CC), 0 === this.latches.size && this.stop()
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14412-L14416` → after: `L17156-L17157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R17156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L17156-L17157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L17156-L17157) · [Before (L14412-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14412-L14416)

```diff
-       function ts(WW) {
-         if (bU(WW)) return ct(WW).map((WW => WW.class));
-         {
-           const iW = ls(WW.heritageClauses, 119);
-           return null == iW ? void 0 : iW.types
+         function oC(CC) {
+           return /^@/.test(CC) ? [CC] : CC.split(/,\s*/)
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14420-L14853` → after: `L17160-L17199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R17160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L17160-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L17160-L17199) · [Before (L14420-L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14420-L14853)

```diff
-       function Zs(WW) {
-         return pd(WW) ? xs(WW) || wW : fZ(WW) && rW(xm(cs(WW)), ts(WW)) || wW
-       }
- 
-       function xs(WW) {
-         const iW = ls(WW.heritageClauses, 96);
-         return iW ? iW.types : void 0
-       }
- 
-       function ls(WW, iW) {
-         if (WW)
-           for (const OW of WW)
-             if (OW.token === iW) return OW
-       }
- 
-       function As(WW, iW) {
- ... (418 more removed lines; see GitHub link above)
+         function aC(CC, DC, PC, AC) {
+           let KC = [],
+             LC = /^@(\w+)\b/.exec(CC[0]),
+             vC = LC && "keyframes" == LC[1];
+           if (LC && null == DC) return PC.push(CC[0] + ";");
+           for (let lC in DC) {
+             let AC = DC[lC];
+             if (/&/.test(lC)) aC(lC.split(/,\s*/).map((DC => CC.map((CC => DC.replace(/&/, CC))))).reduce(((CC, DC) => CC.concat(DC))), AC, PC);
+             else if (AC && "object" == typeof AC) {
+               if (!LC) throw new RangeError("The value of a property (" + lC + ") should be a primitive value.");
+               aC(oC(lC), AC, KC, vC)
+             } else null != AC && KC.push(lC.replace(/_.*/, "").replace(/[A-Z]/g, (CC => "-" + CC.toLowerCase())) + ": " + AC + ";")
+           }(KC.length || vC) && PC.push((!lC || LC || AC ? CC : CC.map(lC)).join(", ") + " {" + KC.join(" ") + "}")
+         }
+         for (let PC in CC) aC(oC(PC), CC[PC], this.rules)
+       }
+ ... (24 more added lines; see GitHub link above)
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14855-L14883` → after: `L17201-L17213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R17201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L17201-L17213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L17201-L17213) · [Before (L14855-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14855-L14883)

```diff
- 
-       function EM() {
-         let WW = [];
-         const iW = [],
-           OW = new Map;
-         let mW = !1;
-         return {
-           add: function(EW) {
-             let NW;
-             EW.file ? (NW = OW.get(EW.file.fileName), NW || (NW = [], OW.set(EW.file.fileName, NW), Oi(iW, EW.file.fileName, dO))) : (mW && (mW = !1, WW = WW.slice()), NW = WW);
-             Oi(NW, EW, Py, wy)
-           },
-           lookup: function(iW) {
-             let mW;
-             mW = iW.file ? OW.get(iW.file.fileName) : WW;
-             if (!mW) return;
- ... (13 more removed lines; see GitHub link above)
+       mount(CC, DC) {
+         let lC = this.sheet,
+           oC = 0,
+           aC = 0;
+         for (let PC = 0; PC < CC.length; PC++) {
+           let DC = CC[PC],
+             AC = this.modules.indexOf(DC);
+           if (AC < aC && AC > -1 && (this.modules.splice(AC, 1), aC--, AC = -1), -1 == AC) {
+             if (this.modules.splice(aC++, 0, DC), lC)
+               for (let CC = 0; CC < DC.rules.length; CC++) lC.insertRule(DC.rules[CC], oC++)
+           } else {
+             for (; aC < AC;) oC += this.modules[aC++].rules.length;
+             oC += DC.rules.length, aC++
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L14886-L15035` → after: `L17216-L17222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R17216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L17216-L17222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L17216-L17222) · [Before (L14886-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L14886-L15035)

```diff
-       }
-       var NM = /\$\{/g;
- 
-       function PM(WW) {
-         return WW.replace(NM, "\\${")
-       }
- 
-       function LM(WW) {
-         return !!(2048 & (WW.templateFlags || 0))
-       }
- 
-       function cM(WW) {
-         return WW && !!(tu(WW) ? LM(WW) : LM(WW.head) || IW(WW.templateSpans, (WW => LM(WW.literal))))
-       }
-       var wM = /[\\"\u0000-\u001f\u2028\u2029\u0085]/g,
-         tM = /[\\'\u0000-\u001f\u2028\u2029\u0085]/g,
- ... (134 more removed lines; see GitHub link above)
+         if (lC) DC.adoptedStyleSheets.indexOf(this.sheet) < 0 && (DC.adoptedStyleSheets = [this.sheet, ...DC.adoptedStyleSheets]);
+         else {
+           let CC = "";
+           for (let DC = 0; DC < this.modules.length; DC++) CC += this.modules[DC].getRules() + "\n";
+           this.styleTag.textContent = CC;
+           let lC = DC.head || DC;
+           this.styleTag.parentNode != lC && lC.insertBefore(this.styleTag, lC.firstChild)
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L15038-L15089` → after: `L17225-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R17225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L17225-L17226) · [Before (L15038-L15089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L15038-L15089)

```diff
- 
-       function nM(WW) {
-         let iW = !1;
- 
-         function OW() {
-           iW && (WW.writeTrailingSemicolon(";"), iW = !1)
-         }
-         return {
-           ...WW,
-           writeTrailingSemicolon() {
-             iW = !0
-           },
-           writeLiteral(iW) {
-             OW(), WW.writeLiteral(iW)
-           },
-           writeStringLiteral(iW) {
- ... (36 more removed lines; see GitHub link above)
+       setNonce(CC) {
+         this.styleTag && this.styleTag.getAttribute("nonce") != CC && this.styleTag.setAttribute("nonce", CC)
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L15091-L125586` → after: `L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R17228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L17228) · [Before (L15091-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L15091-L125586)

```diff
- 
-       function uM(WW) {
-         return !!WW.useCaseSensitiveFileNames && WW.useCaseSensitiveFileNames()
-       }
- 
-       function oM(WW) {
-         return Wm(uM(WW))
-       }
- 
-       function dM(WW, iW, OW) {
-         return iW.moduleName || gM(WW, iW.fileName, OW && OW.fileName)
-       }
- 
-       function eM(WW, iW) {
-         return WW.getCanonicalFileName(mL(iW, WW.getCurrentDirectory()))
-       }
- ... (110480 more removed lines; see GitHub link above)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/618.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/618.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L4)

```diff
-   53663: (WW, iW, OW) => {
+   54195: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L6` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L6-L28) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => wW
+       c: () => XD,
+       e: () => TC,
+       ChangeSet: () => dC,
+       i: () => ZD,
+       j: () => OC,
+       k: () => MD,
+       n: () => WC,
+       r: () => UC,
+       u: () => aD,
+       z: () => OD,
+       w: () => VD,
+       A: () => eD,
+       D: () => xD,
+       G: () => NC,
+       J: () => rC,
+       M: () => nD,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L8-L11` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L30-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L8-L11)

```diff
-     var mW = OW(3327),
-       EW = OW(38010),
-       NW = OW(53597),
-       PW = OW.n(NW);
+     let oC = [],
+       aC = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L14-L22` → after: `L34-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L34-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L34-L55) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L14-L22)

```diff
-       return PW().isImportDeclaration(WW) && PW().isStringLiteral(WW.moduleSpecifier) && function(WW) {
-         const iW = WW.importClause;
-         if (!iW) return !0;
-         if (iW.isTypeOnly) return !1;
-         const OW = iW.namedBindings;
-         return !(OW && !PW().isNamespaceImport(OW)) || !!iW.name || OW.elements.some((WW => !WW.isTypeOnly))
-       }(WW) || PW().isExportDeclaration(WW) && WW.moduleSpecifier && PW().isStringLiteral(WW.moduleSpecifier) && function(WW) {
-         return !WW.isTypeOnly && (!WW.exportClause || !PW().isNamedExports(WW.exportClause) || 0 === WW.exportClause.elements.length || WW.exportClause.elements.some((WW => !WW.isTypeOnly)))
-       }(WW) ? WW.moduleSpecifier.text : PW().isImportEqualsDeclaration(WW) && !WW.isTypeOnly && PW().isExternalModuleReference(WW.moduleReference) && WW.moduleReference.expression && PW().isStringLiteral(WW.moduleReference.expression) ? WW.moduleReference.expression.text : PW().i … [truncated]
+       if (CC < 768) return !1;
+       for (let DC = 0, lC = oC.length;;) {
+         let PC = DC + lC >> 1;
+         if (CC < oC[PC]) lC = PC;
+         else {
+           if (!(CC >= aC[PC])) return !0;
+           DC = PC + 1
+         }
+         if (DC == lC) return !1
+       }
+     }
+ 
+     function AC(CC) {
+       return CC >= 127462 && CC <= 127487
+     }(() => {
+       let CC = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L26-L31` → after: `L59-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L59-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L59-L199) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L26-L31)

```diff
-       if (!iW.startsWith("./") && !iW.startsWith("../")) return;
-       const EW = ((WW.includes("/") ? WW.slice(0, WW.lastIndexOf("/") + 1) : "") + iW).split("/"),
-         NW = [];
-       for (const mW of EW)
-         if ("" !== mW && "." !== mW)
-           if (".." !== mW) NW.push(mW);
+       if (DC == CC.length) return DC;
+       DC && hC(CC.charCodeAt(DC)) && kC(CC.charCodeAt(DC - 1)) && DC--;
+       let oC = cC(CC, DC);
+       for (DC += QC(oC); DC < CC.length;) {
+         let aC = cC(CC, DC);
+         if (oC == KC || aC == KC || lC && PC(aC)) DC += QC(aC), oC = aC;
+         else {
+           if (!AC(aC)) break;
+           {
+             let lC = 0,
+               oC = DC - 2;
+             for (; oC >= 0 && AC(cC(CC, oC));) lC++, oC -= 2;
+             if (lC % 2 == 0) break;
+             DC += 2
+           }
+         }
+ ... (125 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L33-L37` → after: `L201-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L201-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L201-L456) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L33-L37)

```diff
-             if (0 === NW.length) return;
-             NW.pop()
-           } const PW = NW.join("/");
-       for (const LW of [PW, `${PW}.ts`, `${PW}.js`])
-         if (LW in OW && !(0, mW.i)(LW)) return LW
+             let CC = DC.length >> 1;
+             lC.push(new yC(DC.slice(0, CC)), new yC(DC.slice(CC)))
+           }
+         } else lC.push(aC)
+       }
+       replace(CC, DC, lC) {
+         if (!(lC instanceof yC)) return super.replace(CC, DC, lC);
+         [CC, DC] = uC(this, CC, DC);
+         let oC = XC(this.text, XC(lC.text, RC(this.text, 0, CC)), DC),
+           aC = this.length + lC.length - (DC - CC);
+         return oC.length <= 32 ? new yC(oC, aC) : iC.from(yC.split(oC, []), aC)
+       }
+       sliceString(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [CC, DC] = uC(this, CC, DC);
+ ... (240 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L41-L57` → after: `L460-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L460-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L460-L689) · [Before (L41-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L41-L57)

```diff
-       const iW = new Set,
-         OW = (0, EW.d)(WW);
-       if (!OW) return [];
-       const mW = [OW],
-         NW = new Set;
-       for (; mW.length > 0;) {
-         const OW = mW.pop();
-         if (!OW || NW.has(OW)) continue;
-         NW.add(OW);
-         const wW = PW().createSourceFile(OW, WW[OW], PW().ScriptTarget.Latest, !1),
-           tW = wW => {
-             const ZW = LW(wW),
-               xW = ZW ? (0, EW.r)(ZW) : null;
-             if (xW) iW.add(xW);
-             else if (ZW) {
-               const iW = cW(OW, ZW, WW);
- ... (1 more removed lines; see GitHub link above)
+       return CC <= 65535 ? String.fromCharCode(CC) : (CC -= 65536, String.fromCharCode(55296 + (CC >> 10), 56320 + (1023 & CC)))
+     }
+ 
+     function sC(CC) {
+       return CC < 65536 ? 1 : 2
+     }
+     const ZC = /\r\n?|\n/;
+     var UC = function(CC) {
+       return CC[CC.Simple = 0] = "Simple", CC[CC.TrackDel = 1] = "TrackDel", CC[CC.TrackBefore = 2] = "TrackBefore", CC[CC.TrackAfter = 3] = "TrackAfter", CC
+     }(UC || (UC = {}));
+     class TC {
+       constructor(CC) {
+         this.sections = CC
+       }
+       get length() {
+         let CC = 0;
+ ... (214 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L59-L61` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L691-L693) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L59-L61)

```diff
-             PW().forEachChild(wW, tW)
-           };
-         tW(wW)
+           }
+         }
+         return new dC(DC, lC)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L63` → after: `L695-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L695-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L695-L704) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L63)

```diff
-       return [...iW].sort()
+       static createSet(CC, DC) {
+         return new dC(CC, DC)
+       }
+     }
+ 
+     function MC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == DC && lC <= 0) return;
+       let aC = CC.length - 2;
+       aC >= 0 && lC <= 0 && lC == CC[aC + 1] ? CC[aC] += DC : aC >= 0 && 0 == DC && 0 == CC[aC] ? CC[aC + 1] += lC : oC ? (CC[aC] += DC, CC[aC + 1] += lC) : CC.push(DC, lC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L65-L66` → after: `L706-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L706-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L706-L1134) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L65-L66)

```diff
-   },
-   53629: WW => {
+ 
+     function IC(CC, DC, lC) {
+       if (0 == lC.length) return;
+       let oC = DC.length - 2 >> 1;
+       if (oC < CC.length) CC[CC.length - 1] = CC[CC.length - 1].append(lC);
+       else {
+         for (; CC.length < oC;) CC.push(rC.empty);
+         CC.push(lC)
+       }
+     }
+ 
+     function eC(CC, DC, lC) {
+       let oC = CC.inserted;
+       for (let aC = 0, PC = 0, AC = 0; AC < CC.sections.length;) {
+         let KC = CC.sections[AC++],
+           LC = CC.sections[AC++];
+ ... (413 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/618.js` (Changed code · before: `L68-L79` → after: `L1136-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-33786f7b44f3671d70c06b95dcf2c42a482e31068e1547734c9bbea23ca3fc67) · [After (L1136-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/618.js#L1136-L2147) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/618.js#L68-L79)

```diff
-       var iW = new Error("Cannot find module '" + WW + "'");
-       throw iW.code = "MODULE_NOT_FOUND", iW
-     }
-     iW.keys = () => [], iW.resolve = iW, iW.id = 53629, WW.exports = iW
-   },
-   53613: () => {},
-   53603: () => {},
-   53631: () => {},
-   53609: () => {},
-   53605: () => {},
-   53601: () => {},
-   53622: () => {}
+       return DC => new PD(DC, CC)
+     }
+     const aD = {
+       highest: oD(0),
+       high: oD(lD),
+       default: oD(DD),
+       low: oD(CD),
+       lowest: oD(pC)
+     };
+     class PD {
+       constructor(CC, DC) {
+         this.inner = CC, this.prec = DC
+       }
+     }
+     class AD {
+       of(CC) {
+ ... (996 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/619.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/619.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/619.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/619.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/619.js#L4-L19)

```diff
-   53646: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       default: () => SW
-     });
-     var mW = OW(62),
-       EW = OW(5488),
-       NW = OW(1782),
-       PW = OW(1089),
-       LW = OW.n(PW),
-       cW = OW(1532),
-       wW = OW(1172),
-       tW = OW(5460),
-       ZW = OW(5467),
-       xW = OW(5470),
-       lW = OW(1283);
- 
+   54269: CC => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/619.js` (Changed code · before: `L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/619.js#L6-L7) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/619.js#L21)

```diff
-       return WW.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       var DC = new Error("Cannot find module '" + CC + "'");
+       throw DC.code = "MODULE_NOT_FOUND", DC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/619.js` (Changed code · before: `L23` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89c) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/619.js#L9-L35) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/619.js#L23)

```diff
-     tW.c.registerLanguage("javascript", ZW.e), tW.c.registerLanguage("typescript", xW.b);
+     DC.keys = () => [], DC.resolve = DC, DC.id = 54269, CC.exports = DC
+   },
+   54323: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC,
+       f: () => aC
+     });
+     const oC = "Sends one question to the AI",
+       aC = {
+         title: oC,
+         "data-asks-ai": !0
+       }
+   },
+   54248: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/619.js` (Changed code · before: `L25-L28` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89c) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/619.js#L37-L41) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/619.js#L25-L28)

```diff
-     function bW(WW, iW) {
-       const OW = AW(WW).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${iW}" title="${OW}" aria-label="${OW}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/619.js` (Changed code · before: `L30-L46` → after: `L43-L4288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89c) · [After (L43-L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/619.js#L43-L4288) · [Before (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/619.js#L30-L46)

```diff
-     function jW(WW, iW) {
-       const OW = [],
-         mW = WW.toLowerCase(),
-         EW = iW.toLowerCase();
-       let NW = 0;
-       for (; NW < WW.length;) {
-         const PW = mW.indexOf(EW, NW);
-         if (-1 === PW) {
-           OW.push(WW.slice(NW));
-           break
-         }
-         PW > NW && OW.push(WW.slice(NW, PW)), OW.push((0, lW.jsx)("mark", {
-           className: "DocsHighlight",
-           children: WW.slice(PW, PW + iW.length)
-         }, PW)), NW = PW + iW.length
-       }
- ... (1 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4230 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/619.js` (Changed code · before: `L48-L414` → after: `L4290-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89cR4290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-794d5c79c7fd89bdcc10e7d2f82f259681c411acd803b7b3d9573fadda58b89c) · [After (L4290-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/619.js#L4290-L4299) · [Before (L48-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/619.js#L48-L414)

```diff
-     var UW = OW(1391),
-       kW = OW(1434),
-       sW = OW(38030),
-       MW = OW(38039);
-     const KW = {
-         clientOptions: {
-           tabStep: "docsClientOptionsTab",
-           tabText: "codeEditor:tutorialClientOptionsTab",
-           pageStep: "docsClientOptions",
-           pageText: "codeEditor:tutorialClientOptions"
-         },
-         apiReference: {
-           tabStep: "docsApiReferenceTab",
-           tabText: "codeEditor:tutorialApiReferenceTab",
-           pageStep: "docsApiReference",
-           pageText: "codeEditor:tutorialApiReference"
- ... (351 more removed lines; see GitHub link above)
+     DC.keys = () => [], DC.resolve = DC, DC.id = 54309, CC.exports = DC
+   },
+   54267: () => {},
+   54300: () => {},
+   54282: () => {},
+   54318: () => {},
+   54292: () => {},
+   54284: () => {},
+   54279: () => {},
+   54305: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/620.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/620.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a847808512ca45e8e2fa16b3e56d84f1bc5f028f5fde00cd6457fdf1fa979aac)

#### 1. `bundles/preprod.bloxd.io/chunks/js/620.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a847808512ca45e8e2fa16b3e56d84f1bc5f028f5fde00cd6457fdf1fa979aacR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a847808512ca45e8e2fa16b3e56d84f1bc5f028f5fde00cd6457fdf1fa979aac) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/620.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/620.js#L4)

```diff
-   53667: (WW, iW, OW) => {
+   54258: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/620.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a847808512ca45e8e2fa16b3e56d84f1bc5f028f5fde00cd6457fdf1fa979aacR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a847808512ca45e8e2fa16b3e56d84f1bc5f028f5fde00cd6457fdf1fa979aac) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/620.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/620.js#L6)

```diff
-       ensureLocalBloxdTypes: () => UW
+       b: () => oC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/620.js` (Changed code · before: `L8-L108` → after: `L8-L7363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a847808512ca45e8e2fa16b3e56d84f1bc5f028f5fde00cd6457fdf1fa979aacR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a847808512ca45e8e2fa16b3e56d84f1bc5f028f5fde00cd6457fdf1fa979aac) · [After (L8-L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/620.js#L8-L7363) · [Before (L8-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/620.js#L8-L108)

```diff
-     var mW = OW(5506),
-       EW = OW(53577),
-       NW = OW(53569),
-       PW = OW(38001),
-       LW = OW(38010),
-       cW = OW(38018);
-     const wW = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
- 
-     function tW(WW) {
-       return WW.replace(/^\//, "")
-     }
- 
-     function ZW(WW) {
- ... (85 more removed lines; see GitHub link above)
+     const oC = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (7340 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/621.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/621.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d89f49c4426dc1d01f4c580072b276424038808c02fb84cfad9ea915c55b6e2b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/621.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d89f49c4426dc1d01f4c580072b276424038808c02fb84cfad9ea915c55b6e2bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d89f49c4426dc1d01f4c580072b276424038808c02fb84cfad9ea915c55b6e2b) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/621.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/621.js#L4-L6)

```diff
-   53803: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       installImageBitmapTextureLoader: () => wW
+   54262: (CC, DC, lC) => {
+     function oC() {
+       return oC = Object.assign ? Object.assign.bind() : function(CC) {
+         for (var DC = 1; DC < arguments.length; DC++) {
+           var lC = arguments[DC];
+           for (var oC in lC)({}).hasOwnProperty.call(lC, oC) && (CC[oC] = lC[oC])
+         }
+         return CC
+       }, oC.apply(null, arguments)
+     }
+     lC.d(DC, {
+       e: () => hC,
+       f: () => KC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/621.js` (Changed code · before: `L8-L10` → after: `L18-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d89f49c4426dc1d01f4c580072b276424038808c02fb84cfad9ea915c55b6e2bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d89f49c4426dc1d01f4c580072b276424038808c02fb84cfad9ea915c55b6e2b) · [After (L18-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/621.js#L18-L121) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/621.js#L8-L10)

```diff
-     var mW = OW(41412),
-       EW = OW(53812),
-       NW = OW(4390);
+     var aC = !1;
+     try {
+       aC = "undefined" !== typeof localStorage
+     } catch (QC) {}
+     var PC = "undefined" !== typeof process,
+       AC = aC && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || PC && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(CC) {
+         return ""
+       };
+ ... (88 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/621.js` (Changed code · before: `L13-L72` → after: `L124-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d89f49c4426dc1d01f4c580072b276424038808c02fb84cfad9ea915c55b6e2bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d89f49c4426dc1d01f4c580072b276424038808c02fb84cfad9ea915c55b6e2b) · [After (L124-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/621.js#L124-L230) · [Before (L13-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/621.js#L13-L72)

```diff
-       if ("string" === typeof WW) {
-         const OW = (0, NW.h)(WW);
-         return OW ? new Blob([(0, NW.c)(OW.base64)], {
-           type: OW.mimeType || iW
-         }) : null
-       }
-       return WW instanceof Blob ? WW : new Blob([WW], {
-         type: iW
-       })
-     }
-     const LW = function(WW, iW, OW, mW) {
-       let NW, LW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
-         cW = arguments.length > 5 ? arguments[5] : void 0,
-         wW = arguments.length > 6 ? arguments[6] : void 0;
-       try {
-         NW = PW(WW, LW)
- ... (44 more removed lines; see GitHub link above)
+       return function() {
+         for (var lC = arguments.length, oC = new Array(lC), aC = 0; aC < lC; aC++) oC[aC] = arguments[aC];
+         var PC = DC.apply(void 0, oC),
+           KC = "string" === typeof PC ? PC.slice(0, 80) + "..." : PC;
+         return AC.apply(void 0, ["> " + CC].concat(oC)), AC("< " + KC), PC
+       }
+     }
+     var bC = function(CC) {
+         return oC({}, CC.getDefaultCompilerOptions(), {
+           jsx: CC.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+           module: CC.ModuleKind.ESNext,
+           suppressOutputPathCheck: !0,
+           skipLibCheck: !0,
+           skipDefaultLibCheck: !0
+ ... (91 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/622.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/622.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L4-L62` → after: `L4-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L4-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L4-L2276) · [Before (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L4-L62)

```diff
-   53878: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => NW
-     });
-     var mW = OW(53868),
-       EW = OW(53885);
- 
-     function NW(WW) {
-       (0, EW.d)(WW), (0, mW.s)(WW);
-       const iW = WW._surfaces;
-       for (const OW of iW) OW._renderingContexts.length = 0, OW._ro?.disconnect(), OW._context.unconfigure();
-       iW.length = 0;
-       try {
-         WW._disposeManagedResources?.(), WW._disposeStorageBuffers?.()
-       } finally {
-         WW._device.destroy()
- ... (43 more removed lines; see GitHub link above)
+   54276: (CC, DC, lC) => {
+     var oC = "/index.js",
+       aC = {};
+     (CC => {
+       var DC = Object.defineProperty,
+         aC = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (CC, lC) => {
+           for (var oC in lC) DC(CC, oC, {
+             get: lC[oC],
+             enumerable: !0
+           })
+         }),
+         PC = {};
+       aC(PC, {
+         ANONYMOUS: () => z_,
+         AccessFlags: () => LP,
+         AssertionLevel: () => Rl,
+ ... (2257 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L64-L206` → after: `L2278-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2278-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2278-L2289) · [Before (L64-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L64-L206)

```diff
-         });
-       return AW._eager = !0, {
-         engine: WW,
-         canvas: iW,
-         format: tW,
-         msaaSamples: lW,
-         scRT: AW,
-         maxDevicePixelRatio: OW?.maxDevicePixelRatio ?? 1 / 0,
-         _uniqueId: LW++,
-         _context: cW,
-         _configureFormat: wW,
-         _alphaMode: xW,
-         _renderingContexts: []
-       }
-     }
- 
- ... (127 more removed lines; see GitHub link above)
+       }
+ 
+       function kC(CC, DC) {
+         if (void 0 !== CC)
+           for (let lC = CC.length - 1; lC >= 0; lC--) {
+             const oC = DC(CC[lC], lC);
+             if (oC) return oC
+           }
+       }
+ 
+       function QC(CC, DC) {
+         if (void 0 !== CC)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L209` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2337) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L209)

```diff
-             iW._update(), mW += iW._drawCallsPre + iW._record()
+             if (DC(lC, oC)) return lC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L212` → after: `L2419-L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2419-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2419-L2441) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L212)

```diff
-         const iW = WW._currentEncoder;
+         return lC
+       }
+ 
+       function* TC(CC, DC) {
+         for (const lC of CC) yield DC(lC)
+       }
+ 
+       function dC(CC, DC) {
+         if (void 0 !== CC)
+           for (let lC = 0; lC < CC.length; lC++) {
+             const oC = CC[lC],
+               aC = DC(oC, lC);
+             if (oC !== aC) {
+               const oC = CC.slice(0, lC);
+               for (oC.push(aC), lC++; lC < CC.length; lC++) oC.push(DC(CC[lC], lC));
+               return oC
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L215-L415` → after: `L2444-L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2444-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2444-L2447) · [Before (L215-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L215-L415)

```diff
-           mW._captureService?.(mW, iW)
-         }
-         WW._gpuTimerEnd?.(iW), WW._cbs[0] = iW.finish(), WW._device.queue.submit(WW._cbs), WW._flushGpuRetirements?.(WW), WW.drawCallCount = mW, WW._gpuTimerResolve?.()
-       } finally {
-         WW._currentEncoder = void 0
-       }
-     }
-   },
-   53828: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => EW,
-       e: () => NW,
-       h: () => mW
-     });
-     var mW = globalThis.GPUTextureUsage,
-       EW = globalThis.GPUBufferUsage,
- ... (185 more removed lines; see GitHub link above)
+           oC && (ll(oC) ? bD(DC, oC) : DC.push(oC))
+         }
+         return DC
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L417-L570` → after: `L2449-L2467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2449-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2449-L2467) · [Before (L417-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L417-L570)

```diff
-     function LW(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-       const EW = WW._device,
-         NW = mW ??= new WeakMap;
-       let LW = NW.get(EW);
-       LW || NW.set(EW, LW = new Map);
-       let cW = OW;
-       for (const mW in PW) {
-         const WW = mW;
-         cW += `:${iW[WW]??PW[WW]}`
-       }
-       let wW = LW.get(cW);
-       return wW || LW.set(cW, wW = EW.createSampler(iW)), wW
-     }
-   },
- ... (138 more removed lines; see GitHub link above)
+       function IC(CC, DC) {
+         let lC;
+         if (void 0 !== CC)
+           for (let oC = 0; oC < CC.length; oC++) {
+             const aC = DC(CC[oC], oC);
+             aC && (lC = ll(aC) ? bD(lC, aC) : KD(lC, aC))
+           }
+         return lC ?? vC
+       }
+ 
+       function eC(CC, DC) {
+         const lC = [];
+         if (void 0 !== CC)
+           for (let oC = 0; oC < CC.length; oC++) {
+             const aC = DC(CC[oC], oC);
+             aC && (ll(aC) ? bD(lC, aC) : lC.push(aC))
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L572-L574` → after: `L2469-L2470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2469-L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2469-L2470) · [Before (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L572-L574)

```diff
-     function yW(WW, iW, OW, mW, EW) {
-       WW.fill(0);
-       const NW = function(WW, iW) {
+       function* qC(CC, DC) {
+         for (const lC of CC) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L576-L578` → after: `L2472-L2479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2472-L2479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2472-L2479) · [Before (L576-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L576-L578)

```diff
-           if (WW._vpVer === OW && WW._vpAspect === iW) return WW._vpCache;
-           const mW = WW._vpCache;
-           return function(WW, iW, OW, mW, EW, NW) {
+           CC && (yield* CC)
+         }
+       }
+ 
+       function tC(CC, DC) {
+         let lC;
+         if (void 0 !== CC)
+           for (let oC = 0; oC < CC.length; oC++) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L709-L753` → after: `L2482-L2507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2482-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2482-L2507) · [Before (L709-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L709-L753)

```diff
-             return PW.end(), cW
-           }(ZW, iW, cW),
-           dispose() {
-             if (ZW._disposed) return;
-             ZW._disposed = !0;
-             const iW = ZW._pendingMeshes;
-             iW && (iW.length = 0);
-             for (const WW of ZW._renderables) ZW._retireRenderable?.(ZW.engine, WW);
-             ZW._passes.length = ZW._opaqueBindings.length = ZW._directBindings.length = 0, ZW._transparentBindings.length = ZW._renderables.length = ZW._ob.length = 0, ZW._ownsTargets && ((0, mW.h)(WW.rt), (0, mW.h)(WW.rst)), WW.depth?._eager || (0, mW.h)(WW.depth);
-             const OW = ZW._sceneUBO;
-             (0, lW.g)(ZW.engine, (() => OW.destroy())), ZW._batchState?._release(ZW.engine), ZW._batchState = void 0
-           }
-         };
-       return ZW
-     }
- 
- ... (29 more removed lines; see GitHub link above)
+             (lC || aC !== PC || ll(PC)) && (lC || (lC = CC.slice(0, oC)), ll(PC) ? bD(lC, PC) : lC.push(PC))
+           }
+         return lC ?? CC
+       }
+ 
+       function FC(CC, DC) {
+         const lC = [];
+         for (let oC = 0; oC < CC.length; oC++) {
+           const aC = DC(CC[oC], oC);
+           if (void 0 === aC) return;
+           lC.push(aC)
+         }
+         return lC
+       }
+ 
+       function JC(CC, DC) {
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L755-L756` → after: `L2509-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2509-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2509-L2510) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L755-L756)

```diff
-           const iW = OW.bind(WW.engine, WW._targetSignature);
-           wW._batchState = WW._targetSignature._collectBatches?.(wW._batchState, iW), OW.isTransparent || OW._transmissive ? xW.push(iW) : OW._direct ? ZW.push(iW) : tW.push(iW)
+           const CC = DC(lC);
+           void 0 !== CC && (yield CC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L762-L767` → after: `L2513-L2528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2513-L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2513-L2528) · [Before (L762-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L762-L767)

```diff
-       return OW && (! function(WW, iW) {
-         const OW = WW._config,
-           mW = WW._colorAttachment;
-         mW.view = iW._colorView, WW._renderPassDescriptor.colorAttachments = iW._colorView ? [mW] : [];
-         const EW = OW.depth ?? iW,
-           NW = EW._depthView;
+ 
+       function VC(CC, DC, lC) {
+         if (CC.has(DC)) return CC.get(DC);
+         const oC = lC();
+         return CC.set(DC, oC), oC
+       }
+ 
+       function HC(CC, DC) {
+         return !CC.has(DC) && (CC.add(DC), !0)
+       }
+ 
+       function* WC(CC) {
+         yield CC
+       }
+ 
+       function mC(CC, DC, lC) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L769-L864` → after: `L2530-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2530-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2530-L2546) · [Before (L769-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L769-L864)

```diff
-         if (NW) {
-           const WW = EW._descriptor,
-             iW = (OW.depth ? EW._eager : !1 === OW.depthClear) ? "load" : "clear";
-           PW = {
-             view: NW,
-             depthClearValue: WW.depthClearValue ?? 0,
-             depthLoadOp: iW,
-             depthStoreOp: "store"
-           }, WW.dFormat?.includes("stencil") && (PW.stencilClearValue = 0, PW.stencilLoadOp = iW, PW.stencilStoreOp = "store")
-         }
-         WW._renderPassDescriptor.depthStencilAttachment = PW
-       }(WW, LW), WW._updateContext.targetWidth = LW._width, WW._updateContext.targetHeight = LW._height), EW && (Object.assign(WW, wW), cW?._release(WW.engine, [wW._batchState])), wW
-     }
- 
-     function uW(WW, iW) {
-       const OW = WW.engine,
- ... (80 more removed lines; see GitHub link above)
+         if (void 0 !== CC) {
+           oC = [];
+           const aC = CC.length;
+           let PC, AC, KC = 0,
+             LC = 0;
+           for (; KC < aC;) {
+             for (; LC < aC;) {
+               if (AC = DC(CC[LC], LC), 0 === LC) PC = AC;
+               else if (AC !== PC) break;
+               LC++
+             }
+             if (KC < LC) {
+               const DC = lC(CC.slice(KC, LC), PC, KC, LC);
+               DC && oC.push(DC), KC = LC
+             }
+             PC = AC, LC++
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L866-L868` → after: `L2548-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2548-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2548-L2564) · [Before (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L866-L868)

```diff
-         if (cW._w?.(OW)) {
-           (NW ??= []).push([OW, iW]);
-           continue
+         return oC
+       }
+ 
+       function fC(CC, DC) {
+         if (void 0 === CC) return;
+         const lC = new Map;
+         return CC.forEach(((CC, oC) => {
+           const [aC, PC] = DC(oC, CC);
+           lC.set(aC, PC)
+         })), lC
+       }
+ 
+       function GC(CC, DC) {
+         if (void 0 !== CC) {
+           if (void 0 === DC) return CC.length > 0;
+           for (let lC = 0; lC < CC.length; lC++)
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L870-L872` → after: `L2566-L2569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2566-L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2566-L2569) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L870-L872)

```diff
-         const tW = WW._meshDisposables.get(OW);
-         tW && (WW._meshDisposables.delete(OW), (0, lW.g)(WW.surface.engine, (() => tW.forEach((WW => WW())))));
-         const ZW = cW.o;
+         return !1
+       }
+ 
+       function gC(CC, DC, lC) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L874-L879` → after: `L2571-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2571-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2571-L2597) · [Before (L874-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L874-L879)

```diff
-         for (let WW = PW.length; WW--;) PW[WW].mesh === OW && (xW = PW.splice(WW, 1)[0]);
-         iW._csmGen = -~iW._csmGen;
-         const AW = wW(WW, OW);
-         if (ZW) {
-           const WW = ZW.indexOf(xW);
-           WW < 0 ? ZW.push(AW) : ZW[WW] = AW
+         for (let aC = 0; aC < CC.length; aC++) DC(CC[aC]) ? oC = void 0 === oC ? aC : oC : void 0 !== oC && (lC(oC, aC), oC = void 0);
+         void 0 !== oC && lC(oC, CC.length)
+       }
+ 
+       function zC(CC, DC) {
+         return void 0 === DC || 0 === DC.length ? CC : void 0 === CC || 0 === CC.length ? DC : [...CC, ...DC]
+       }
+ 
+       function YC(CC, DC) {
+         return DC
+       }
+ 
+       function NC(CC) {
+         return CC.map(YC)
+       }
+ 
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L881` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2599) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L881)

```diff
-         mW = PW.push(AW)
+         return PC.sort(), PC.map((DC => CC[DC]))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L883-L948` → after: `L2601-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2601-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2601-L2621) · [Before (L883-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L883-L948)

```diff
-       if (mW && (PW.sort(((WW, iW) => WW.order - iW.order)), WW._renderableVersion++, WW._materialEpoch++), iW.length = 0, !NW) return EW;
-       const LW = NW;
-       return OW.e(680).then((() => OW(64503))).then((iW => {
-         let {
-           C: OW
-         } = iW;
-         return OW(WW, LW, EW)
-       }), (iW => {
-         const OW = WW._runtimeBuilds;
-         OW ? OW._x(iW) : console.error(iW)
-       }))
-     }
-     var gW = null;
- 
-     function DW(WW, iW) {
-       const OW = WW.engine,
- ... (50 more removed lines; see GitHub link above)
+ 
+       function CD(CC, DC, lC) {
+         return 0 === CC.length ? [] : 1 === CC.length ? CC.slice() : lC ? pC(CC, DC, lC) : function(CC, DC) {
+           const lC = [];
+           for (let oC = 0; oC < CC.length; oC++) cD(lC, CC[oC], DC);
+           return lC
+         }(CC, DC)
+       }
+ 
+       function DD() {
+         return []
+       }
+ 
+       function lD(CC, DC, lC, oC, aC) {
+         if (0 === CC.length) return CC.push(DC), !0;
+         const PC = BD(CC, DC, hl, lC);
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L950-L971` → after: `L2623-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2623-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2623-L2640) · [Before (L950-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L950-L971)

```diff
-         },
-         PW = function() {
-           const WW = {
-             _tasks: [],
-             _currentProcessedTask: null,
-             build() {
-               for (let iW = 0; iW < WW._tasks.length; iW++) NW(WW, WW._tasks[iW]);
-               for (const iW of WW._tasks)
-                 for (const WW of iW._passes) WW._initialize()
-             },
-             execute() {
-               let iW = 0;
-               for (const OW of WW._tasks)
-                 if (!1 !== OW.executionEnabled)
-                   if (OW.execute) iW += OW.execute();
-                   else
- ... (6 more removed lines; see GitHub link above)
+           return CC.splice(~PC, 0, DC), !0
+         }
+         return !!aC && (CC.splice(PC, 0, DC), !0)
+       }
+ 
+       function oD(CC, DC, lC) {
+         return function(CC, DC) {
+           if (0 === CC.length) return vC;
+           let lC = CC[0];
+           const oC = [lC];
+           for (let aC = 1; aC < CC.length; aC++) {
+             const PC = CC[aC];
+             switch (DC(PC, lC)) {
+               case !0:
+               case 0:
+                 continue;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L973` → after: `L2642-L2643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2642-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2642-L2643) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L973)

```diff
-           };
+             oC.push(lC = PC)
+           }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L975-L1203` → after: `L2645-L2729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2645-L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2645-L2729) · [Before (L975-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L975-L1203)

```diff
-         }();
-       if (EW._frameGraph = PW, !1 !== iW?.defaultRenderTask) {
-         const iW = WW.msaaSamples > 1,
-           NW = iW ? (0, mW.c)({
-             lbl: "scene-color",
-             format: WW.format,
-             dFormat: "depth24plus-stencil8",
-             samples: WW.msaaSamples,
-             size: WW
-           }) : WW.scRT,
-           LW = iW ? void 0 : (0, mW.c)({
-             lbl: "scene-depth",
-             dFormat: "depth24plus-stencil8",
-             samples: 1,
-             size: WW
-           });
- ... (213 more removed lines; see GitHub link above)
+         }(kD(CC, DC), lC ?? DC ?? Ul)
+       }
+ 
+       function aD(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : El;
+         if (void 0 === CC || void 0 === DC) return CC === DC;
+         if (CC.length !== DC.length) return !1;
+         for (let oC = 0; oC < CC.length; oC++)
+           if (!lC(CC[oC], DC[oC], oC)) return !1;
+         return !0
+       }
+ 
+       function PD(CC) {
+         let DC;
+         if (void 0 !== CC)
+           for (let lC = 0; lC < CC.length; lC++) {
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L1205-L1303` → after: `L2731-L121175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R2731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L2731-L121175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L2731-L121175) · [Before (L1205-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L1205-L1303)

```diff
-     var PW = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
-       LW = null,
-       cW = null,
-       wW = null,
-       tW = null,
-       ZW = null;
- 
-     function xW(WW) {
-       const iW = WW._device;
-       iW !== ZW && (LW?.clear(), LW = null, cW = null, wW = null, tW = null, ZW = null, ZW = iW), cW ??= iW.createShaderModule({
-         code: PW
-       }), wW ??= function(WW) {
-         return (0, EW.b)(WW, NW)
-       }(WW), tW ??= iW.createBindGroupLayout({
-         entries: [{
-           binding: 0,
- ... (83 more removed lines; see GitHub link above)
+ 
+       function iD(CC) {
+         return void 0 === CC || 0 === CC.length ? void 0 : CC[0]
+       }
+ 
+       function XD(CC) {
+         if (void 0 !== CC)
+           for (const DC of CC) return DC
+       }
+ 
+       function RD(CC) {
+         return Xo.assert(0 !== CC.length), CC[0]
+       }
+ 
+       function ED(CC) {
+         for (const DC of CC) return DC;
+ ... (118429 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/622.js` (Changed code · before: `L1305-L1314` → after: `L121177-L125585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4R121177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-05d97eb12c63c1cf26ecdab637c57729f2e934747862cbea95bbda62601fb7b4) · [After (L121177-L125585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/622.js#L121177-L125585) · [Before (L1305-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/622.js#L1305-L1314)

```diff
-         ZW.setPipeline(NW), ZW.setBindGroup(0, cW), ZW.draw(3), ZW.end()
-       }
-     }
-   },
-   53853: (WW, iW, OW) => {
-     function mW(WW, iW) {
-       return Math.floor(Math.log2(Math.max(WW, iW))) + 1
-     }
-     OW.d(iW, {
-       d: () => mW
+           const PC = new cxC(CC, oC, this, aC.config.cachedDirectoryStructureHost, DC);
+           return Xo.assert(!this.configuredProjects.has(oC)), this.configuredProjects.set(oC, PC), this.createConfigFileWatcherForParsedConfig(CC, oC, PC), PC
+         }
+         loadConfiguredProject(CC, DC) {
+           var lC, oC;
+           null == (lC = oa) || lC.push(oa.Phase.Session, "loadConfiguredProject", {
+             configFilePath: CC.canonicalConfigFilePath
+           }), this.sendProjectLoadingStartEvent(CC, DC);
+           const aC = wEC(CC.getConfigFilePath()),
+             PC = this.ensureParsedConfigUptoDate(aC, CC.canonicalConfigFilePath, this.configFileExistenceInfoCache.get(CC.canonicalConfigFilePath), CC),
+             AC = PC.config.parsedCommandLine;
+           Xo.assert(!!AC.fileNames);
+           const KC = AC.options;
+           CC.projectOptions || (CC.projectOptions = {
+             configHasExtendsProperty: void 0 !== AC.raw.extends,
+             configHasFilesProperty: void 0 !== AC.raw.files,
+ ... (4393 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/623.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/623.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/623.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/623.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/623.js#L4)

```diff
-   53924: (WW, iW, OW) => {
+   54350: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/623.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/623.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/623.js#L6)

```diff
-       parseShaderPack: () => mW
+       collectImportedWorldCodePluginNames: () => vC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/623.js` (Changed code · before: `L10-L15` → after: `L14-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27) · [After (L14-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/623.js#L14-L61) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/623.js#L10-L15)

```diff
-       var iW, OW;
-       const mW = WW.get("shaderPackUrl"),
-         EW = null !== (iW = WW.get("shaderPackMode")) && void 0 !== iW ? iW : "strict";
-       if (null === mW) {
-         if (WW.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
+       return AC().isImportDeclaration(CC) && AC().isStringLiteral(CC.moduleSpecifier) && function(CC) {
+         const DC = CC.importClause;
+         if (!DC) return !0;
+         if (DC.isTypeOnly) return !1;
+         const lC = DC.namedBindings;
+         return !(lC && !AC().isNamespaceImport(lC)) || !!DC.name || lC.elements.some((CC => !CC.isTypeOnly))
+       }(CC) || AC().isExportDeclaration(CC) && CC.moduleSpecifier && AC().isStringLiteral(CC.moduleSpecifier) && function(CC) {
+         return !CC.isTypeOnly && (!CC.exportClause || !AC().isNamedExports(CC.exportClause) || 0 === CC.exportClause.elements.length || CC.exportClause.elements.some((CC => !CC.isTypeOnly)))
+       }(CC) ? CC.moduleSpecifier.text : AC().isImportEqualsDeclaration(CC) && !CC.isTypeOnly && AC().isExternalModuleReference(CC.moduleReference) && CC.moduleReference.expression && AC().isStringLiteral(CC.moduleReference.expression) ? CC.moduleReference.expression.text : AC().i … [truncated]
+     }
+ 
+     function LC(CC, DC, lC) {
+       if (!DC.startsWith("./") && !DC.startsWith("../")) return;
+       const aC = ((CC.includes("/") ? CC.slice(0, CC.lastIndexOf("/") + 1) : "") + DC).split("/"),
+         PC = [];
+       for (const oC of aC)
+ ... (32 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/623.js` (Changed code · before: `L17-L26` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/623.js#L63) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/623.js#L17-L26)

```diff
-       if ("lite" !== WW.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(WW) {
-           return "strict" === WW || "allow" === WW
-         }(EW)) throw new Error(`Unknown shaderPackMode "${EW}" - use strict or allow`);
-       const NW = (null !== (OW = WW.get("variants")) && void 0 !== OW ? OW : "").split(",").find((WW => WW.trim().startsWith("liteShaderPack")));
-       if (void 0 !== NW) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${NW.trim()}`);
-       return {
-         url: mW,
-         mode: EW
-       }
+       return [...DC].sort()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/623.js` (Changed code · before: `L28` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f1bf3551a628ef9935278863ca1b69614195191a0e0976a7c3fd87602a73ba27) · [After (L65-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/623.js#L65-L79) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/623.js#L28)

```diff
-   }
+   },
+   54309: CC => {
+     function DC(CC) {
+       var DC = new Error("Cannot find module '" + CC + "'");
+       throw DC.code = "MODULE_NOT_FOUND", DC
+     }
+     DC.keys = () => [], DC.resolve = DC, DC.id = 54309, CC.exports = DC
+   },
+   54300: () => {},
+   54282: () => {},
+   54318: () => {},
+   54292: () => {},
+   54284: () => {},
+   54279: () => {},
+   54305: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/624.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/624.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L4-L6)

```diff
-   53951: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => wW
+   54331: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => nC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L8-L156` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L8-L18) · [Before (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L8-L156)

```diff
-     var mW = OW(38241),
-       EW = OW(38285),
-       NW = OW(41506),
-       PW = OW(38249),
-       LW = OW(38372);
-     class cW {
-       constructor(WW, iW, OW, mW) {
-         this.name = WW, this.worldAxisForNormal = iW, this.worldAxisForFileX = OW, this.worldAxisForFileY = mW
-       }
-     }
-     class wW {
-       static _NearestPow2Floor(WW) {
-         return WW <= 1 ? 1 : 1 << Math.floor(Math.log2(WW))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(WW) {
-         if (!WW.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(5878),
+       PC = lC(1929),
+       AC = lC(1214),
+       KC = lC.n(AC),
+       LC = lC(1700),
+       vC = lC(1312),
+       bC = lC(5845),
+       cC = lC(5862),
+       hC = lC(5865),
+       kC = lC(1431);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L159` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L21) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L159)

```diff
-       return WW.charCodeAt(0) + (WW.charCodeAt(1) << 8) + (WW.charCodeAt(2) << 16) + (WW.charCodeAt(3) << 24)
+       return CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L161-L184` → after: `L23-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L23-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L23-L103) · [Before (L161-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L161-L184)

```diff
-     const tW = wW("DXT1"),
-       ZW = wW("DXT3"),
-       xW = wW("DXT5"),
-       lW = wW("DX10");
-     class AW {
-       static GetDDSInfo(WW) {
-         const iW = new Int32Array(WW.buffer, WW.byteOffset, 31),
-           OW = new Int32Array(WW.buffer, WW.byteOffset, 35);
-         let mW = 1;
-         iW[2] & LW && (mW = Math.max(1, iW[7]));
-         const EW = iW[21],
-           NW = EW === lW ? OW[32] : 0;
-         let PW = 0;
-         switch (EW) {
-           case 113:
-             PW = 2;
- ... (8 more removed lines; see GitHub link above)
+     bC.d.registerLanguage("javascript", cC.d), bC.d.registerLanguage("typescript", hC.d);
+ 
+     function rC(CC, DC) {
+       const lC = QC(CC).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${DC}" title="${lC}" aria-label="${lC}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+     }
+ 
+     function yC(CC, DC) {
+       const lC = [],
+         oC = CC.toLowerCase(),
+         aC = DC.toLowerCase();
+       let PC = 0;
+       for (; PC < CC.length;) {
+         const AC = oC.indexOf(aC, PC);
+         if (-1 === AC) {
+           lC.push(CC.slice(PC));
+ ... (65 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L186-L188` → after: `L105-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L105-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L105-L167) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L186-L188)

```diff
-             if (2 === NW) {
-               PW = 1;
-               break
+             return lC.sort(((CC, DC) => DC.matchCount - CC.matchCount)), lC
+           }(TC)), [TC]),
+           YC = gC ? null !== (DC = null !== (lC = null === (AC = zC.find((CC => CC.doc.id === BC))) || void 0 === AC ? void 0 : AC.doc) && void 0 !== lC ? lC : null === (cC = zC[0]) || void 0 === cC ? void 0 : cC.doc) && void 0 !== DC ? DC : null : null !== (hC = aC.d.find((CC => … [truncated]
+           {
+             t: NC
+           } = (0, vC.E)(),
+           pC = NC("codeEditor:copySnippet"),
+           CD = (0, oC.useMemo)((() => YC ? function(CC, DC, lC, oC) {
+             let aC = DC;
+             aC = aC.replace(/\r\n/g, "\n");
+             const PC = [];
+             aC = aC.replace(/```(\w*)\n([\s\S]*?)```/g, ((CC, DC, oC) => {
+               const aC = PC.length;
+               let AC = QC(oC);
+               try {
+                 AC = bC.d.highlight(oC.trimEnd(), {
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L190-L211` → after: `L169-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L169-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L169-L189) · [Before (L190-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L190-L211)

```diff
-         }
-         return {
-           width: iW[4],
-           height: iW[3],
-           mipmapCount: mW,
-           isFourCC: 4 === (4 & iW[20]),
-           isRGB: 64 === (64 & iW[20]),
-           isLuminance: (iW[20] & cW) === cW,
-           isCube: 512 === (512 & iW[28]),
-           isCompressed: EW === tW || EW === ZW || EW === xW,
-           dxgiFormat: NW,
-           textureType: PW
-         }
-       }
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(WW, iW, OW, mW, EW, NW) {
-         const LW = new Float32Array(mW),
- ... (6 more removed lines; see GitHub link above)
+             return aC
+           }(YC.id, YC.content, pC, gC ? TC : void 0) : ""), [YC, pC, gC, TC]);
+         (0, oC.useEffect)((() => {
+           const CC = UC.current;
+           if (!CC) return;
+           const DC = CC => {
+             var DC, lC, oC, aC, PC;
+             const AC = null === (DC = (lC = CC.target).closest) || void 0 === DC ? void 0 : DC.call(lC, ".DocsCopyButton");
+             if (!AC) return;
+             CC.preventDefault(), CC.stopPropagation();
+             const KC = null !== (oC = null === (aC = AC.parentElement) || void 0 === aC || null === (PC = aC.querySelector("code")) || void 0 === PC ? void 0 : PC.textContent) && void 0 !== oC ? oC : "";
+             navigator.clipboard.writeText(KC.trimEnd()).then((() => {
+               AC.classList.add("Copied"), setTimeout((() => {
+                 AC.classList.remove("Copied")
+               }), 1500)
+             })).catch((CC => {
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L213-L258` → after: `L191-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L191-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L191-L255) · [Before (L213-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L213-L258)

```diff
-         return LW
-       }
-       static _GetHalfFloatRGBAArrayBuffer(WW, iW, OW, mW, EW, NW) {
-         if (AW.StoreLODInAlphaChannel) {
-           const LW = new Uint16Array(mW),
-             cW = new Uint16Array(EW, OW);
-           let wW = 0;
-           for (let OW = 0; OW < iW; OW++)
-             for (let iW = 0; iW < WW; iW++) {
-               const mW = 4 * (iW + OW * WW);
-               LW[wW] = cW[mW], LW[wW + 1] = cW[mW + 1], LW[wW + 2] = cW[mW + 2], LW[wW + 3] = (0, PW.k)(NW), wW += 4
-             }
-           return LW
-         }
-         return new Uint16Array(EW, OW, mW)
-       }
- ... (30 more removed lines; see GitHub link above)
+         }), []);
+         const [DD, lD] = (0, oC.useState)(0);
+         (0, oC.useEffect)((() => {
+           if (!gC || !UC.current) return void lD(0);
+           const CC = UC.current.querySelectorAll(".DocsHighlight").length;
+           lD(CC)
+         }), [gC, CD]), (0, oC.useEffect)((() => {
+           if (null === eC || !UC.current) return;
+           qC(null);
+           const CC = UC.current.querySelectorAll(".DocsHighlight");
+           if (0 === CC.length) return;
+           const DC = Math.min(eC, CC.length - 1);
+           IC(DC), CC.forEach((CC => {
+             CC.classList.remove("DocsHighlightActive")
+           })), CC[DC].classList.add("DocsHighlightActive"), CC[DC].scrollIntoView({
+             block: "center",
+ ... (49 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L260-L269` → after: `L257-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L257-L264) · [Before (L260-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L260-L269)

```diff
-         return LW
-       }
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(WW, iW, OW, EW, NW, LW) {
-         const cW = new Uint8Array(EW),
-           wW = new Uint16Array(NW, OW);
-         let tW = 0;
-         for (let ZW = 0; ZW < iW; ZW++)
-           for (let iW = 0; iW < WW; iW++) {
-             const OW = 4 * (iW + ZW * WW);
-             cW[tW] = 255 * (0, mW.Clamp)((0, PW.d)(wW[OW])), cW[tW + 1] = 255 * (0, mW.Clamp)((0, PW.d)(wW[OW + 1])), cW[tW + 2] = 255 * (0, mW.Clamp)((0, PW.d)(wW[OW + 2])), AW.StoreLODInAlphaChannel ? cW[tW + 3] = LW : cW[tW + 3] = 255 * (0, mW.Clamp)((0, PW.d)(wW[OW + 3])), tW … [truncated]
+         }), [AD, KD]);
+         const vD = (0, oC.useCallback)((CC => {
+           if (CC) {
+             const [DC, lC] = CC.slice(1).split("-");
+             lC && (HC.current = {
+               docId: DC,
+               subsection: lC
+             }), DC && aD(DC)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L271-L401` → after: `L266-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L266-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L266-L302) · [Before (L271-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L271-L401)

```diff
-         return cW
-       }
-       static _GetRGBAArrayBuffer(WW, iW, OW, mW, EW, NW, PW, LW, cW) {
-         const wW = new Uint8Array(mW),
-           tW = new Uint8Array(EW, OW);
-         let ZW = 0;
-         for (let xW = 0; xW < iW; xW++)
-           for (let iW = 0; iW < WW; iW++) {
-             const OW = 4 * (iW + xW * WW);
-             wW[ZW] = tW[OW + NW], wW[ZW + 1] = tW[OW + PW], wW[ZW + 2] = tW[OW + LW], wW[ZW + 3] = tW[OW + cW], ZW += 4
-           }
-         return wW
-       }
-       static _ExtractLongWordOrder(WW) {
-         return 0 === WW || 255 === WW || -16777216 === WW ? 0 : 1 + AW._ExtractLongWordOrder(WW >> 8)
-       }
- ... (115 more removed lines; see GitHub link above)
+         }), [aD]);
+         (0, oC.useEffect)((() => {
+           const CC = HC.current;
+           CC && BC === CC.docId && (setTimeout((() => {
+             PD(CC.subsection)
+           }), 0), HC.current = null)
+         })), (0, oC.useEffect)((() => {
+           if (!UC.current) return;
+           UC.current.querySelectorAll("a.DocsAnchor").forEach((CC => {
+             CC.addEventListener("click", (DC => {
+               DC.preventDefault(), vD(CC.dataset.id)
+             }))
+           }))
+         }), [BC, vD]);
+         const bD = Object.values(xC).find((CC => (null === CC || void 0 === CC ? void 0 : CC.pageStep) === WC));
+         return (0, kC.jsx)(RC.i, {
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/624.js` (Changed code · before: `L403-L429` → after: `L304-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3bd5c22d7f60c02d230f721d301b447446874398bd95d4ee293074bc9a04308e) · [After (L304-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/624.js#L304-L413) · [Before (L403-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/624.js#L403-L429)

```diff
-                 mW && WW._uploadDataToTextureDirectly(iW, mW, EW, NW)
-               } else if (mW.isRGB) iW.type = 0, 24 === uW ? (iW.format = 4, hW = KW * SW * 3, yW = AW._GetRGBArrayBuffer(KW, SW, OW.byteOffset + YW, hW, OW.buffer, eW, vW, gW), WW._uploadDataToTextureDirectly(iW, yW, EW, NW)) : (iW.format = 5, hW = KW * SW * 4, yW = AW._GetRGBAAr … [truncated]
-               else if (mW.isLuminance) {
-                 const mW = WW._getUnpackAlignement(),
-                   PW = KW;
-                 hW = Math.floor((KW + mW - 1) / mW) * mW * (SW - 1) + PW, yW = AW._GetLuminanceArrayBuffer(KW, SW, OW.byteOffset + YW, hW, OW.buffer), iW.format = 1, iW.type = 0, WW._uploadDataToTextureDirectly(iW, yW, EW, NW)
-               } else hW = Math.max(4, KW) / 4 * Math.max(4, SW) / 4 * nW, yW = new Uint8Array(OW.buffer, OW.byteOffset + YW, hW), iW.type = 0, WW._uploadCompressedDataToTextureDirectly(iW, HW, KW, SW, yW, EW, NW)
-             }
-             YW += uW ? KW * SW * (uW / 8) : hW, KW *= .5, SW *= .5, KW = Math.max(1, KW), SW = Math.max(1, SW)
-           }
-           if (void 0 !== bW) break
-         }
-         UW && UW.length > 0 ? mW.sphericalPolynomial = NW.b.ConvertCubeMapToSphericalPolynomial({
-           size: sW[4],
-           right: UW[0],
-           left: UW[1],
- ... (11 more removed lines; see GitHub link above)
+               }, mC), (0, kC.jsx)("div", {
+                 className: "DocsNavList",
+                 children: gC ? zC.map((CC => (0, kC.jsxs)("div", {
+                   className: KC()("DocsNavItem", "SearchResult", {
+                     Active: CC.doc.id === (null === YC || void 0 === YC ? void 0 : YC.id)
+                   }),
+                   "data-pad-focusable": !0,
+                   onClick: () => {
+                     aD(CC.doc.id)
+                   },
+                   children: [(0, kC.jsxs)("div", {
+                     className: "SearchResultTitle",
+                     children: [CC.doc.title, (0, kC.jsx)("span", {
+                       className: "SearchResultCount",
+                       children: CC.matchCount
+                     })]
+ ... (94 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/625.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/625.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320)

#### 1. `bundles/preprod.bloxd.io/chunks/js/625.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/625.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/625.js#L2)

```diff
- export const ids = [624, 625];
+ export const ids = [625];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/625.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/625.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/625.js#L4-L6)

```diff
-   53960: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       _DDSTextureLoader: () => NW
+   54354: (CC, DC, lC) => {
+     lC.d(DC, {
+       ensureLocalBloxdTypes: () => iC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/625.js` (Changed code · before: `L8-L12` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/625.js#L8-L42) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/625.js#L8-L12)

```diff
-     var mW = OW(41506),
-       EW = OW(53948);
-     class NW {
-       constructor() {
-         this.supportCascades = !0
+     var oC = lC(5894),
+       aC = lC(54258),
+       PC = lC(54250),
+       AC = lC(38897),
+       KC = lC(38913),
+       LC = lC(38928);
+     const vC = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function bC(CC) {
+       return CC.replace(/^\//, "")
+     }
+ 
+     function cC(CC) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/625.js` (Changed code · before: `L14-L32` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/625.js#L44-L59) · [Before (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/625.js#L14-L32)

```diff
-       loadCubeData(WW, iW, OW, NW) {
-         const PW = iW.VA();
-         let LW, cW = !1,
-           wW = 1e3;
-         if (Array.isArray(WW))
-           for (let mW = 0; mW < WW.length; mW++) {
-             const OW = WW[mW];
-             LW = EW.DDSTools.GetDDSInfo(OW), iW.width = LW.width, iW.height = LW.height, cW = (LW.isRGB || LW.isLuminance || LW.mipmapCount > 1) && iW.generateMipMaps, PW._unpackFlipY(LW.isCompressed), EW.DDSTools.UploadDDSLevels(PW, iW, OW, LW, cW, 6, -1, mW), LW.isFourCC || 1 ! … [truncated]
-           } else {
-             const NW = WW;
-             LW = EW.DDSTools.GetDDSInfo(NW), iW.width = LW.width, iW.height = LW.height, OW && (LW.sphericalPolynomial = new mW.f), cW = (LW.isRGB || LW.isLuminance || LW.mipmapCount > 1) && iW.generateMipMaps, PW._unpackFlipY(LW.isCompressed), EW.DDSTools.UploadDDSLevels(PW, iW, … [truncated]
-           }
-         PW._setCubeMapTextureParams(iW, cW, wW), iW.isReady = !0, iW.onLoadedObservable.notifyObservers(iW), iW.onLoadedObservable.clear(), NW && NW({
-           isDDS: !0,
-           width: iW.width,
-           info: LW,
- ... (3 more removed lines; see GitHub link above)
+       return lC
+     }
+     async function rC(CC, DC, lC) {
+       const oC = cC(DC),
+         aC = await (0, LC.j)(CC, oC);
+       if (!aC) return;
+       const PC = new Set([hC(DC), "package.json"]);
+       if (lC)
+         for (const LC of Object.keys(DC.files)) PC.add(LC);
+       const AC = await QC(aC),
+         KC = new Set;
+       for (const cC of AC) {
+         if (PC.has(cC)) continue;
+         await (0, LC.z)(CC, `${oC}/${cC}`);
+         const DC = cC.split("/");
+         for (let CC = 1; CC < DC.length; CC++) KC.add(DC.slice(0, CC).join("/"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/625.js` (Changed code · before: `L34-L39` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/625.js#L61-L66) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/625.js#L34-L39)

```diff
-       loadData(WW, iW, OW) {
-         const mW = EW.DDSTools.GetDDSInfo(WW),
-           NW = (mW.isRGB || mW.isLuminance || mW.mipmapCount > 1) && iW.generateMipMaps && Math.max(mW.width, mW.height) >> mW.mipmapCount - 1 === 1;
-         OW(mW.width, mW.height, NW, mW.isFourCC, (() => {
-           EW.DDSTools.UploadDDSLevels(iW.VA(), iW, WW, mW, NW, 1)
-         }))
+       const vC = [...KC].sort(((CC, DC) => DC.split("/").length - CC.split("/").length));
+       for (const cC of vC) try {
+         await (0, LC.z)(CC, `${oC}/${cC}`)
+       } catch (bC) {
+         if (bC instanceof DOMException && "InvalidModificationError" === bC.name) continue;
+         throw bC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/625.js` (Changed code · before: `L198` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/625.js#L71-L94) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/625.js#L198)

```diff
-       return WW.charCodeAt(0) + (WW.charCodeAt(1) << 8) + (WW.charCodeAt(2) << 16) + (WW.charCodeAt(3) << 24)
+       const DC = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const oC of Object.values(AC.g)) DC[oC.specifier] = [`.${oC.typesVfsPath}`];
+       const lC = [];
+       for (const oC of CC)
+         for (const CC of Object.keys(oC.files)) lC.push(bC((0, KC.t)(oC.name, CC)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/625.js` (Changed code · before: `L200-L466` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-03e70b3edaf0c0d9ffd740f6aecc30e8f99a1aa22d1aba95f05b4915e6c51320) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/625.js#L96-L107) · [Before (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/625.js#L200-L466)

```diff
-     const tW = wW("DXT1"),
-       ZW = wW("DXT3"),
-       xW = wW("DXT5"),
-       lW = wW("DX10");
-     class AW {
-       static GetDDSInfo(WW) {
-         const iW = new Int32Array(WW.buffer, WW.byteOffset, 31),
-           OW = new Int32Array(WW.buffer, WW.byteOffset, 35);
-         let mW = 1;
-         iW[2] & LW && (mW = Math.max(1, iW[7]));
-         const EW = iW[21],
-           NW = EW === lW ? OW[32] : 0;
-         let PW = 0;
-         switch (EW) {
-           case 113:
-             PW = 2;
- ... (251 more removed lines; see GitHub link above)
+     async function iC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const lC = new Set(DC.map((CC => CC.name))),
+         hC = Object.values(AC.g).flatMap((DC => {
+           const oC = bC(DC.typesVfsPath),
+             aC = `${cC(DC)}/package.json`;
+           return [...lC.has(DC.name) ? Object.entries(DC.files).map((lC => {
+             let [oC, aC] = lC;
+             return (0, LC.H)(CC, bC((0, KC.t)(DC.name, oC)), aC)
+           })) : [], (0, LC.H)(CC, oC, DC.types), (0, LC.H)(CC, aC, kC(DC))]
+         }));
+       await Promise.all([(0, LC.H)(CC, "node_modules/@bloxd/index.d.ts", oC.default), (0, LC.H)(CC, "node_modules/@bloxd/globals.d.ts", PC.b), (0, LC.H)(CC, "node_modules/@bloxd/lib.d.ts", aC.b), (0, LC.H)(CC, "node_modules/@bloxd/package.json", vC), (0, LC.H)(CC, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/626.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/626.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L4)

```diff
-   53970: (WW, iW, OW) => {
+   54477: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L6)

```diff
-       _ENVTextureLoader: () => TW
+       installImageBitmapTextureLoader: () => vC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L8-L38` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L8-L10) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L8-L38)

```diff
-     var mW = OW(41458),
-       EW = OW(38241),
-       NW = OW(38285),
-       PW = OW(41506),
-       LW = OW(41371),
-       cW = OW(41511),
-       wW = (OW(41612), OW(53977)),
-       tW = OW(39911),
-       ZW = (OW(53986), OW(54011), OW(41582));
-     const xW = "image/png",
-       lW = [134, 22, 135, 150, 246, 214, 150, 54];
- 
-     function AW(WW) {
-       const iW = new DataView(WW.buffer, WW.byteOffset, WW.byteLength);
-       let OW = 0;
-       for (let PW = 0; PW < lW.length; PW++)
- ... (15 more removed lines; see GitHub link above)
+     var oC = lC(42401),
+       aC = lC(54484),
+       PC = lC(4656);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L41-L50` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L13-L17) · [Before (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L41-L50)

```diff
-       const OW = (iW = bW(iW)).specular;
-       let mW = Math.log2(iW.width);
-       if (mW = Math.round(mW) + 1, OW.mipmaps.length !== 6 * mW) throw new Error(`Unsupported specular mipmaps number "${OW.mipmaps.length}"`);
-       const EW = new Array(mW);
-       for (let NW = 0; NW < mW; NW++) {
-         EW[NW] = new Array(6);
-         for (let mW = 0; mW < 6; mW++) {
-           const PW = OW.mipmaps[6 * NW + mW];
-           EW[NW][mW] = new Uint8Array(WW.buffer, WW.byteOffset + iW.binaryDataPosition + PW.position, PW.length)
-         }
+       if ("string" === typeof CC) {
+         const lC = (0, PC.d)(CC);
+         return lC ? new Blob([(0, PC.b)(lC.base64)], {
+           type: lC.mimeType || DC
+         }) : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L52` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L19-L21) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L52)

```diff
-       return EW
+       return CC instanceof Blob ? CC : new Blob([CC], {
+         type: DC
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L55-L245` → after: `L44-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L44-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L44-L63) · [Before (L55-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L55-L245)

```diff
-     function UW(WW, iW) {
-       iW = bW(iW);
-       const OW = new Array(6),
-         mW = iW.irradiance?.irradianceTexture;
-       if (mW) {
-         if (6 !== mW.faces.length) throw new Error(`Incorrect irradiance texture faces number "${mW.faces.length}"`);
-         for (let EW = 0; EW < 6; EW++) {
-           const NW = mW.faces[EW];
-           OW[EW] = new Uint8Array(WW.buffer, WW.byteOffset + iW.binaryDataPosition + NW.position, NW.length)
-         }
-       }
-       return OW
-     }
- 
-     function kW(WW, iW, OW) {
-       const mW = (OW = bW(OW)).specular;
- ... (175 more removed lines; see GitHub link above)
+     function vC() {
+       "idle" === LC && "function" === typeof createImageBitmap && (LC = "pending", async function() {
+         const CC = document.createElement("canvas");
+         CC.width = 1, CC.height = 2;
+         const DC = CC.getContext("2d");
+         if (!DC) throw new Error("2d context unavailable");
+         DC.fillStyle = "#f00", DC.fillRect(0, 0, 1, 1), DC.fillStyle = "#0f0", DC.fillRect(0, 1, 1, 1);
+         const lC = AC(CC.toDataURL(), "");
+         if (!lC) throw new Error("toDataURL did not produce a base64 data URL");
+         const oC = await createImageBitmap(lC, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: "flipY"
+         });
+         DC.drawImage(oC, 0, 0);
+         const aC = DC.getImageData(0, 0, 1, 1).data;
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L248` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L66) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L248)

```diff
-   54015: (WW, iW, OW) => {
+   54484: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L250` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L68-L69) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L250)

```diff
-       c: () => PW
+       c: () => oC.i,
+       d: () => oC.n
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/626.js` (Changed code · before: `L252-L463` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224cR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1b4d6f86423290d957e9e6246f46da917b516d5fbb4bf30bb6d7b5a6aff9224c) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/626.js#L71-L72) · [Before (L252-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/626.js#L252-L463)

```diff
-     var mW = OW(53951),
-       EW = OW(41511);
-     let NW = !1;
- 
-     function PW() {
-       NW || (NW = !0, EW.c.prototype._sphericalPolynomialTargetSize = 0, EW.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(EW.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = mW.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = WW, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
- ... (196 more removed lines; see GitHub link above)
+     var oC = lC(42585);
+     (0, oC.q)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/627.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/627.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953)

#### 1. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L4-L31) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L4-L6)

```diff
-   53955: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       _IESTextureLoader: () => LW
+   54568: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC
+     });
+     var oC = lC(54556),
+       aC = lC(54572);
+ 
+     function PC(CC) {
+       (0, aC.c)(CC), (0, oC.t)(CC);
+       const DC = CC._surfaces;
+       for (const lC of DC) lC._renderingContexts.length = 0, lC._ro?.disconnect(), lC._context.unconfigure();
+       DC.length = 0;
+       try {
+         CC._disposeManagedResources?.(), CC._disposeStorageBuffers?.()
+       } finally {
+         CC._device.destroy()
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L8` → after: `L33-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L33-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L33-L86) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L8)

```diff
-     var mW = OW(38285);
+     var oC = lC(54510);
+     var aC = "Babylon Lite v1.32.0",
+       PC = lC(54560);
+ 
+     function AC(CC) {
+       return "clientWidth" in CC
+     }
+     var KC = 1;
+ 
+     function LC(CC, DC, lC) {
+       const LC = DC.getContext("webgpu");
+       LC || (0, oC.c)(54), AC(DC) && DC.setAttribute("data-engine", aC);
+       const vC = lC?.format ?? navigator.gpu.getPreferredCanvasFormat(),
+         bC = lC?.srgb ? (cC = vC).endsWith("-srgb") ? cC : `${cC}-srgb` : vC;
+       var cC;
+       const hC = lC?.alphaMode ?? "opaque";
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L11` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L89-L95) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L11)

```diff
-       return WW.split(" ").filter((WW => "" !== WW)).map((WW => parseFloat(WW)))
+       const DC = CC.canvas;
+       if (!AC(DC)) return;
+       const lC = CC._w ?? DC.clientWidth,
+         oC = CC._h ?? DC.clientHeight;
+       if (!(lC > 0 && oC > 0)) return;
+       const aC = Math.min(globalThis.devicePixelRatio || 1, CC.maxDevicePixelRatio);
+       cC(CC, lC * aC | 0, oC * aC | 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L15-L17` → after: `L99-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L99-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L99-L149) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L15-L17)

```diff
-       for (; OW.length !== iW;) {
-         const iW = EW(WW.lines[WW.index++]);
-         OW.push(...iW)
+       const oC = CC.canvas,
+         aC = 0 | DC,
+         PC = 0 | lC;
+       if (aC > 0 && PC > 0 && (aC !== oC.width || PC !== oC.height)) {
+         oC.width = aC, oC.height = PC, CC.scRT._width = aC, CC.scRT._height = PC;
+         for (const DC of CC._renderingContexts) DC._resize?.()
+       }
+     }
+     var hC = 0;
+ 
+     function kC(CC, DC) {
+       return -1 !== CC._renderingContexts.indexOf(DC)
+     }
+ 
+     function QC(CC, DC) {
+       return -1 === CC._renderingContexts.indexOf(DC) && (CC._renderingContexts.push(DC), !0)
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L22-L26` → after: `L178-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L178-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L178-L193) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L22-L26)

```diff
-       let EW = 0,
-         NW = 0,
-         PW = 0,
-         LW = 0,
-         cW = 0,
+       cC(CC, DC, lC)
+     }
+ 
+     function RC(CC) {
+       CC._animFrameId && cancelAnimationFrame(CC._animFrameId), CC._animFrameId = 0, CC._renderFn = null, CC._flushGpuRetirements?.(CC)
+     }
+ 
+     function EC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC.surfaces;
+       if (lC !== CC.surfaces)
+         for (let aC = lC.length; aC--;) lC[aC].engine !== CC && (0, oC.c)(49);
+       xC(CC, DC, lC)
+     }
+ 
+     function xC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CC._surfaces,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L28-L54` → after: `L195-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L195-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L195-L951) · [Before (L28-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L28-L54)

```diff
-       for (let mW = 0; mW < WW.numberOfHorizontalAngles - 1; mW++)
-         if (OW < WW.horizontalAngles[mW + 1] || mW === WW.numberOfHorizontalAngles - 2) {
-           NW = mW, PW = WW.horizontalAngles[mW], LW = WW.horizontalAngles[mW + 1];
-           break
-         } for (let mW = 0; mW < WW.numberOfVerticalAngles - 1; mW++)
-         if (iW < WW.verticalAngles[mW + 1] || mW === WW.numberOfVerticalAngles - 2) {
-           EW = mW, cW = WW.verticalAngles[mW], wW = WW.verticalAngles[mW + 1];
-           break
-         } const tW = LW - PW,
-         ZW = wW - cW;
-       if (0 === ZW) return 0;
-       const xW = 0 === tW ? 0 : (OW - PW) / tW,
-         lW = (iW - cW) / ZW,
-         AW = 0 === tW ? NW : NW + 1,
-         bW = (0, mW.Lerp)(WW.candelaValues[NW][EW], WW.candelaValues[AW][EW], xW),
-         jW = (0, mW.Lerp)(WW.candelaValues[NW][EW + 1], WW.candelaValues[AW][EW + 1], xW);
- ... (11 more removed lines; see GitHub link above)
+       for (let PC = lC.length; PC--;) oC += lC[PC]._renderingContexts.length;
+       if (!oC) return CC.drawCallCount = 0, CC._flushGpuRetirements?.(CC);
+       const aC = CC._device.createCommandEncoder({
+         label: "frame"
+       });
+       CC._currentEncoder = aC, CC._currentDelta = DC;
+       try {
+         CC._gpuTimerBegin?.(aC), oC = 0;
+         for (let CC = 0; CC < lC.length; CC++) {
+           const DC = lC[CC];
+           DC._capturePreFrame?.(DC), vC(DC);
+           const aC = DC._renderingContexts;
+           for (let CC = 0; CC < aC.length; CC++) {
+             const DC = aC[CC];
+             DC._update(), oC += DC._drawCallsPre + DC._record()
+           }
+ ... (741 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L56-L57` → after: `L953-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L953-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L953-L958) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L56-L57)

```diff
-               lines: new TextDecoder("utf-8").decode(WW).split("\n"),
-               index: 0
+             _tasks: [],
+             _currentProcessedTask: null,
+             build() {
+               for (let DC = 0; DC < CC._tasks.length; DC++) PC(CC, CC._tasks[DC]);
+               for (const DC of CC._tasks)
+                 for (const CC of DC._passes) CC._initialize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L59-L93` → after: `L960-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L960-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L960-L1223) · [Before (L59-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L59-L93)

```diff
-             OW = {
-               version: iW.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
-             };
-           for (iW.index = 1; iW.lines.length > 0 && !iW.lines[iW.index].includes("TILT=");) iW.index++;
-           iW.lines[iW.index].includes("INCLUDE"), iW.index++;
-           const mW = EW(iW.lines[iW.index++]);
-           OW.numberOfLights = mW[0], OW.lumensPerLamp = mW[1], OW.numberOfVerticalAngles = mW[3], OW.numberOfHorizontalAngles = mW[4], OW.photometricType = mW[5], OW.unitsType = mW[6], OW.width = mW[7], OW.length = mW[8], OW.height = mW[9], iW.index++;
-           for (let EW = 0; EW < OW.numberOfHorizontalAngles; EW++) OW.candelaValues[EW] = [];
-           NW(iW, OW.numberOfVerticalAngles, OW.verticalAngles), NW(iW, OW.numberOfHorizontalAngles, OW.horizontalAngles);
-           for (let EW = 0; EW < OW.numberOfHorizontalAngles; EW++) NW(iW, OW.numberOfVerticalAngles, OW.candelaValues[EW]);
-           let LW = -1;
- ... (19 more removed lines; see GitHub link above)
+             execute() {
+               let DC = 0;
+               for (const lC of CC._tasks)
+                 if (!1 !== lC.executionEnabled)
+                   if (lC.execute) DC += lC.execute();
+                   else
+                     for (const CC of lC._passes) DC += CC._execute();
+               return DC
+             },
+             dispose() {
+               for (const DC of CC._tasks) DC.dispose();
+               CC._tasks.length = 0, CC._currentProcessedTask = null
+             }
+           };
+           return CC
+         }();
+ ... (248 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/627.js` (Changed code · before: `L95-L99` → after: `L1225-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f5c892d39c564bfb540f82b3802a6d55f32f97cea2f5cd3319fc9c835326953) · [After (L1225-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/627.js#L1225-L1305) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/627.js#L95-L99)

```diff
-         }(new Uint8Array(WW.buffer, WW.byteOffset, WW.byteLength));
-         OW(mW.width, mW.height, !!iW.useMipMaps, !1, (() => {
-           const WW = iW.VA();
-           iW.type = 1, iW.format = 6, iW._gammaSpace = !1, WW._uploadDataToTextureDirectly(iW, mW.data)
-         }))
+         }, {
+           binding: 1,
+           visibility: oC.i.FRAGMENT,
+           sampler: {}
+         }]
+       })
+     }
+ 
+     function kC(CC, DC, lC) {
+       const oC = CC._device,
+         aC = oC.createCommandEncoder();
+       QC(CC, DC, aC, lC), oC.queue.submit([aC.finish()])
+     }
+ 
+     function QC(CC, DC, lC, oC) {
+       if (DC.mipLevelCount <= 1) return;
+ ... (65 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/628.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/628.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670)

#### 1. `bundles/preprod.bloxd.io/chunks/js/628.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/628.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/628.js#L4)

```diff
-   53968: (WW, iW, OW) => {
+   54594: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/628.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/628.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/628.js#L6)

```diff
-       _BasisTextureLoader: () => kW
+       openRankBenefitPopup: () => yC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/628.js` (Changed code · before: `L8-L11` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/628.js#L8-L19) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/628.js#L8-L11)

```diff
-     var mW, EW = OW(41620),
-       NW = OW(39911),
-       PW = OW(41992),
-       LW = OW(41371);
+     var oC = lC(81),
+       aC = lC(673),
+       PC = lC(3200),
+       AC = lC(1607),
+       KC = lC(1615),
+       LC = lC(1228),
+       vC = lC(35894),
+       bC = lC(35848),
+       cC = lC(3221),
+       hC = lC(3306),
+       kC = lC(1431);
+     let QC = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/628.js` (Changed code · before: `L13-L23` → after: `L21-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670) · [After (L21-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/628.js#L21-L70) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/628.js#L13-L23)

```diff
-     function cW() {
-       const WW = 0,
-         iW = 1,
-         OW = 2,
-         mW = 3,
-         EW = 6,
-         NW = 8,
-         PW = 9,
-         LW = 10,
-         cW = 14;
-       let wW = null;
+     function rC(CC) {
+       var DC;
+       let {
+         popup: lC,
+         closePopup: AC
+       } = CC;
+       const {
+         userContext: QC
+       } = (0, LC.b)(), rC = (0, bC.d)(), yC = QC.getPlayerRanks().includes(aC.e.rank), iC = (0, oC.useRef)(yC), [XC, RC] = (0, oC.useState)(PC.subscriptionsSold), EC = rC && (0, PC.subscriptionsSold)() && XC, xC = {
+         text: "rankBenefit:buyHyperRank",
+         onClick: () => {
+           AC(), (0, hC.m)(lC.benefit, "rankBenefitPopup")
+         }
+       };
+       return (0, oC.useEffect)((() => {
+         yC && !iC.current && AC(), iC.current = yC
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/628.js` (Changed code · before: `L25-L181` → after: `L72-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-750c4b3828e0dded3ed0c71db2bc562d3a9661863f309bb88bf90786703fb670) · [After (L72-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/628.js#L72-L82) · [Before (L25-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/628.js#L25-L181)

```diff
-       function tW(WW, iW, OW, mW, EW) {
-         const NW = WW.getImageTranscodedSizeInBytes(iW, OW, mW);
-         let PW = new Uint8Array(NW);
-         if (!WW.transcodeImage(PW, iW, OW, mW, 1, 0)) return null;
-         if (EW) {
-           PW = function(WW, iW, OW, mW) {
-             const EW = new Uint16Array(4),
-               NW = new Uint16Array(OW * mW),
-               PW = OW / 4,
-               LW = mW / 4;
-             for (let cW = 0; cW < LW; cW++)
-               for (let mW = 0; mW < PW; mW++) {
-                 const LW = iW + 8 * (cW * PW + mW);
-                 EW[0] = WW[LW] | WW[LW + 1] << 8, EW[1] = WW[LW + 2] | WW[LW + 3] << 8, EW[2] = (2 * (31 & EW[0]) + 1 * (31 & EW[1])) / 3 | (2 * (2016 & EW[0]) + 1 * (2016 & EW[1])) / 3 & 2016 | (2 * (63488 & EW[0]) + 1 * (63488 & EW[1])) / 3 & 63488, EW[3] = (2 * (31 & EW[1]) +  … [truncated]
-                 for (let iW = 0; iW < 4; iW++) {
-                   const PW = WW[LW + 4 + iW];
- ... (141 more removed lines; see GitHub link above)
+     function yC(CC) {
+       if (QC || CC.onlyWhereSold && !(0, bC.b)()) return;
+       QC = !0;
+       AC.NotificationProvider.showCustomPopup({
+         body: DC => (0, kC.jsx)(rC, {
+           popup: CC,
+           closePopup: DC
+         }),
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         QC = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/629.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/629.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dabc828b792d3a33a53593e80784f7447820aec4a3dc8b2c1a5d0c78713733ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/629.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dabc828b792d3a33a53593e80784f7447820aec4a3dc8b2c1a5d0c78713733caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dabc828b792d3a33a53593e80784f7447820aec4a3dc8b2c1a5d0c78713733ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/629.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/629.js#L4)

```diff
-   53997: (WW, iW, OW) => {
+   54612: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/629.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dabc828b792d3a33a53593e80784f7447820aec4a3dc8b2c1a5d0c78713733caR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dabc828b792d3a33a53593e80784f7447820aec4a3dc8b2c1a5d0c78713733ca) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/629.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/629.js#L6)

```diff
-       e: () => UW
+       parseShaderPack: () => oC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/629.js` (Changed code · before: `L1059-L2017` → after: `L9-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dabc828b792d3a33a53593e80784f7447820aec4a3dc8b2c1a5d0c78713733caR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dabc828b792d3a33a53593e80784f7447820aec4a3dc8b2c1a5d0c78713733ca) · [After (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/629.js#L9-L25) · [Before (L1059-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/629.js#L1059-L2017)

```diff
-     function UW(WW, iW, OW, mW) {
-       let EW = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== EW || mW || (EW = ""), jW(WW, iW, OW, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", EW, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         mW && mW(WW)
-       }))
-     }
- 
-     function kW() {
-       ZW && (ZW?.then((WW => {
-         WW.canvas instanceof HTMLCanvasElement && WW.canvas.remove(), WW.dumpEngine && (WW.dumpEngine.engine.dispose(), WW.dumpEngine.renderer.dispose(), WW.dumpEngine.wrapper.dispose())
-       })), ZW = null)
-     }
-     const sW = {
-       DumpData: UW,
-       DumpDataAsync: jW,
-       DumpFramebuffer: bW,
- ... (943 more removed lines; see GitHub link above)
+     function oC(CC) {
+       var DC, lC;
+       const oC = CC.get("shaderPackUrl"),
+         aC = null !== (DC = CC.get("shaderPackMode")) && void 0 !== DC ? DC : "strict";
+       if (null === oC) {
+         if (CC.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== CC.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(CC) {
+           return "strict" === CC || "allow" === CC
+         }(aC)) throw new Error(`Unknown shaderPackMode "${aC}" - use strict or allow`);
+       const PC = (null !== (lC = CC.get("variants")) && void 0 !== lC ? lC : "").split(",").find((CC => CC.trim().startsWith("liteShaderPack")));
+       if (void 0 !== PC) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${PC.trim()}`);
+       return {
+         url: oC,
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/630.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/630.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/630.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/630.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/630.js#L4-L6)

```diff
-   54017: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       _HDRTextureLoader: () => tW
+   54648: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => vC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/630.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/630.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/630.js#L8)

```diff
-     var mW = OW(38241);
+     var oC = lC(39144),
+       aC = lC(39177),
+       PC = lC(42517),
+       AC = lC(39147),
+       KC = lC(39268);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/630.js` (Changed code · before: `L10-L32` → after: `L14-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c) · [After (L14-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/630.js#L14-L68) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/630.js#L10-L32)

```diff
-       static ConvertPanoramaToCubemap(WW, iW, OW, mW) {
-         let EW, NW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           PW = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!WW) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (WW.length != iW * OW * 3) {
-           if (WW.length != iW * OW * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           EW = 4
-         } else EW = 3;
-         return {
-           front: this.CreateCubemapTexture(mW, this.FACE_FRONT, WW, iW, OW, NW, PW, EW),
-           back: this.CreateCubemapTexture(mW, this.FACE_BACK, WW, iW, OW, NW, PW, EW),
-           left: this.CreateCubemapTexture(mW, this.FACE_LEFT, WW, iW, OW, NW, PW, EW),
-           right: this.CreateCubemapTexture(mW, this.FACE_RIGHT, WW, iW, OW, NW, PW, EW),
-           up: this.CreateCubemapTexture(mW, this.FACE_UP, WW, iW, OW, NW, PW, EW),
-           down: this.CreateCubemapTexture(mW, this.FACE_DOWN, WW, iW, OW, NW, PW, EW),
-           size: mW,
- ... (7 more removed lines; see GitHub link above)
+       constructor(CC, DC, lC, oC) {
+         this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
+       }
+     }
+     class vC {
+       static _NearestPow2Floor(CC) {
+         return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(CC) {
+         if (!CC.isCube) return null;
+         CC.YV()?.eQ().flushFramebuffer();
+         const DC = CC.getSize().width,
+           lC = CC._sphericalPolynomialTargetSize,
+           oC = lC > 0 ? this._NearestPow2Floor(lC) : 0,
+           aC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
+           PC = oC > 0 && oC < DC && aC,
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/630.js` (Changed code · before: `L34-L73` → after: `L70-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c) · [After (L70-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/630.js#L70-L142) · [Before (L34-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/630.js#L34-L73)

```diff
-           tW = NW ? Math.max(1, Math.round(mW / 4 / WW)) : 1,
-           ZW = 1 / tW,
-           xW = ZW * ZW,
-           lW = iW[1].subtract(iW[0]).scale(ZW / WW),
-           AW = iW[3].subtract(iW[2]).scale(ZW / WW),
-           bW = 1 / WW;
-         let jW = 0;
-         for (let UW = 0; UW < WW; UW++)
-           for (let NW = 0; NW < tW; NW++) {
-             let NW = iW[0],
-               cW = iW[2];
-             for (let iW = 0; iW < WW; iW++)
-               for (let ZW = 0; ZW < tW; ZW++) {
-                 const tW = cW.subtract(NW).scale(jW).add(NW);
-                 tW.normalize();
-                 const ZW = this.CalcProjectionSpherical(tW, OW, mW, EW, LW, PW);
- ... (24 more removed lines; see GitHub link above)
+           KC = DC / lC,
+           LC = 1 / (KC * KC);
+         for (let bC = 0; bC < lC; bC++) {
+           const CC = Math.floor(bC * KC),
+             PC = Math.floor((bC + 1) * KC);
+           for (let vC = 0; vC < lC; vC++) {
+             const cC = Math.floor(vC * KC),
+               hC = Math.floor((vC + 1) * KC),
+               kC = (bC * lC + vC) * oC;
+             for (let lC = 0; lC < oC; lC++) {
+               let KC = 0;
+               for (let AC = CC; AC < PC; AC++)
+                 for (let CC = cC; CC < hC; CC++) KC += aC[(AC * DC + CC) * oC + lC];
+               AC[kC + lC] = KC * LC
+             }
+           }
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/630.js` (Changed code · before: `L76-L87` → after: `L145-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1cR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c) · [After (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/630.js#L145-L156) · [Before (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/630.js#L76-L87)

```diff
- 
-     function NW(WW, iW, OW, mW, EW, NW) {
-       EW > 0 ? (EW = function(WW, iW) {
-         return iW > 1023 ? WW * Math.pow(2, 1023) * Math.pow(2, iW - 1023) : iW < -1074 ? WW * Math.pow(2, -1074) * Math.pow(2, iW + 1074) : WW * Math.pow(2, iW)
-       }(1, EW - 136), WW[NW + 0] = iW * EW, WW[NW + 1] = OW * EW, WW[NW + 2] = mW * EW) : (WW[NW + 0] = 0, WW[NW + 1] = 0, WW[NW + 2] = 0)
-     }
- 
-     function PW(WW, iW) {
-       let OW, mW = "";
-       for (let EW = iW; EW < WW.length - iW && (OW = String.fromCharCode(WW[EW]), "\n" != OW); EW++) mW += OW;
-       return mW
-     }
+     vC._FileFaces = [new LC("right", new oC.k(1, 0, 0), new oC.k(0, 0, -1), new oC.k(0, -1, 0)), new LC("left", new oC.k(-1, 0, 0), new oC.k(0, 0, 1), new oC.k(0, -1, 0)), new LC("up", new oC.k(0, 1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, 1)), new LC("down", new oC.k(0, -1, 0), ne … [truncated]
+   },
+   54642: (CC, DC, lC) => {
+     lC.d(DC, {
+       DDSTools: () => QC
+     });
+     var oC = lC(39177),
+       aC = lC(40814),
+       PC = lC(54648),
+       AC = lC(42619);
+     const KC = 131072,
+       LC = 131072;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/630.js` (Changed code · before: `L90-L109` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/630.js#L159) · [Before (L90-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/630.js#L90-L109)

```diff
-       let iW = PW(WW, 0);
-       if ("#" != iW[0] || "?" != iW[1]) throw "Bad HDR Format.";
-       let OW = !1,
-         mW = !1,
-         EW = 0;
-       do {
-         EW += iW.length + 1, iW = PW(WW, EW), "FORMAT=32-bit_rle_rgbe" == iW ? mW = !0 : 0 == iW.length && (OW = !0)
-       } while (!OW);
-       if (!mW) throw "HDR Bad header format, unsupported FORMAT";
-       EW += iW.length + 1, iW = PW(WW, EW);
-       const NW = /^-Y (.*) \+X (.*)$/g.exec(iW);
-       if (!NW || NW.length < 3) throw "HDR Bad header format, no size";
-       const LW = parseInt(NW[2]),
-         cW = parseInt(NW[1]);
-       if (LW < 8 || LW > 32767) throw "HDR Bad header format, unsupported size";
-       return EW += iW.length + 1, {
- ... (4 more removed lines; see GitHub link above)
+       return CC.charCodeAt(0) + (CC.charCodeAt(1) << 8) + (CC.charCodeAt(2) << 16) + (CC.charCodeAt(3) << 24)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/630.js` (Changed code · before: `L111-L137` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1cR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/630.js#L161-L427) · [Before (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/630.js#L111-L137)

```diff
- 
-     function cW(WW, iW) {
-       return function(WW, iW) {
-         let OW = iW.height;
-         const mW = iW.width;
-         let EW, PW, LW, cW, tW, ZW, xW, lW, AW = iW.dataPosition;
-         const bW = new ArrayBuffer(4 * mW),
-           jW = new Uint8Array(bW),
-           UW = new ArrayBuffer(iW.width * iW.height * 4 * 3),
-           kW = new Float32Array(UW);
-         for (; OW > 0;) {
-           if (EW = WW[AW++], PW = WW[AW++], LW = WW[AW++], cW = WW[AW++], 2 != EW || 2 != PW || 128 & LW || iW.width < 8 || iW.width > 32767) return wW(WW, iW);
-           if ((LW << 8 | cW) != mW) throw "HDR Bad header format, wrong scan line width";
-           for (ZW = 0, lW = 0; lW < 4; lW++)
-             for (xW = (lW + 1) * mW; ZW < xW;)
-               if (EW = WW[AW++], PW = WW[AW++], EW > 128) {
- ... (11 more removed lines; see GitHub link above)
+     const bC = vC("DXT1"),
+       cC = vC("DXT3"),
+       hC = vC("DXT5"),
+       kC = vC("DX10");
+     class QC {
+       static GetDDSInfo(CC) {
+         const DC = new Int32Array(CC.buffer, CC.byteOffset, 31),
+           lC = new Int32Array(CC.buffer, CC.byteOffset, 35);
+         let oC = 1;
+         DC[2] & KC && (oC = Math.max(1, DC[7]));
+         const aC = DC[21],
+           PC = aC === kC ? lC[32] : 0;
+         let AC = 0;
+         switch (aC) {
+           case 113:
+             AC = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/630.js` (Changed code · before: `L139-L172` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1cR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d693e3cba12089116e612e4fd03f6e2f89fa20a9a08a6323d916198decaf9b1c) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/630.js#L429) · [Before (L139-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/630.js#L139-L172)

```diff
- 
-     function wW(WW, iW) {
-       let OW = iW.height;
-       const mW = iW.width;
-       let EW, PW, LW, cW, wW, tW = iW.dataPosition;
-       const ZW = new ArrayBuffer(iW.width * iW.height * 4 * 3),
-         xW = new Float32Array(ZW);
-       for (; OW > 0;) {
-         for (wW = 0; wW < iW.width; wW++) EW = WW[tW++], PW = WW[tW++], LW = WW[tW++], cW = WW[tW++], NW(xW, EW, PW, LW, cW, (iW.height - OW) * mW * 3 + 3 * wW);
-         OW--
-       }
-       return xW
-     }
-     EW.FACE_LEFT = [new mW.q(-1, -1, -1), new mW.q(1, -1, -1), new mW.q(-1, 1, -1), new mW.q(1, 1, -1)], EW.FACE_RIGHT = [new mW.q(1, -1, 1), new mW.q(-1, -1, 1), new mW.q(1, 1, 1), new mW.q(-1, 1, 1)], EW.FACE_FRONT = [new mW.q(1, -1, -1), new mW.q(1, -1, 1), new mW.q(1, 1, -1), … [truncated]
-     class tW {
-       constructor() {
- ... (18 more removed lines; see GitHub link above)
+     QC.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/631.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/631.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L2)

```diff
- export const ids = [631];
+ export const ids = [630, 631];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L4)

```diff
-   54022: (WW, iW, OW) => {
+   54657: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L6)

```diff
-       _KTXTextureLoader: () => AW
+       _DDSTextureLoader: () => PC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L8)

```diff
-     var mW = OW(39911);
+     var oC = lC(42517),
+       aC = lC(54642);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L10-L15` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L11-L12) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L10-L15)

```diff
-       constructor(WW, iW) {
-         if (this.data = WW, this.isInvalid = !1, !EW.IsValid(WW)) return this.isInvalid = !0, void mW.b.Error("texture missing KTX identifier");
-         const OW = Uint32Array.BYTES_PER_ELEMENT,
-           NW = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * OW),
-           PW = 67305985 === NW.getUint32(0, !0);
-         return this.glType = NW.getUint32(1 * OW, PW), this.glTypeSize = NW.getUint32(2 * OW, PW), this.glFormat = NW.getUint32(3 * OW, PW), this.glInternalFormat = NW.getUint32(4 * OW, PW), this.glBaseInternalFormat = NW.getUint32(5 * OW, PW), this.pixelWidth = NW.getUint32(6 *  … [truncated]
+       constructor() {
+         this.supportCascades = !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L17-L24` → after: `L14-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L14-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L14-L39) · [Before (L17-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L17-L24)

```diff
-       uploadLevels(WW, iW) {
-         switch (this.loadType) {
-           case EW.COMPRESSED_2D:
-             this._upload2DCompressedLevels(WW, iW);
-           case EW.TEX_2D:
-           case EW.COMPRESSED_3D:
-           case EW.TEX_3D:
-         }
+       loadCubeData(CC, DC, lC, PC) {
+         const AC = DC.eQ();
+         let KC, LC = !1,
+           vC = 1e3;
+         if (Array.isArray(CC))
+           for (let oC = 0; oC < CC.length; oC++) {
+             const lC = CC[oC];
+             KC = aC.DDSTools.GetDDSInfo(lC), DC.width = KC.width, DC.height = KC.height, LC = (KC.isRGB || KC.isLuminance || KC.mipmapCount > 1) && DC.generateMipMaps, AC._unpackFlipY(KC.isCompressed), aC.DDSTools.UploadDDSLevels(AC, DC, lC, KC, LC, 6, -1, oC), KC.isFourCC || 1 ! … [truncated]
+           } else {
+             const PC = CC;
+             KC = aC.DDSTools.GetDDSInfo(PC), DC.width = KC.width, DC.height = KC.height, lC && (KC.sphericalPolynomial = new oC.i), LC = (KC.isRGB || KC.isLuminance || KC.mipmapCount > 1) && DC.generateMipMaps, AC._unpackFlipY(KC.isCompressed), aC.DDSTools.UploadDDSLevels(AC, DC, … [truncated]
+           }
+         AC._setCubeMapTextureParams(DC, LC, vC), DC.isReady = !0, DC.onLoadedObservable.notifyObservers(DC), DC.onLoadedObservable.clear(), PC && PC({
+           isDDS: !0,
+           width: DC.width,
+           info: KC,
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L26-L30` → after: `L41-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L41-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L41-L110) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L26-L30)

```diff
-       _upload2DCompressedLevels(WW, iW) {
-         let OW = EW.HEADER_LEN + this.bytesOfKeyValueData,
-           mW = this.pixelWidth,
-           NW = this.pixelHeight;
-         const PW = iW ? this.numberOfMipmapLevels : 1;
+     }
+   },
+   54648: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => vC
+     });
+     var oC = lC(39144),
+       aC = lC(39177),
+       PC = lC(42517),
+       AC = lC(39147),
+       KC = lC(39268);
+     class LC {
+       constructor(CC, DC, lC, oC) {
+         this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
+       }
+     }
+ ... (54 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L32-L36` → after: `L112-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L112-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L112-L123) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L32-L36)

```diff
-           const iW = new Int32Array(this.data.buffer, this.data.byteOffset + OW, 1)[0];
-           OW += 4;
-           for (let PW = 0; PW < this.numberOfFaces; PW++) {
-             const LW = new Uint8Array(this.data.buffer, this.data.byteOffset + OW, iW);
-             WW.VA()._uploadCompressedDataToTextureDirectly(WW, WW.format, mW, NW, LW, PW, EW), OW += iW, OW += 3 - (iW + 3) % 4
+           const CC = Math.floor(bC * KC),
+             PC = Math.floor((bC + 1) * KC);
+           for (let vC = 0; vC < lC; vC++) {
+             const cC = Math.floor(vC * KC),
+               hC = Math.floor((vC + 1) * KC),
+               kC = (bC * lC + vC) * oC;
+             for (let lC = 0; lC < oC; lC++) {
+               let KC = 0;
+               for (let AC = CC; AC < PC; AC++)
+                 for (let CC = cC; CC < hC; CC++) KC += aC[(AC * DC + CC) * oC + lC];
+               AC[kC + lC] = KC * LC
+             }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L40-L44` → after: `L126-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L126-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L126-L143) · [Before (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L40-L44)

```diff
-       }
-       static IsValid(WW) {
-         if (WW.byteLength >= 12) {
-           const iW = new Uint8Array(WW.buffer, WW.byteOffset, 12);
-           if (171 === iW[0] && 75 === iW[1] && 84 === iW[2] && 88 === iW[3] && 32 === iW[4] && 49 === iW[5] && 49 === iW[6] && 187 === iW[7] && 13 === iW[8] && 10 === iW[9] && 26 === iW[10] && 10 === iW[11]) return !0
+         if (CC instanceof Float32Array) return AC;
+         const vC = new(0, CC.constructor)(PC);
+         for (let bC = 0; bC < PC; bC++) vC[bC] = AC[bC] + .5 | 0;
+         return vC
+       }
+       static ConvertCubeMapToSphericalPolynomial(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const lC = DC > 0 ? this._NearestPow2Floor(DC) : 0;
+         if (lC > 0 && CC.size > lC) {
+           const DC = 5 === CC.format ? 4 : 3,
+             oC = ["right", "left", "up", "down", "front", "back"],
+             aC = {};
+           for (const PC of oC) aC[PC] = this._DownsampleFace(CC[PC], CC.size, lC, DC);
+           CC = {
+             ...CC,
+             ...aC,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L46` → after: `L145-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L145-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L145-L181) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L46)

```diff
-         return !1
+         const oC = new PC.e;
+         let LC = 0;
+         const vC = 2 / CC.size,
+           bC = vC,
+           cC = .5 * vC,
+           hC = cC - 1;
+         for (let PC = 0; PC < 6; PC++) {
+           const DC = this._FileFaces[PC],
+             lC = CC[DC.name];
+           let kC = hC;
+           const QC = 5 === CC.format ? 4 : 3;
+           for (let PC = 0; PC < CC.size; PC++) {
+             let rC = hC;
+             for (let bC = 0; bC < CC.size; bC++) {
+               const hC = DC.worldAxisForFileX.scale(rC).add(DC.worldAxisForFileY.scale(kC)).add(DC.worldAxisForNormal);
+               hC.normalize();
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L49-L56` → after: `L184-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L184-L195) · [Before (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L49-L56)

```diff
-     EW.HEADER_LEN = 64, EW.COMPRESSED_2D = 0, EW.COMPRESSED_3D = 1, EW.TEX_2D = 2, EW.TEX_3D = 3;
-     var NW, PW, LW, cW = OW(54026),
-       wW = OW(41620);
- 
-     function tW(WW, iW) {
-       const OW = iW?.jsDecoderModule || KTX2DECODER;
-       WW && (WW.wasmBaseUrl && (OW.Transcoder.WasmBaseUrl = WW.wasmBaseUrl), WW.wasmUASTCToASTC && (OW.LiteTranscoder_UASTC_ASTC.WasmModuleURL = WW.wasmUASTCToASTC), WW.wasmUASTCToBC7 && (OW.LiteTranscoder_UASTC_BC7.WasmModuleURL = WW.wasmUASTCToBC7), WW.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
+     vC._FileFaces = [new LC("right", new oC.k(1, 0, 0), new oC.k(0, 0, -1), new oC.k(0, -1, 0)), new LC("left", new oC.k(-1, 0, 0), new oC.k(0, 0, 1), new oC.k(0, -1, 0)), new LC("up", new oC.k(0, 1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, 1)), new LC("down", new oC.k(0, -1, 0), ne … [truncated]
+   },
+   54642: (CC, DC, lC) => {
+     lC.d(DC, {
+       DDSTools: () => QC
+     });
+     var oC = lC(39177),
+       aC = lC(40814),
+       PC = lC(54648),
+       AC = lC(42619);
+     const KC = 131072,
+       LC = 131072;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L59-L73` → after: `L198-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L198-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L198-L215) · [Before (L59-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L59-L73)

```diff
-       let iW;
-       "undefined" === typeof WW && "undefined" !== typeof KTX2DECODER && (WW = KTX2DECODER), onmessage = OW => {
-         if (OW.data) switch (OW.data.action) {
-           case "init": {
-             const mW = OW.data.urls;
-             mW && (mW.jsDecoderModule && "undefined" === typeof WW && (importScripts(mW.jsDecoderModule), WW = KTX2DECODER), tW(mW)), OW.data.wasmBinaries && tW(void 0, {
-               ...OW.data.wasmBinaries,
-               jsDecoderModule: WW
-             }), iW = new WW.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             WW.KTX2Decoder.DefaultDecoderOptions = OW.data.options;
+       return CC.charCodeAt(0) + (CC.charCodeAt(1) << 8) + (CC.charCodeAt(2) << 16) + (CC.charCodeAt(3) << 24)
+     }
+     const bC = vC("DXT1"),
+       cC = vC("DXT3"),
+       hC = vC("DXT5"),
+       kC = vC("DX10");
+     class QC {
+       static GetDDSInfo(CC) {
+         const DC = new Int32Array(CC.buffer, CC.byteOffset, 31),
+           lC = new Int32Array(CC.buffer, CC.byteOffset, 35);
+         let oC = 1;
+         DC[2] & KC && (oC = Math.max(1, DC[7]));
+         const aC = DC[21],
+           PC = aC === kC ? lC[32] : 0;
+         let AC = 0;
+         switch (aC) {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L75-L93` → after: `L217-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L217-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L217-L228) · [Before (L75-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L75-L93)

```diff
-           case "decode":
-             iW.decode(OW.data.data, OW.data.caps, OW.data.options).then((WW => {
-               const iW = [];
-               for (let OW = 0; OW < WW.mipmaps.length; ++OW) {
-                 const mW = WW.mipmaps[OW];
-                 mW && mW.data && iW.push(mW.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
-                 decodedData: WW
-               }, iW)
-             })).catch((WW => {
-               postMessage({
-                 action: "decoded",
-                 success: !1,
- ... (3 more removed lines; see GitHub link above)
+           case 116:
+             AC = 1;
+             break;
+           case kC:
+             if (10 === PC) {
+               AC = 2;
+               break
+             }
+             if (2 === PC) {
+               AC = 1;
+               break
+             }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L95-L154` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L230-L240) · [Before (L95-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L95-L154)

```diff
-       }
-     }! function(WW) {
-       WW[WW.ETC1S = 0] = "ETC1S", WW[WW.UASTC4x4 = 1] = "UASTC4x4", WW[WW.RGBA32 = 2] = "RGBA32"
-     }(NW || (NW = {})),
-     function(WW) {
-       WW[WW.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", WW[WW.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", WW[WW.BC7_RGBA = 1] = "BC7_RGBA", WW[WW.BC3_RGBA = 2] = "BC3_RGBA", WW[WW.BC1_RGB = 3] = "BC1_RGB", WW[WW.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", WW[WW.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(PW || (PW = {})),
-     function(WW) {
-       WW[WW.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", WW[WW.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", WW[WW.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", WW[WW.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(LW || (LW = {}));
-     class xW {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(WW) {
-         if (xW._WorkerPoolPromise || xW._DecoderModulePromise) return;
- ... (44 more removed lines; see GitHub link above)
+         return {
+           width: DC[4],
+           height: DC[3],
+           mipmapCount: oC,
+           isFourCC: 4 === (4 & DC[20]),
+           isRGB: 64 === (64 & DC[20]),
+           isLuminance: (DC[20] & LC) === LC,
+           isCube: 512 === (512 & DC[28]),
+           isCompressed: aC === bC || aC === cC || aC === hC,
+           dxgiFormat: PC,
+           textureType: AC
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L157-L195` → after: `L243-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L243-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L243-L264) · [Before (L157-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L157-L195)

```diff
-       async _uploadAsync(WW, iW, OW) {
-         const mW = await this._decodeAsync(WW, OW);
-         this._createTexture(mW, iW, OW)
-       }
-       async _decodeAsync(WW, iW) {
-         const OW = this._engine.getCaps(),
-           mW = {
-             astc: !!OW.astc,
-             bptc: !!OW.bptc,
-             s3tc: !!OW.s3tc,
-             pvrtc: !!OW.pvrtc,
-             etc2: !!OW.etc2,
-             etc1: !!OW.etc1
-           };
-         if (xW._WorkerPoolPromise) {
-           const OW = await xW._WorkerPoolPromise;
- ... (23 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
+         const KC = new Float32Array(oC),
+           LC = new Uint16Array(aC, lC);
+         let vC = 0;
+         for (let bC = 0; bC < DC; bC++)
+           for (let DC = 0; DC < CC; DC++) {
+             const lC = 4 * (DC + bC * CC);
+             KC[vC] = (0, AC.d)(LC[lC]), KC[vC + 1] = (0, AC.d)(LC[lC + 1]), KC[vC + 2] = (0, AC.d)(LC[lC + 2]), QC.StoreLODInAlphaChannel ? KC[vC + 3] = PC : KC[vC + 3] = (0, AC.d)(LC[lC + 3]), vC += 4
+           }
+         return KC
+       }
+       static _GetHalfFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
+         if (QC.StoreLODInAlphaChannel) {
+           const KC = new Uint16Array(oC),
+             LC = new Uint16Array(aC, lC);
+           let vC = 0;
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L197-L207` → after: `L266-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L266-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L266-L278) · [Before (L197-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L197-L207)

```diff
-         if (xW._DecoderModulePromise) {
-           const mW = await xW._DecoderModulePromise;
-           return xW.DefaultDecoderOptions.isDirty && (xW._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = xW.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((EW, NW) => {
-             mW.decode(WW, OW, iW).then((WW => {
-               EW(WW)
-             })).catch((WW => {
-               NW({
-                 message: WW
-               })
-             }))
-           }))
+         return new Uint16Array(aC, lC, oC)
+       }
+       static _GetFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
+         if (QC.StoreLODInAlphaChannel) {
+           const AC = new Float32Array(oC),
+             KC = new Float32Array(aC, lC);
+           let LC = 0;
+           for (let lC = 0; lC < DC; lC++)
+             for (let DC = 0; DC < CC; DC++) {
+               const oC = 4 * (DC + lC * CC);
+               AC[LC] = KC[oC], AC[LC + 1] = KC[oC + 1], AC[LC + 2] = KC[oC + 2], AC[LC + 3] = PC, LC += 4
+             }
+           return AC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L209-L217` → after: `L280-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L280-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L280-L371) · [Before (L209-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L209-L217)

```diff
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(WW, iW, OW) {
-         if ((WW.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, iW), OW && (OW.transcodedFormat = WW.transcodedFormat, OW.isInGammaSpace = WW.isInGammaSpace, OW.hasAlpha = WW.hasAlpha, OW.transcoderName = WW.transcoderName);
-         let mW = !0;
-         switch (WW.transcodedFormat) {
-           case 32856:
-             iW.type = 0, iW.format = 5;
+         return new Float32Array(aC, lC, oC)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
+         const KC = new Uint16Array(oC),
+           LC = new Float32Array(aC, lC);
+         let vC = 0;
+         for (let bC = 0; bC < DC; bC++)
+           for (let DC = 0; DC < CC; DC++) KC[vC] = (0, AC.g)(LC[vC]), KC[vC + 1] = (0, AC.g)(LC[vC + 1]), KC[vC + 2] = (0, AC.g)(LC[vC + 2]), QC.StoreLODInAlphaChannel ? KC[vC + 3] = (0, AC.g)(PC) : KC[vC + 3] = (0, AC.g)(LC[vC + 3]), vC += 4;
+         return KC
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(CC, DC, lC, aC, PC, AC) {
+         const KC = new Uint8Array(aC),
+           LC = new Float32Array(PC, lC);
+         let vC = 0;
+         for (let bC = 0; bC < DC; bC++)
+           for (let DC = 0; DC < CC; DC++) {
+ ... (76 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L219-L220` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L373-L374) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L219-L220)

```diff
-           case 33321:
-             iW.type = 0, iW.format = 6;
+           case hC:
+             ZC = 16, sC = 33779;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L222-L223` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L376-L377) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L222-L223)

```diff
-           case 33323:
-             iW.type = 0, iW.format = 7;
+           case 113:
+             TC = !0, UC = 64;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L226-L232` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L398) · [Before (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L226-L232)

```diff
-             iW.format = WW.transcodedFormat, mW = !1
-         }
-         if (iW._gammaSpace = WW.isInGammaSpace, iW.generateMipMaps = WW.mipmaps.length > 1, iW.width = WW.mipmaps[0].width, iW.height = WW.mipmaps[0].height, WW.errors) throw new Error("KTX2 container - could not transcode the data. " + WW.errors);
-         for (let EW = 0; EW < WW.mipmaps.length; ++EW) {
-           const OW = WW.mipmaps[EW];
-           if (!OW || !OW.data) throw new Error("KTX2 container - could not transcode one of the image");
-           mW ? (iW.width = OW.width, iW.height = OW.height, this._engine._uploadDataToTextureDirectly(iW, OW.data, 0, EW, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(iW, WW.transcodedFormat, OW.width, OW.height, OW.data, 0, EW)
+             return void aC.c.Error(["Unsupported FourCC code:", (dC = EC, String.fromCharCode(255 & dC, dC >> 8 & 255, dC >> 16 & 255, dC >> 24 & 255))])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L234-L356` → after: `L400-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L400-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L400-L448) · [Before (L234-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L234-L356)

```diff
-         iW._extension = ".ktx2", iW.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(WW) {
-         if (WW.byteLength >= 12) {
-           const iW = new Uint8Array(WW.buffer, WW.byteOffset, 12);
-           if (171 === iW[0] && 75 === iW[1] && 84 === iW[2] && 88 === iW[3] && 32 === iW[4] && 50 === iW[5] && 48 === iW[6] && 187 === iW[7] && 13 === iW[8] && 10 === iW[9] && 26 === iW[10] && 10 === iW[11]) return !0
-         }
-         return !1
-       }
-     }
- 
-     function lW(WW) {
-       switch (WW) {
-         case 35916:
-           return 33776;
-         case 35918:
- ... (107 more removed lines; see GitHub link above)
+         var dC;
+         const MC = QC._ExtractLongWordOrder(RC[23]),
+           IC = QC._ExtractLongWordOrder(RC[24]),
+           eC = QC._ExtractLongWordOrder(RC[25]),
+           qC = QC._ExtractLongWordOrder(RC[26]);
+         TC && (sC = CC._getRGBABufferInternalSizedFormat(oC.textureType)), jC = 1, RC[2] & KC && !1 !== AC && (jC = Math.max(1, RC[7]));
+         const tC = rC || 0,
+           FC = CC.getCaps();
+         for (let aC = tC; aC < LC; aC++) {
+           for (xC = RC[4], nC = RC[3], SC = 0; SC < jC; ++SC) {
+             if (-1 === vC || vC === SC) {
+               const PC = -1 === vC ? SC : 0;
+               if (!oC.isCompressed && oC.isFourCC) {
+                 DC.format = 5, BC = xC * nC * 4;
+                 let oC = null;
+                 if (CC._badOS || CC._badDesktopOS || !FC.textureHalfFloat && !FC.textureFloat) 128 === UC ? (oC = QC._GetFloatAsUIntRGBAArrayBuffer(xC, nC, lC.byteOffset + wC, BC, lC.buffer, PC), iC && 0 == PC && iC.push(QC._GetFloatRGBAArrayBuffer(xC, nC, lC.byteOffset + wC, BC, … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L359-L453` → after: `L452-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L452-L465) · [Before (L359-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L359-L453)

```diff
-         }), this._ktx2DecoderOptions = WW, WW
-       }
-     };
-     class AW {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(WW, iW, OW, mW) {
-         if (Array.isArray(WW)) return;
-         iW._invertVScale = !iW.invertY;
-         const NW = iW.VA(),
-           PW = new EW(WW, 6),
-           LW = lW(PW.glInternalFormat);
-         null !== LW ? (iW.format = LW, iW._useSRGBBuffer = NW._getUseSRGBBuffer(!0, !iW.generateMipMaps), iW._gammaSpace = !0) : iW.format = PW.glInternalFormat;
-         const cW = PW.numberOfMipmapLevels > 1 && iW.generateMipMaps;
-         NW._unpackFlipY(!0), PW.uploadLevels(iW, iW.generateMipMaps), iW.width = PW.pixelWidth, iW.height = PW.pixelHeight, NW._setCubeMapTextureParams(iW, cW, PW.numberOfMipmapLevels - 1), iW.isReady = !0, iW.onLoadedObservable.notifyObservers(iW), iW.onLoadedObservable.clear(), … [truncated]
- ... (79 more removed lines; see GitHub link above)
+           if (void 0 !== rC) break
+         }
+         iC && iC.length > 0 ? oC.sphericalPolynomial = PC.d.ConvertCubeMapToSphericalPolynomial({
+           size: RC[4],
+           right: iC[0],
+           left: iC[1],
+           up: iC[2],
+           down: iC[3],
+           front: iC[4],
+           back: iC[5],
+           format: 5,
+           type: 1,
+           gammaSpace: !1
+         }) : oC.sphericalPolynomial = void 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/631.js` (Changed code · before: `L456-L458` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-55742e3914d209deaf42e4a81bd203a1e8a3c585ea13de55f81175cf6b37fa94) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/631.js#L468) · [Before (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/631.js#L456-L458)

```diff
-     EW.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     }
+     QC.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/632.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/632.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/632.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/632.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/632.js#L4)

```diff
-   54033: (WW, iW, OW) => {
+   54666: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/632.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/632.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/632.js#L6)

```diff
-       _TGATextureLoader: () => LW
+       _ENVTextureLoader: () => jC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/632.js` (Changed code · before: `L8` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/632.js#L8-L18) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/632.js#L8)

```diff
-     var mW = OW(39911);
+     var oC = lC(42459),
+       aC = lC(39144),
+       PC = lC(39177),
+       AC = lC(42517),
+       KC = lC(42360),
+       LC = lC(42521),
+       vC = (lC(42644), lC(54675)),
+       bC = lC(40814),
+       cC = (lC(54687), lC(54708), lC(42614));
+     const hC = "image/png",
+       kC = [134, 22, 135, 150, 246, 214, 150, 54];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/632.js` (Changed code · before: `L12-L23` → after: `L23-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1) · [After (L23-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/632.js#L23-L36) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/632.js#L12-L23)

```diff
-       return {
-         id_length: WW[iW++],
-         colormap_type: WW[iW++],
-         image_type: WW[iW++],
-         colormap_index: WW[iW++] | WW[iW++] << 8,
-         colormap_length: WW[iW++] | WW[iW++] << 8,
-         colormap_size: WW[iW++],
-         origin: [WW[iW++] | WW[iW++] << 8, WW[iW++] | WW[iW++] << 8],
-         width: WW[iW++] | WW[iW++] << 8,
-         height: WW[iW++] | WW[iW++] << 8,
-         pixel_size: WW[iW++],
-         flags: WW[17]
+       for (let AC = 0; AC < kC.length; AC++)
+         if (DC.getUint8(lC++) !== kC[AC]) return bC.c.Error("Not a babylon environment map"), null;
+       let oC, aC = "";
+       for (; oC = DC.getUint8(lC++);) aC += String.fromCharCode(oC);
+       let PC = JSON.parse(aC);
+       return PC = rC(PC), PC.binaryDataPosition = lC, PC.specular && (PC.specular.lodGenerationScale = PC.specular.lodGenerationScale || .8), PC
+     }
+ 
+     function rC(CC) {
+       if (CC.version > 2) throw new Error(`Unsupported babylon environment map version "${CC.version}". Latest supported version is "2".`);
+       return 2 === CC.version ? CC : CC = {
+         ...CC,
+         version: 2,
+         imageType: hC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/632.js` (Changed code · before: `L28-L33` → after: `L41-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1) · [After (L41-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/632.js#L41-L124) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/632.js#L28-L33)

```diff
-       if (iW.length < 19) return void mW.b.Error("Unable to load TGA file - Not enough data to contain header");
-       let OW = 18;
-       const NW = EW(iW);
-       if (NW.id_length + OW > iW.length) return void mW.b.Error("Unable to load TGA file - Not enough data");
-       OW += NW.id_length;
-       let LW, cW = !1,
+       const lC = (DC = rC(DC)).specular;
+       let oC = Math.log2(DC.width);
+       if (oC = Math.round(oC) + 1, lC.mipmaps.length !== 6 * oC) throw new Error(`Unsupported specular mipmaps number "${lC.mipmaps.length}"`);
+       const aC = new Array(oC);
+       for (let PC = 0; PC < oC; PC++) {
+         aC[PC] = new Array(6);
+         for (let oC = 0; oC < 6; oC++) {
+           const AC = lC.mipmaps[6 * PC + oC];
+           aC[PC][oC] = new Uint8Array(CC.buffer, CC.byteOffset + DC.binaryDataPosition + AC.position, AC.length)
+         }
+       }
+       return aC
+     }
+ 
+     function iC(CC, DC) {
+       DC = rC(DC);
+ ... (68 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/632.js` (Changed code · before: `L35-L157` → after: `L126-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1) · [After (L126-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/632.js#L126-L222) · [Before (L35-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/632.js#L35-L157)

```diff
-         tW = !1;
-       switch (NW.image_type) {
-         case 9:
-           cW = !0;
-         case 1:
-           wW = !0;
-           break;
-         case 10:
-           cW = !0;
-         case 2:
-           break;
-         case 11:
-           cW = !0;
-         case 3:
-           tW = !0
-       }
- ... (107 more removed lines; see GitHub link above)
+         yC = null,
+         iC = null,
+         XC = null;
+       const EC = kC.getCaps();
+       EC.textureLOD ? kC._features.supportRenderAndCopyToLodForFloatTextures ? EC.textureHalfFloatRender && EC.textureHalfFloatLinearFiltering ? (QC = !0, CC.type = 2) : EC.textureFloatRender && EC.textureFloatLinearFiltering && (QC = !0, CC.type = 1) : QC = !1 : (QC = !1, rC = a … [truncated]
+       let xC = 0;
+       if (QC) kC.isWebGPU ? (xC = 1, await lC.e(666).then((() => lC(65190)))) : await lC.e(648).then((() => lC(65195))), yC = new vC.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, kC, !1, void 0, CC.type, void 0, null, !1, void 0, xC), CC._isRGBD = !1, CC.invertY = !1, iC  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+         generateStencilBuffer: !1,
+         samplingMode: 3,
+         type: CC.type,
+         format: 5
+       });
+       else if (CC._isRGBD = !0, CC.invertY = !0, rC) {
+         const DC = 3;
+ ... (81 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/632.js` (Changed code · before: `L162-L169` → after: `L227-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-662a0ea5c3c07e0110d88dcb85e7660adbcbce11e6ebce8d2751c7533ddfc7c1) · [After (L227-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/632.js#L227-L333) · [Before (L162-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/632.js#L162-L169)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
-       }
-       loadData(WW, iW, OW) {
-         const mW = new Uint8Array(WW.buffer, WW.byteOffset, WW.byteLength),
-           PW = EW(mW);
-         OW(PW.width, PW.height, iW.generateMipMaps, !1, (() => {
-           NW(iW, mW)
+       loadCubeData(CC, DC, lC, oC, aC) {
+         if (Array.isArray(CC)) return;
+         const PC = QC(CC);
+         if (PC) {
+           DC.width = PC.width, DC.height = PC.width;
+           try {
+             (0, uC.e)(), wC(DC, PC), XC(DC, CC, PC).then((() => {
+               DC.isReady = !0, DC.onLoadedObservable.notifyObservers(DC), DC.onLoadedObservable.clear(), oC && oC()
+             }), (CC => {
+               aC?.("Can not upload environment levels", CC)
+             }))
+           } catch (AC) {
+             aC?.("Can not upload environment file", AC)
+           }
+         } else aC && aC("Can not parse the environment file", null)
+       }
+ ... (91 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/633.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/633.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/633.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/633.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/633.js#L4)

```diff
-   54040: (WW, iW, OW) => {
+   54654: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/633.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/633.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/633.js#L6-L7)

```diff
-       ReadExrDataAsync: () => Zi,
-       _ExrTextureLoader: () => ti
+       _IESTextureLoader: () => KC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/633.js` (Changed code · before: `L9-L26` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/633.js#L8) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/633.js#L9-L26)

```diff
-     var mW = OW(39911),
-       EW = OW(38285),
-       NW = OW(41586);
-     const PW = 4,
-       LW = 4,
-       cW = 1,
-       wW = 2,
-       tW = 8,
-       ZW = 65536,
-       xW = ZW >> 3,
-       lW = 14,
-       AW = 65537,
-       bW = 1 << lW,
-       jW = bW - 1,
-       UW = 59,
-       kW = 63,
- ... (2 more removed lines; see GitHub link above)
+     var oC = lC(39177);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/633.js` (Changed code · before: `L28-L33` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/633.js#L10-L11) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/633.js#L28-L33)

```diff
-     function SW(WW, iW) {
-       const OW = new Uint8Array(WW);
-       let mW = 0;
-       for (; 0 != OW[iW.value + mW];) mW += 1;
-       const EW = (new TextDecoder).decode(OW.slice(iW.value, iW.value + mW));
-       return iW.value = iW.value + mW + 1, EW
+     function aC(CC) {
+       return CC.split(" ").filter((CC => "" !== CC)).map((CC => parseFloat(CC)))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/633.js` (Changed code · before: `L36-L163` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/633.js#L14-L17) · [Before (L36-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/633.js#L36-L163)

```diff
-     function YW(WW, iW) {
-       const OW = WW.getInt32(iW.value, !0);
-       return iW.value += PW, OW
-     }
- 
-     function yW(WW, iW) {
-       const OW = WW.getUint32(iW.value, !0);
-       return iW.value += PW, OW
-     }
- 
-     function TW(WW, iW) {
-       const OW = WW.getUint8(iW.value);
-       return iW.value += cW, OW
-     }
- 
-     function JW(WW, iW) {
- ... (112 more removed lines; see GitHub link above)
+     function PC(CC, DC, lC) {
+       for (; lC.length !== DC;) {
+         const DC = aC(CC.lines[CC.index++]);
+         lC.push(...DC)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/633.js` (Changed code · before: `L167-L171` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/633.js#L21-L44) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/633.js#L167-L171)

```diff
-     function eW(WW) {
-       for (let iW = 1; iW < WW.length; iW++) {
-         const OW = WW[iW - 1] + WW[iW] - 128;
-         WW[iW] = OW
-       }
+     function AC(CC, DC, lC) {
+       let aC = 0,
+         PC = 0,
+         AC = 0,
+         KC = 0,
+         LC = 0,
+         vC = 0;
+       for (let oC = 0; oC < CC.numberOfHorizontalAngles - 1; oC++)
+         if (lC < CC.horizontalAngles[oC + 1] || oC === CC.numberOfHorizontalAngles - 2) {
+           PC = oC, AC = CC.horizontalAngles[oC], KC = CC.horizontalAngles[oC + 1];
+           break
+         } for (let oC = 0; oC < CC.numberOfVerticalAngles - 1; oC++)
+         if (DC < CC.verticalAngles[oC + 1] || oC === CC.numberOfVerticalAngles - 2) {
+           aC = oC, LC = CC.verticalAngles[oC], vC = CC.verticalAngles[oC + 1];
+           break
+         } const bC = KC - AC,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/633.js` (Changed code · before: `L725-L726` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/633.js#L50-L51) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/633.js#L725-L726)

```diff
-       loadCubeData(WW, iW, OW, mW, EW) {
-         throw ".exr not supported in Cube."
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/633.js` (Changed code · before: `L729-L743` → after: `L54-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-abea642aa976f6185d49ef363e7d009b62634c940bc47f561854e10ad1c3282f) · [After (L54-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/633.js#L54-L98) · [Before (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/633.js#L729-L743)

```diff
-         const EW = new DataView(WW.buffer),
-           NW = {
-             value: 0
-           },
-           PW = DW(EW, NW);
-         ci(PW, EW, NW, Li.DefaultOutputType).then((WW => {
-           wi(WW, PW, EW, NW);
-           const mW = PW.dataWindow.xMax - PW.dataWindow.xMin + 1,
-             LW = PW.dataWindow.yMax - PW.dataWindow.yMin + 1;
-           OW(mW, LW, iW.generateMipMaps, !1, (() => {
-             const OW = iW.VA();
-             iW.format = PW.format, iW.type = WW.textureType, iW.invertY = !1, iW._gammaSpace = !PW.linearSpace, WW.byteArray && OW._uploadDataToTextureDirectly(iW, WW.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((WW => {
-           mW.b.Error("Failed to load EXR texture: ", WW)
+         const oC = function(CC) {
+           const DC = {
+               lines: new TextDecoder("utf-8").decode(CC).split("\n"),
+               index: 0
+             },
+             lC = {
+               version: DC.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (DC.index = 1; DC.lines.length > 0 && !DC.lines[DC.index].includes("TILT=");) DC.index++;
+           DC.lines[DC.index].includes("INCLUDE"), DC.index++;
+           const oC = aC(DC.lines[DC.index++]);
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/634.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/634.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/634.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/634.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/634.js#L4-L6)

```diff
-   54217: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
+   54663: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       _BasisTextureLoader: () => XC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/634.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/634.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/634.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "bumpVertex",
-       NW = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+     var oC, aC = lC(42651),
+       PC = lC(40814),
+       AC = lC(43006),
+       KC = lC(42360);
+ 
+     function LC() {
+       const CC = 0,
+         DC = 1,
+         lC = 2,
+         oC = 3,
+         aC = 6,
+         PC = 8,
+         AC = 9,
+         KC = 10,
+         LC = 14;
+       let vC = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/634.js` (Changed code · before: `L13-L55` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/634.js#L137-L138) · [Before (L13-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/634.js#L13-L55)

```diff
-       name: EW,
-       shader: NW
-     }
-   },
-   54126: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "bumpVertexDeclaration",
-       NW = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
- ... (27 more removed lines; see GitHub link above)
+       JSModuleURL: `${aC.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${aC.j._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/634.js` (Changed code · before: `L57-L94` → after: `L140-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05) · [After (L140-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/634.js#L140-L237) · [Before (L57-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/634.js#L57-L94)

```diff
-     var cW = OW(54061),
-       wW = OW(54070),
-       tW = OW(54077),
-       ZW = OW(54084),
-       xW = OW(54093),
-       lW = OW(54096),
-       AW = OW(54099),
-       bW = OW(54102),
-       jW = OW(54110),
-       UW = OW(54116),
-       kW = OW(54123),
-       sW = OW(54126),
-       MW = OW(54132),
-       KW = OW(54138),
-       SW = OW(54143),
-       YW = OW(54147),
- ... (22 more removed lines; see GitHub link above)
+     let bC = null,
+       cC = null,
+       hC = 0;
+     const kC = async () => (bC || (bC = new Promise(((CC, DC) => {
+       cC ? CC(cC) : aC.j.LoadFileAsync(aC.j.GetBabylonScriptURL(vC.WasmModuleURL)).then((lC => {
+         if ("function" !== typeof URL) return DC("Basis transcoder requires an environment with a URL constructor");
+         const oC = URL.createObjectURL(new Blob([`(${LC})()`], {
+           type: "application/javascript"
+         }));
+         cC = new Worker(oC), async function(CC, DC, lC) {
+           return await new Promise(((oC, PC) => {
+             const AC = DC => {
+               "init" === DC.data.action ? (CC.removeEventListener("message", AC), oC(CC)) : "error" === DC.data.action && PC(DC.data.error || "error initializing worker")
+             };
+             CC.addEventListener("message", AC), CC.postMessage({
+               action: "init",
+ ... (82 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/634.js` (Changed code · before: `L96-L104` → after: `L239-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9f230b03f82712f2ba9e81e7f4cff8ca79f80e29d903eb7a136a1fe403090c05) · [After (L239-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/634.js#L239-L284) · [Before (L96-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/634.js#L96-L104)

```diff
-     var qW = OW(54246);
-     const RW = "defaultVertexShader",
-       GW = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
-     mW.c.ShadersStore[RW] || (mW.c.ShadersStore[RW] = GW);
-     const IW = [EW.b, LW, cW.c, wW.d, tW.c, ZW.e, xW.b, lW.c, AW.e, bW.d, jW.c, UW.d, kW.b, sW.e, MW.e, KW.c, SW.e, YW.e, yW.d, TW.d, JW.b, hW.e, HW.d, nW.b, uW.e, oW.c, dW.b, eW.e, vW.c, gW.c, DW.e, VW.d, pW.d, fW.e, BW, qW.b];
-     for (const rW of IW) mW.c.IncludesShadersStore[rW.name] || (mW.c.IncludesShadersStore[rW.name] = rW.shader);
-     const aW = {
-       name: RW,
-       shader: GW
+     class XC {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(CC, DC, lC, oC, PC) {
+         if (Array.isArray(CC)) return;
+         const AC = DC.eQ().getCaps(),
+           KC = {
+             supportedCompressionFormats: {
+               etc1: !!AC.etc1,
+               s3tc: !!AC.s3tc,
+               pvrtc: !!AC.pvrtc,
+               etc2: !!AC.etc2,
+               astc: !!AC.astc,
+               bc7: !!AC.bptc
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/635.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/635.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L4)

```diff
-   54199: (WW, iW, OW) => {
+   54694: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L8-L14` → after: `L8-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L8-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L8-L341) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L8-L14)

```diff
-     var mW = OW(41392);
-     const EW = "bakedVertexAnimation",
-       NW = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(39174),
+       aC = lC(39144),
+       PC = lC(43006),
+       AC = lC(42706),
+       KC = lC(42459),
+       LC = lC(40814),
+       vC = lC(42694),
+       bC = lC(42715),
+       cC = lC(39150),
+       hC = lC(42417),
+       kC = lC(42669),
+       QC = lC(42744);
+     class rC {
+       get renderList() {
+         return this._renderList
+       }
+ ... (318 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L16-L27` → after: `L343-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L343-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L343-L742) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L16-L27)

```diff
-   },
-   54099: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "bakedVertexAnimationDeclaration",
-       NW = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     rC.REFRESHRATE_RENDER_ONCE = 0, rC.REFRESHRATE_RENDER_ONEVERYFRAME = 1, rC.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var yC = lC(42405);
+     class iC extends PC.c {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(CC) {
+         this._objectRenderer.renderListPredicate = CC
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(CC) {
+         this._objectRenderer.renderList = CC
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L30` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L747) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L30)

```diff
-   54096: (WW, iW, OW) => {
+   54683: (CC, DC, lC) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L32` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L749-L750) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L32)

```diff
-       c: () => PW
+       e: () => vC,
+       g: () => bC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L34-L37` → after: `L752-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L752-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L752-L756) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L34-L37)

```diff
-     var mW = OW(41392);
-     const EW = "bonesDeclaration",
-       NW = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+     var oC = lC(42704),
+       aC = lC(40182),
+       PC = lC(39174),
+       AC = lC(42373),
+       KC = lC(42871);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L39-L40` → after: `L758-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L758-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L758-L810) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L39-L40)

```diff
-       name: EW,
-       shader: NW
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class vC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LC;
+         this._fullscreenViewport = new aC.d(0, 0, 1, 1);
+         const lC = DC.positions ?? LC.positions,
+           PC = DC.indices ?? LC.indices;
+         this.engine = CC, this._vertexBuffers = {
+           [oC.l.PositionKind]: new oC.l(CC, lC, oC.l.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = CC.createIndexBuffer(PC), this._indexBufferLength = PC.length, this._onContextRestoredObserver = CC.IQ.add((() => {
+           this._indexBuffer = CC.createIndexBuffer(PC);
+           for (const CC in this._vertexBuffers) {
+             this._vertexBuffers[CC]._rebuild()
+           }
+ ... (37 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L42-L66` → after: `L812-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L812-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L812-L932) · [Before (L42-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L42-L66)

```diff
-   },
-   54190: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "bonesVertex",
-       NW = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   54222: (WW, iW, OW) => {
-     OW.d(iW, {
- ... (9 more removed lines; see GitHub link above)
+     class bC {
+       static RegisterShaderCodeProcessing(CC, DC) {
+         DC ? bC._CustomShaderCodeProcessing[CC ?? ""] = DC : delete bC._CustomShaderCodeProcessing[CC ?? ""]
+       }
+       static _GetShaderCodeProcessing(CC) {
+         return bC._CustomShaderCodeProcessing[CC] ?? bC._CustomShaderCodeProcessing[""]
+       }
+       get name() {
+         return this.options.name
+       }
+       set name(CC) {
+         this.options.name = CC
+       }
+       isReady() {
+         return this._drawWrapper.effect?.isReady() ?? !1
+       }
+ ... (105 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L69-L110` → after: `L936-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L936-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L936-L944) · [Before (L69-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L69-L110)

```diff
-   54132: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "clipPlaneVertexDeclaration",
-       NW = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   54054: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
- ... (26 more removed lines; see GitHub link above)
+   54708: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       Dispose: () => XC,
+       DumpData: () => iC,
+       DumpDataAsync: () => yC,
+       DumpFramebuffer: () => rC,
+       DumpTools: () => RC,
+       EncodeImageAsync: () => QC,
+       RegisterDumpTools: () => xC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L112-L118` → after: `L946-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L946-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L946-L993) · [Before (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L112-L118)

```diff
-     var mW = OW(41392);
-     const EW = "fogVertexDeclaration",
-       NW = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(42530),
+       aC = lC(54683),
+       PC = lC(42651),
+       AC = lC(39177),
+       KC = lC(39165),
+       LC = lC(40814),
+       vC = lC(42605),
+       bC = lC(42534);
+     let cC = null;
+     async function hC() {
+       return cC || (cC = async function() {
+         const CC = KC.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         CC instanceof OffscreenCanvas && LC.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: DC
+         } = await Promise.resolve().then((() => lC(42366)));
+ ... (32 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L120-L131` → after: `L995-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L995-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L995-L1036) · [Before (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L120-L131)

```diff
-   },
-   54093: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "helperFunctions",
-       NW = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     let kC = (() => {
+       var CC;
+       let DC, lC = [];
+       return CC = class {
+         static async EncodeImageAsync(CC, DC, lC, oC, aC, AC) {
+           const KC = await hC(),
+             LC = KC.dumpEngine;
+           LC.engine.setSize(DC, lC, !0);
+           const vC = LC.engine.createRawTexture(CC, DC, lC, 5, !1, !aC, 1);
+           return LC.renderer.setViewport(), LC.renderer.applyEffectWrapper(LC.wrapper), LC.wrapper.effect._bindTexture("textureSampler", vC), LC.renderer.draw(), vC.dispose(), await new Promise(((CC, DC) => {
+             PC.j.ToBlob(KC.canvas, (lC => {
+               lC ? CC(lC) : DC(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), oC, AC)
+           }))
+         }
+       }, (() => {
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L133-L144` → after: `L1038-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1038-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1038-L1056) · [Before (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L133-L144)

```diff
-   },
-   54102: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "instancesDeclaration",
-       NW = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     async function yC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "image/png",
+         aC = arguments.length > 4 ? arguments[4] : void 0,
+         KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         bC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         cC = arguments.length > 7 ? arguments[7] : void 0;
+       if (lC instanceof Float32Array) {
+         const CC = new Uint8Array(lC.length);
+         let DC = lC.length;
+         for (; DC--;) {
+           const oC = lC[DC];
+           CC[DC] = Math.round(255 * (0, AC.Clamp)(oC))
+         }
+         lC = CC
+       }
+       const hC = await kC.EncodeImageAsync(lC, CC, DC, oC, KC, cC);
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L146-L157` → after: `L1058-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1058-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1058-L1063) · [Before (L146-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L146-L157)

```diff
-   },
-   54181: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "instancesVertex",
-       NW = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+ 
+     function iC(CC, DC, lC, oC) {
+       let aC = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== aC || oC || (aC = ""), yC(CC, DC, lC, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", aC, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         oC && oC(CC)
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L159-L170` → after: `L1065-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1065-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1065-L1069) · [Before (L159-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L159-L170)

```diff
-   },
-   54143: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "lightVxFragmentDeclaration",
-       NW = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+ 
+     function XC() {
+       cC && (cC?.then((CC => {
+         CC.canvas instanceof HTMLCanvasElement && CC.canvas.remove(), CC.dumpEngine && (CC.dumpEngine.engine.dispose(), CC.dumpEngine.renderer.dispose(), CC.dumpEngine.wrapper.dispose())
+       })), cC = null)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L182-L183` → after: `L1072-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1072-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1072-L1082) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L182-L183)

```diff
-       name: EW,
-       shader: NW
+       DumpData: iC,
+       DumpDataAsync: yC,
+       DumpFramebuffer: rC,
+       Dispose: XC
+     };
+     let EC = !1;
+ 
+     function xC() {
+       if (EC) return;
+       EC = !0;
+       PC.j.DumpData = iC, PC.j.DumpDataAsync = yC, PC.j.DumpFramebuffer = rC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L186` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1085) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L186)

```diff
-   54166: (WW, iW, OW) => {
+   54691: (CC, DC, lC) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L188` → after: `L1087-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1087-L1089) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L188)

```diff
-       b: () => PW
+       d: () => kC,
+       h: () => QC,
+       k: () => rC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L190-L196` → after: `L1091-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1091-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1091-L1202) · [Before (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L190-L196)

```diff
-     var mW = OW(41392);
-     const EW = "logDepthDeclaration",
-       NW = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(43006),
+       aC = lC(54694),
+       PC = lC(42530),
+       AC = lC(54675),
+       KC = lC(42557),
+       LC = lC(54699),
+       vC = lC(42534);
+     class bC extends AC.d {
+       getClassName() {
+         return "PassPostProcess"
+       }
+       constructor(CC, DC) {
+         let lC = arguments.length > 4 ? arguments[4] : void 0;
+         const oC = {
+           size: "number" === typeof DC ? DC : void 0,
+           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+ ... (96 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L198-L209` → after: `L1204-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1204-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1204-L1366) · [Before (L198-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L198-L209)

```diff
-   },
-   54246: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "logDepthVertex",
-       NW = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     async function QC(CC, DC, PC) {
+       let KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         LC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         vC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         bC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
+       await async function(CC) {
+         if (CC.isReady()) return;
+         if (CC.loadingError) throw new Error(CC.errorObject?.message || `Texture ${CC.name} errored while loading.`);
+         const DC = CC.onLoadObservable;
+         if (DC) return await new Promise((CC => DC.addOnce((() => CC()))));
+         const lC = CC._texture?.onLoadedObservable;
+         if (lC) return await new Promise((CC => lC.addOnce((() => CC()))));
+         throw new Error(`Cannot determine readiness of texture ${CC.name}.`)
+       }(CC);
+       const hC = CC.getInternalTexture(),
+         kC = CC.is3D || !!hC?.is3D,
+ ... (147 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L221-L222` → after: `L1369-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1369-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1369-L1392) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L221-L222)

```diff
-       name: EW,
-       shader: NW
+       CreateResizedCopy: function(CC, DC, lC) {
+         let PC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const AC = CC.YV(),
+           KC = AC.eQ(),
+           LC = new aC.c("resized" + CC.name, {
+             width: DC,
+             height: lC
+           }, AC, !CC.noMipmap, !0, CC._texture.type, !1, CC.samplingMode, !1);
+         LC.wrapU = CC.wrapU, LC.wrapV = CC.wrapV, LC.uOffset = CC.uOffset, LC.vOffset = CC.vOffset, LC.uScale = CC.uScale, LC.vScale = CC.vScale, LC.uAng = CC.uAng, LC.vAng = CC.vAng, LC.wAng = CC.wAng, LC.coordinatesIndex = CC.coordinatesIndex, LC.level = CC.level, LC.anisotropi … [truncated]
+         const vC = new bC("pass", 1, null, PC ? oC.c.BILINEAR_SAMPLINGMODE : oC.c.NEAREST_SAMPLINGMODE, KC, !1, 0);
+         return vC.externalTextureSamplerBinding = !0, vC.onEffectCreatedObservable.addOnce((DC => {
+           DC.executeWhenCompiled((() => {
+             vC.onApply = function(DC) {
+               DC.setTexture("textureSampler", CC)
+             };
+             const DC = LC.renderTarget;
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L225` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1395) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L225)

```diff
-   54070: (WW, iW, OW) => {
+   54675: (CC, DC, lC) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L229-L235` → after: `L1399-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1399-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1399-L1952) · [Before (L229-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L229-L235)

```diff
-     var mW = OW(41392);
-     const EW = "meshUboDeclaration",
-       NW = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(42530),
+       aC = lC(42669),
+       PC = lC(39174),
+       AC = lC(39144),
+       KC = lC(42373),
+       LC = lC(42534),
+       vC = lC(42557),
+       bC = lC(39182),
+       cC = lC(42421),
+       hC = lC(42459),
+       kC = lC(54683);
+     let QC = (() => {
+         var CC;
+         let DC, KC, cC, QC, rC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC = [],
+           ZC = [],
+           UC = [],
+ ... (538 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L238` → after: `L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1955) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L238)

```diff
-   54175: (WW, iW, OW) => {
+   54699: (CC, DC, lC) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L240` → after: `L1957-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1957-L1958) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L240)

```diff
-       d: () => PW
+       c: () => AC,
+       f: () => PC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L242-L248` → after: `L1960-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1960-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1960-L1977) · [Before (L242-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L242-L248)

```diff
-     var mW = OW(41392);
-     const EW = "morphTargetsVertex",
-       NW = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\n#if {X}==0\nfor (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;\n#ifdef MORPHTARGETS_POSITION\npositionUpdated+=(readVector3FromRawSa … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(54683),
+       aC = lC(39165);
+     class PC extends oC.g {
+       _gatherImports(CC, DC) {
+         CC ? (this._webGPUReady = !0, DC.push(Promise.all([lC.e(694).then((() => lC(65246)))]))) : DC.push(Promise.all([lC.e(695).then((() => lC(65249)))])), super._gatherImports(CC, DC)
+       }
+       constructor(CC) {
+         let DC = arguments.length > 2 ? arguments[2] : void 0;
+         const lC = {
+           name: CC,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aC.b.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: PC.FragmentUrl,
+           ...DC
+         };
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/635.js` (Changed code · before: `L250-L404` → after: `L1979-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43aR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d2fa32617022f1b68275666970d419997d671b0b51b87ae45ca5b6e4dc35c43a) · [After (L1979-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/635.js#L1979-L2018) · [Before (L250-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/635.js#L250-L404)

```diff
-   },
-   54164: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "morphTargetsVertexDeclaration",
-       NW = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   54168: (WW, iW, OW) => {
-     OW.d(iW, {
- ... (139 more removed lines; see GitHub link above)
+     PC.FragmentUrl = "pass";
+     class AC extends oC.g {
+       _gatherImports(CC, DC) {
+         CC ? (this._webGPUReady = !0, DC.push(Promise.all([lC.e(696).then((() => lC(65257)))]))) : DC.push(Promise.all([lC.e(697).then((() => lC(65259)))])), super._gatherImports(CC, DC)
+       }
+       constructor(CC) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: CC,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aC.b.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: AC.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+ ... (24 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/636.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/636.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78)

#### 1. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/636.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/636.js#L4-L6)

```diff
-   54252: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
+   54718: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       _HDRTextureLoader: () => bC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/636.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/636.js#L8-L14)

```diff
-     var mW = OW(41392);
-     const EW = "decalFragmentDeclaration",
-       NW = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(39144);
+     class aC {
+       static ConvertPanoramaToCubemap(CC, DC, lC, oC) {
+         let aC, PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!CC) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (CC.length != DC * lC * 3) {
+           if (CC.length != DC * lC * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           aC = 4
+         } else aC = 3;
+         return {
+           front: this.CreateCubemapTexture(oC, this.FACE_FRONT, CC, DC, lC, PC, AC, aC),
+           back: this.CreateCubemapTexture(oC, this.FACE_BACK, CC, DC, lC, PC, AC, aC),
+           left: this.CreateCubemapTexture(oC, this.FACE_LEFT, CC, DC, lC, PC, AC, aC),
+           right: this.CreateCubemapTexture(oC, this.FACE_RIGHT, CC, DC, lC, PC, AC, aC),
+           up: this.CreateCubemapTexture(oC, this.FACE_UP, CC, DC, lC, PC, AC, aC),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L16-L118` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/636.js#L76-L80) · [Before (L16-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/636.js#L16-L118)

```diff
-   },
-   54368: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "depthPrePass",
-       NW = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   54270: (WW, iW, OW) => {
-     OW.d(iW, {
- ... (87 more removed lines; see GitHub link above)
+ 
+     function PC(CC, DC, lC, oC, aC, PC) {
+       aC > 0 ? (aC = function(CC, DC) {
+         return DC > 1023 ? CC * Math.pow(2, 1023) * Math.pow(2, DC - 1023) : DC < -1074 ? CC * Math.pow(2, -1074) * Math.pow(2, DC + 1074) : CC * Math.pow(2, DC)
+       }(1, aC - 136), CC[PC + 0] = DC * aC, CC[PC + 1] = lC * aC, CC[PC + 2] = oC * aC) : (CC[PC + 0] = 0, CC[PC + 1] = 0, CC[PC + 2] = 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L120-L131` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/636.js#L82-L86) · [Before (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/636.js#L120-L131)

```diff
-   },
-   54306: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "reflectionFunction",
-       NW = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+ 
+     function AC(CC, DC) {
+       let lC, oC = "";
+       for (let aC = DC; aC < CC.length - DC && (lC = String.fromCharCode(CC[aC]), "\n" != lC); aC++) oC += lC;
+       return oC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L133-L144` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/636.js#L88-L109) · [Before (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/636.js#L133-L144)

```diff
-   },
-   54297: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "samplerFragmentDeclaration",
-       NW = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+ 
+     function KC(CC) {
+       let DC = AC(CC, 0);
+       if ("#" != DC[0] || "?" != DC[1]) throw "Bad HDR Format.";
+       let lC = !1,
+         oC = !1,
+         aC = 0;
+       do {
+         aC += DC.length + 1, DC = AC(CC, aC), "FORMAT=32-bit_rle_rgbe" == DC ? oC = !0 : 0 == DC.length && (lC = !0)
+       } while (!lC);
+       if (!oC) throw "HDR Bad header format, unsupported FORMAT";
+       aC += DC.length + 1, DC = AC(CC, aC);
+       const PC = /^-Y (.*) \+X (.*)$/g.exec(DC);
+       if (!PC || PC.length < 3) throw "HDR Bad header format, no size";
+       const KC = parseInt(PC[2]),
+         LC = parseInt(PC[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L146-L157` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/636.js#L111-L137) · [Before (L146-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/636.js#L146-L157)

```diff
-   },
-   54061: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "sceneUboDeclaration",
-       NW = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+ 
+     function LC(CC, DC) {
+       return function(CC, DC) {
+         let lC = DC.height;
+         const oC = DC.width;
+         let aC, AC, KC, LC, bC, cC, hC, kC, QC = DC.dataPosition;
+         const rC = new ArrayBuffer(4 * oC),
+           yC = new Uint8Array(rC),
+           iC = new ArrayBuffer(DC.width * DC.height * 4 * 3),
+           XC = new Float32Array(iC);
+         for (; lC > 0;) {
+           if (aC = CC[QC++], AC = CC[QC++], KC = CC[QC++], LC = CC[QC++], 2 != aC || 2 != AC || 128 & KC || DC.width < 8 || DC.width > 32767) return vC(CC, DC);
+           if ((KC << 8 | LC) != oC) throw "HDR Bad header format, wrong scan line width";
+           for (cC = 0, kC = 0; kC < 4; kC++)
+             for (hC = (kC + 1) * oC; cC < hC;)
+               if (aC = CC[QC++], AC = CC[QC++], aC > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L159-L170` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/636.js#L139-L150) · [Before (L159-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/636.js#L159-L170)

```diff
-   },
-   54291: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "shadowsFragmentFunctions",
-       NW = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+ 
+     function vC(CC, DC) {
+       let lC = DC.height;
+       const oC = DC.width;
+       let aC, AC, KC, LC, vC, bC = DC.dataPosition;
+       const cC = new ArrayBuffer(DC.width * DC.height * 4 * 3),
+         hC = new Float32Array(cC);
+       for (; lC > 0;) {
+         for (vC = 0; vC < DC.width; vC++) aC = CC[bC++], AC = CC[bC++], KC = CC[bC++], LC = CC[bC++], PC(hC, aC, AC, KC, LC, (DC.height - lC) * oC * 3 + 3 * vC);
+         lC--
+       }
+       return hC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/636.js` (Changed code · before: `L172-L183` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-13df5fabbc3aac0d7b35b398c0264a18d32d83e8788bba9dc1ea46715682fa78) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/636.js#L152-L171) · [Before (L172-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/636.js#L172-L183)

```diff
-   },
-   54322: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "textureRepetitionFunctions",
-       NW = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     aC.FACE_LEFT = [new oC.k(-1, -1, -1), new oC.k(1, -1, -1), new oC.k(-1, 1, -1), new oC.k(1, 1, -1)], aC.FACE_RIGHT = [new oC.k(1, -1, 1), new oC.k(-1, -1, 1), new oC.k(1, 1, 1), new oC.k(-1, 1, 1)], aC.FACE_FRONT = [new oC.k(1, -1, -1), new oC.k(1, -1, 1), new oC.k(1, 1, -1), … [truncated]
+     class bC {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(CC, DC, lC) {
+         const oC = new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength),
+           aC = KC(oC),
+           PC = LC(oC, aC),
+           AC = aC.width * aC.height,
+           vC = new Float32Array(4 * AC);
+         for (let KC = 0; KC < AC; KC += 1) vC[4 * KC] = PC[3 * KC], vC[4 * KC + 1] = PC[3 * KC + 1], vC[4 * KC + 2] = PC[3 * KC + 2], vC[4 * KC + 3] = 1;
+         lC(aC.width, aC.height, DC.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/637.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/637.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L4-L163` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L4-L6) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L4-L163)

```diff
-   54357: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "bumpFragment",
-       NW = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   54336: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW
- ... (144 more removed lines; see GitHub link above)
+   54727: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       _KTXTextureLoader: () => QC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L165-L171` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L8-L47) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L165-L171)

```diff
-     var mW = OW(41392);
-     const EW = "pbrBRDFFunctions",
-       NW = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(40814);
+     class aC {
+       constructor(CC, DC) {
+         if (this.data = CC, this.isInvalid = !1, !aC.IsValid(CC)) return this.isInvalid = !0, void oC.c.Error("texture missing KTX identifier");
+         const lC = Uint32Array.BYTES_PER_ELEMENT,
+           PC = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * lC),
+           AC = 67305985 === PC.getUint32(0, !0);
+         return this.glType = PC.getUint32(1 * lC, AC), this.glTypeSize = PC.getUint32(2 * lC, AC), this.glFormat = PC.getUint32(3 * lC, AC), this.glInternalFormat = PC.getUint32(4 * lC, AC), this.glBaseInternalFormat = PC.getUint32(5 * lC, AC), this.pixelWidth = PC.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(CC, DC) {
+         switch (this.loadType) {
+           case aC.COMPRESSED_2D:
+             this._upload2DCompressedLevels(CC, DC);
+           case aC.TEX_2D:
+           case aC.COMPRESSED_3D:
+           case aC.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L173-L184` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L49-L55) · [Before (L173-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L173-L184)

```diff
-   },
-   64700: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "pbrFragmentReflectionDeclaration",
-       NW = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     aC.HEADER_LEN = 64, aC.COMPRESSED_2D = 0, aC.COMPRESSED_3D = 1, aC.TEX_2D = 2, aC.TEX_3D = 3;
+     var PC, AC, KC, LC = lC(54730),
+       vC = lC(42651);
+ 
+     function bC(CC, DC) {
+       const lC = DC?.jsDecoderModule || KTX2DECODER;
+       CC && (CC.wasmBaseUrl && (lC.Transcoder.WasmBaseUrl = CC.wasmBaseUrl), CC.wasmUASTCToASTC && (lC.LiteTranscoder_UASTC_ASTC.WasmModuleURL = CC.wasmUASTCToASTC), CC.wasmUASTCToBC7 && (lC.LiteTranscoder_UASTC_BC7.WasmModuleURL = CC.wasmUASTCToBC7), CC.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L186-L197` → after: `L57-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L57-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L57-L242) · [Before (L186-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L186-L197)

```diff
-   },
-   64748: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "pbrIBLFunctions",
-       NW = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+ 
+     function cC(CC) {
+       let DC;
+       "undefined" === typeof CC && "undefined" !== typeof KTX2DECODER && (CC = KTX2DECODER), onmessage = lC => {
+         if (lC.data) switch (lC.data.action) {
+           case "init": {
+             const oC = lC.data.urls;
+             oC && (oC.jsDecoderModule && "undefined" === typeof CC && (importScripts(oC.jsDecoderModule), CC = KTX2DECODER), bC(oC)), lC.data.wasmBinaries && bC(void 0, {
+               ...lC.data.wasmBinaries,
+               jsDecoderModule: CC
+             }), DC = new CC.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+ ... (170 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L199-L210` → after: `L244-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L244-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L244-L290) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L199-L210)

```diff
-   },
-   54306: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "reflectionFunction",
-       NW = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+ 
+     function kC(CC) {
+       switch (CC) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L212-L223` → after: `L292-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L292-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L292-L391) · [Before (L212-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L212-L223)

```diff
-   },
-   54297: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "samplerFragmentDeclaration",
-       NW = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     hC.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, hC.DefaultNumWorkers = hC.GetDefaultNumWorkers(), hC.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (84 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L226` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L394) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L226)

```diff
-   64915: (WW, iW, OW) => {
+   54730: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L230-L236` → after: `L398-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L398-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L398-L426) · [Before (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L230-L236)

```diff
-     var mW = OW(41392);
-     const EW = "sceneFragmentDeclaration",
-       NW = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     class oC {
+       constructor(CC) {
+         this._pendingActions = new Array, this._workerInfos = CC.map((CC => ({
+           workerPromise: Promise.resolve(CC),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const CC of this._workerInfos) CC.workerPromise.then((CC => {
+           CC.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(CC) {
+         this._executeOnIdleWorker(CC) || this._pendingActions.push(CC)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L238-L249` → after: `L428-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L428-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L428-L454) · [Before (L238-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L238-L249)

```diff
-   },
-   54061: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "sceneUboDeclaration",
-       NW = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     class aC extends oC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC.DefaultOptions;
+         super([]), this._maxWorkers = CC, this._createWorkerAsync = DC, this._options = lC
+       }
+       push(CC) {
+         if (!this._executeOnIdleWorker(CC))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const DC = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(DC), this._execute(DC, CC)
+           } else this._pendingActions.push(CC)
+       }
+       _execute(CC, DC) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/637.js` (Changed code · before: `L251-L290` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3d53e1f929e373ed68084b133de5561501bb0cc250eebda03f17b27e8a62fdc8) · [After (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/637.js#L456-L457) · [Before (L251-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/637.js#L251-L290)

```diff
-   },
-   65010: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       geometryPixelShader: () => nW
-     });
-     var mW = OW(41392),
-       EW = OW(54254),
-       NW = OW(54343);
-     const PW = "mrtFragmentDeclaration",
-       LW = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     mW.c.IncludesShadersStore[PW] || (mW.c.IncludesShadersStore[PW] = LW);
-     const cW = {
-       name: PW,
-       shader: LW
-     };
-     var wW = OW(54328),
- ... (24 more removed lines; see GitHub link above)
+     aC.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/638.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/638.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/638.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/638.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/638.js#L4-L6)

```diff
-   54199: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
+   54734: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       _TGATextureLoader: () => KC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/638.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/638.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/638.js#L8-L11)

```diff
-     var mW = OW(41392);
-     const EW = "bakedVertexAnimation",
-       NW = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
+     var oC = lC(40814);
+ 
+     function aC(CC) {
+       let DC = 0;
+       return {
+         id_length: CC[DC++],
+         colormap_type: CC[DC++],
+         image_type: CC[DC++],
+         colormap_index: CC[DC++] | CC[DC++] << 8,
+         colormap_length: CC[DC++] | CC[DC++] << 8,
+         colormap_size: CC[DC++],
+         origin: [CC[DC++] | CC[DC++] << 8, CC[DC++] | CC[DC++] << 8],
+         width: CC[DC++] | CC[DC++] << 8,
+         height: CC[DC++] | CC[DC++] << 8,
+         pixel_size: CC[DC++],
+         flags: CC[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/638.js` (Changed code · before: `L13-L214` → after: `L88-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0) · [After (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/638.js#L88-L156) · [Before (L13-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/638.js#L13-L214)

```diff
-       name: EW,
-       shader: NW
-     }
-   },
-   54099: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(41392);
-     const EW = "bakedVertexAnimationDeclaration",
-       NW = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
- ... (186 more removed lines; see GitHub link above)
+       GetTGAHeader: aC,
+       UploadContent: PC,
+       _getImageData8bits: function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
+         const vC = lC,
+           bC = DC,
+           cC = CC.width,
+           hC = CC.height;
+         let kC, QC, rC, yC = 0;
+         const iC = new Uint8Array(cC * hC * 4);
+         for (rC = oC; rC !== PC; rC += aC)
+           for (QC = AC; QC !== LC; QC += KC, yC++) kC = vC[yC], iC[4 * (QC + cC * rC) + 3] = 255, iC[4 * (QC + cC * rC) + 2] = bC[3 * kC + 0], iC[4 * (QC + cC * rC) + 1] = bC[3 * kC + 1], iC[4 * (QC + cC * rC) + 0] = bC[3 * kC + 2];
+         return iC
+       },
+       _getImageData16bits: function(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
+         const vC = lC,
+           bC = CC.width,
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/638.js` (Changed code · before: `L216-L240` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e0a035155568ddf8ce715629e414882810737fae69a3ff520a8bf48322c780c0) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/638.js#L158-L171) · [Before (L216-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/638.js#L216-L240)

```diff
-     var xW = OW(54061);
-     const lW = "geometryUboDeclaration",
-       AW = "#include<sceneUboDeclaration>\n";
-     mW.c.IncludesShadersStore[lW] || (mW.c.IncludesShadersStore[lW] = AW);
-     const bW = {
-       name: lW,
-       shader: AW
-     };
-     var jW = OW(54132),
-       UW = OW(64684),
-       kW = OW(54168),
-       sW = OW(54175),
-       MW = OW(54181),
-       KW = OW(54190),
-       SW = OW(54199),
-       YW = OW(54222),
- ... (9 more removed lines; see GitHub link above)
+     class KC {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(CC, DC, lC) {
+         const oC = new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength),
+           AC = aC(oC);
+         lC(AC.width, AC.height, DC.generateMipMaps, !1, (() => {
+           PC(DC, oC)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/639.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/639.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/639.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/639.js#L4-L18)

```diff
-   54077: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => PW
-     });
-     var mW = OW(41392);
-     OW(54061), OW(54070);
-     const EW = "defaultUboDeclaration",
-       NW = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     mW.c.IncludesShadersStore[EW] || (mW.c.IncludesShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
-     }
-   },
-   54248: (WW, iW, OW) => {
+   54741: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L20` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/639.js#L6-L7) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/639.js#L20)

```diff
-       defaultPixelShader: () => QW
+       ReadExrDataAsync: () => cD,
+       _ExrTextureLoader: () => bD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/639.js` (Changed code · before: `L22-L90` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-dc6c41adecab4ac1c07b11c18b3490c60b702f2cad48208622fc38b30ae435c9) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/639.js#L9-L771) · [Before (L22-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/639.js#L22-L90)

```diff
-     var mW = OW(41392),
-       EW = OW(54252);
-     const NW = "defaultFragmentDeclaration",
-       PW = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     mW.c.IncludesShadersStore[NW] || (mW.c.IncludesShadersStore[NW] = PW);
-     const LW = {
-       name: NW,
-       shader: PW
-     };
-     var cW = OW(54061),
-       wW = OW(54070),
-       tW = OW(54077),
-       ZW = OW(54254),
-       xW = OW(54257),
-       lW = OW(54265),
-       AW = OW(54116),
- ... (53 more removed lines; see GitHub link above)
+     var oC = lC(40814),
+       aC = lC(39177),
+       PC = lC(42619);
+     const AC = 4,
+       KC = 4,
+       LC = 1,
+       vC = 2,
+       bC = 8,
+       cC = 65536,
+       hC = cC >> 3,
+       kC = 14,
+       QC = 65537,
+       rC = 1 << kC,
+       yC = rC - 1,
+       iC = 59,
+       XC = 63,
+ ... (747 more added lines; see GitHub link above)
```
