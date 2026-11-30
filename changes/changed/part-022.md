# Changed — Bundle Modifications Report (Part 022 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `22 / 73` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/618.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/618.js` (177 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a)

#### 9. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2325-L2330` → after: `L148-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L148-L156) · [Before (L2325-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2325-L2330)

```diff
- 
-       function TX(XX, RX) {
-         if (void 0 !== XX)
-           for (let CX = 0; CX < XX.length; CX++)
-             if (!RX(XX[CX], CX)) return !1;
-         return !0
+       iterLines(CC, DC) {
+         let lC;
+         if (null == CC) lC = this.iter();
+         else {
+           null == DC && (DC = this.lines + 1);
+           let oC = this.line(CC).from;
+           lC = this.iterRange(oC, Math.max(oC, DC == this.lines + 1 ? this.length : DC <= 1 ? 0 : this.line(DC - 1).to))
+         }
+         return new nC(lC)
```

#### 10. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2332-L2338` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L158-L159) · [Before (L2332-L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2332-L2338)

```diff
- 
-       function uX(XX, RX, CX) {
-         if (void 0 !== XX)
-           for (let fX = CX ?? 0; fX < XX.length; fX++) {
-             const CX = XX[fX];
-             if (RX(CX, fX)) return CX
-           }
+       toString() {
+         return this.sliceString(0)
```

#### 11. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2340-L2346` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L161-L163) · [Before (L2340-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2340-L2346)

```diff
- 
-       function jX(XX, RX, CX) {
-         if (void 0 !== XX)
-           for (let fX = CX ?? XX.length - 1; fX >= 0; fX--) {
-             const CX = XX[fX];
-             if (RX(CX, fX)) return CX
-           }
+       toJSON() {
+         let CC = [];
+         return this.flatten(CC), CC
```

#### 12. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2348-L2353` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L165-L168) · [Before (L2348-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2348-L2353)

```diff
- 
-       function SX(XX, RX, CX) {
-         if (void 0 === XX) return -1;
-         for (let fX = CX ?? 0; fX < XX.length; fX++)
-           if (RX(XX[fX], fX)) return fX;
-         return -1
+       constructor() {}
+       static of (CC) {
+         if (0 == CC.length) throw new RangeError("A document must have at least one line");
+         return 1 != CC.length || CC[0] ? CC.length <= 32 ? new yC(CC) : iC.from(yC.split(CC, [])) : rC.empty
```

#### 13. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2355-L2360` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L170-L178) · [Before (L2355-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2355-L2360)

```diff
- 
-       function zX(XX, RX, CX) {
-         if (void 0 === XX) return -1;
-         for (let fX = CX ?? XX.length - 1; fX >= 0; fX--)
-           if (RX(XX[fX], fX)) return fX;
-         return -1
+     }
+     class yC extends rC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(CC) {
+           let DC = -1;
+           for (let lC of CC) DC += lC.length + 1;
+           return DC
+         }(CC);
+         super(), this.text = CC, this.length = DC
```

#### 14. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2362-L2368` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L180-L181) · [Before (L2362-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2362-L2368)

```diff
- 
-       function WX(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uC;
-         if (void 0 !== XX)
-           for (let fX = 0; fX < XX.length; fX++)
-             if (CX(XX[fX], RX)) return !0;
-         return !1
+       get lines() {
+         return this.text.length
```

#### 15. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2370-L2374` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L183-L184) · [Before (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2370-L2374)

```diff
- 
-       function ZX(XX, RX, CX) {
-         for (let fX = CX ?? 0; fX < XX.length; fX++)
-           if (WX(RX, XX.charCodeAt(fX))) return fX;
-         return -1
+       get children() {
+         return null
```

#### 16. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2376-L2383` → after: `L186-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L186-L192) · [Before (L2376-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2376-L2383)

```diff
- 
-       function JX(XX, RX) {
-         let CX = 0;
-         if (void 0 !== XX)
-           for (let fX = 0; fX < XX.length; fX++) {
-             RX(XX[fX], fX) && CX++
-           }
-         return CX
+       lineInner(CC, DC, lC, oC) {
+         for (let aC = 0;; aC++) {
+           let PC = this.text[aC],
+             AC = oC + PC.length;
+           if ((DC ? lC : AC) >= CC) return new wC(oC, AC, lC, PC);
+           oC = AC + 1, lC++
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2385-L2398` → after: `L194-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L194-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L194-L221) · [Before (L2385-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2385-L2398)

```diff
- 
-       function pX(XX, RX) {
-         if (void 0 !== XX) {
-           const CX = XX.length;
-           let fX = 0;
-           for (; fX < CX && RX(XX[fX]);) fX++;
-           if (fX < CX) {
-             const aX = XX.slice(0, fX);
-             for (fX++; fX < CX;) {
-               const CX = XX[fX];
-               RX(CX) && aX.push(CX), fX++
-             }
-             return aX
-           }
+       decompose(CC, DC, lC, oC) {
+         let aC = CC <= 0 && DC >= this.length ? this : new yC(RC(this.text, CC, DC), Math.min(DC, this.length) - Math.max(0, CC));
+         if (1 & oC) {
+           let CC = lC.pop(),
+             DC = XC(aC.text, CC.text.slice(), 0, aC.length);
+           if (DC.length <= 32) lC.push(new yC(DC, CC.length + aC.length));
+           else {
+             let CC = DC.length >> 1;
+             lC.push(new yC(DC.slice(0, CC)), new yC(DC.slice(CC)))
+           }
+         } else lC.push(aC)
+       }
+       replace(CC, DC, lC) {
+         if (!(lC instanceof yC)) return super.replace(CC, DC, lC);
+         [CC, DC] = uC(this, CC, DC);
+         let oC = XC(this.text, XC(lC.text, RC(this.text, 0, CC)), DC),
+ ... (12 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2402-L2406` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L225-L226) · [Before (L2402-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2402-L2406)

```diff
- 
-       function BX(XX, RX) {
-         let CX = 0;
-         for (let fX = 0; fX < XX.length; fX++) RX(XX[fX], fX, XX) && (XX[CX] = XX[fX], CX++);
-         XX.length = CX
+       flatten(CC) {
+         for (let DC of this.text) CC.push(DC)
```

#### 19. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2408-L2410` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L228-L229) · [Before (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2408-L2410)

```diff
- 
-       function VX(XX) {
-         XX.length = 0
+       scanIdentical() {
+         return 0
```

#### 20. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2412-L2417` → after: `L231-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L231-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L231-L260) · [Before (L2412-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2412-L2417)

```diff
- 
-       function MX(XX, RX) {
-         let CX;
-         if (void 0 !== XX) {
-           CX = [];
-           for (let fX = 0; fX < XX.length; fX++) CX.push(RX(XX[fX], fX))
+       static split(CC, DC) {
+         let lC = [],
+           oC = -1;
+         for (let aC of CC) lC.push(aC), oC += aC.length + 1, 32 == lC.length && (DC.push(new yC(lC, oC)), lC = [], oC = -1);
+         return oC > -1 && DC.push(new yC(lC, oC)), DC
+       }
+     }
+     class iC extends rC {
+       constructor(CC, DC) {
+         super(), this.children = CC, this.length = DC, this.lines = 0;
+         for (let lC of CC) this.lines += lC.lines
+       }
+       lineInner(CC, DC, lC, oC) {
+         for (let aC = 0;; aC++) {
+           let PC = this.children[aC],
+             AC = oC + PC.length,
+ ... (14 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2425-L2434` → after: `L263-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L263-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L263-L275) · [Before (L2425-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2425-L2434)

```diff
- 
-       function FX(XX, RX) {
-         if (void 0 !== XX)
-           for (let CX = 0; CX < XX.length; CX++) {
-             const fX = XX[CX],
-               aX = RX(fX, CX);
-             if (fX !== aX) {
-               const fX = XX.slice(0, CX);
-               for (fX.push(aX), CX++; CX < XX.length; CX++) fX.push(RX(XX[CX], CX));
-               return fX
+       replace(CC, DC, lC) {
+         if ([CC, DC] = uC(this, CC, DC), lC.lines < this.lines)
+           for (let oC = 0, aC = 0; oC < this.children.length; oC++) {
+             let PC = this.children[oC],
+               AC = aC + PC.length;
+             if (CC >= aC && DC <= AC) {
+               let KC = PC.replace(CC - aC, DC - aC, lC),
+                 LC = this.lines - PC.lines + KC.lines;
+               if (KC.lines < LC >> 4 && KC.lines > LC >> 6) {
+                 let aC = this.children.slice();
+                 return aC[oC] = KC, new iC(aC, this.length - (DC - CC) + lC.length)
+               }
+               return super.replace(aC, AC, KC)
```

#### 22. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2437` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L279) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2437)

```diff
-         return XX
+         return super.replace(CC, DC, lC)
```

#### 23. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2439-L2444` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L281-L289) · [Before (L2439-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2439-L2444)

```diff
- 
-       function xX(XX) {
-         const RX = [];
-         for (let CX = 0; CX < XX.length; CX++) {
-           const fX = XX[CX];
-           fX && (CC(fX) ? cR(RX, fX) : RX.push(fX))
+       sliceString(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [CC, DC] = uC(this, CC, DC);
+         let oC = "";
+         for (let aC = 0, PC = 0; aC < this.children.length && PC <= DC; aC++) {
+           let AC = this.children[aC],
+             KC = PC + AC.length;
+           PC > CC && aC && (oC += lC), CC < KC && DC > PC && (oC += AC.sliceString(CC - PC, DC - PC, lC)), PC = KC + 1
```

#### 24. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2448-L2456` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L293-L294) · [Before (L2448-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2448-L2456)

```diff
- 
-       function yX(XX, RX) {
-         let CX;
-         if (void 0 !== XX)
-           for (let fX = 0; fX < XX.length; fX++) {
-             const aX = RX(XX[fX], fX);
-             aX && (CX = CC(aX) ? cR(CX, aX) : oR(CX, aX))
-           }
-         return CX ?? LX
+       flatten(CC) {
+         for (let DC of this.children) DC.flatten(CC)
```

#### 25. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2458-L2466` → after: `L296-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L296-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L296-L306) · [Before (L2458-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2458-L2466)

```diff
- 
-       function kX(XX, RX) {
-         const CX = [];
-         if (void 0 !== XX)
-           for (let fX = 0; fX < XX.length; fX++) {
-             const aX = RX(XX[fX], fX);
-             aX && (CC(aX) ? cR(CX, aX) : CX.push(aX))
-           }
-         return CX
+       scanIdentical(CC, DC) {
+         if (!(CC instanceof iC)) return 0;
+         let lC = 0,
+           [oC, aC, PC, AC] = DC > 0 ? [0, 0, this.children.length, CC.children.length] : [this.children.length - 1, CC.children.length - 1, -1, -1];
+         for (;; oC += DC, aC += DC) {
+           if (oC == PC || aC == AC) return lC;
+           let KC = this.children[oC],
+             LC = CC.children[aC];
+           if (KC != LC) return lC + KC.scanIdentical(LC, DC);
+           lC += KC.length + 1
+         }
```

#### 26. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2469-L2472` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L332-L333) · [Before (L2469-L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2469-L2472)

```diff
-       function* mX(XX, RX) {
-         for (const CX of XX) {
-           const XX = RX(CX);
-           XX && (yield* XX)
+         function cC() {
+           0 != KC && (AC.push(1 == vC.length ? vC[0] : iC.from(vC, LC)), LC = -1, KC = vC.length = 0)
```

#### 27. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2476-L2484` → after: `L340-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L340-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L340-L346) · [Before (L2476-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2476-L2484)

```diff
-       function vX(XX, RX) {
-         let CX;
-         if (void 0 !== XX)
-           for (let fX = 0; fX < XX.length; fX++) {
-             const aX = XX[fX],
-               nX = RX(aX, fX);
-             (CX || aX !== nX || CC(nX)) && (CX || (CX = XX.slice(0, fX)), CC(nX) ? cR(CX, nX) : CX.push(nX))
-           }
-         return CX ?? XX
+     function XC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
+       for (let aC = 0, PC = 0, AC = !0; PC < CC.length && aC <= oC; PC++) {
+         let KC = CC[PC],
+           LC = aC + KC.length;
+         LC >= lC && (LC > oC && (KC = KC.slice(0, oC - aC)), aC < lC && (KC = KC.slice(lC - aC)), AC ? (DC[DC.length - 1] += KC, AC = !1) : DC.push(KC)), aC = LC + 1
```

#### 28. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2487-L2492` → after: `L351-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L351-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L351-L380) · [Before (L2487-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2487-L2492)

```diff
-       function KX(XX, RX) {
-         const CX = [];
-         for (let fX = 0; fX < XX.length; fX++) {
-           const aX = RX(XX[fX], fX);
-           if (void 0 === aX) return;
-           CX.push(aX)
+     function RC(CC, DC, lC) {
+       return XC(CC, [""], DC, lC)
+     }
+     rC.empty = new yC([""], 0);
+     class EC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.dir = DC, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [CC], this.offsets = [DC > 0 ? 1 : (CC instanceof yC ? CC.text.length : CC.children.length) << 1]
+       }
+       nextInner(CC, DC) {
+         for (this.done = this.lineBreak = !1;;) {
+           let lC = this.nodes.length - 1,
+             oC = this.nodes[lC],
+             aC = this.offsets[lC],
+             PC = aC >> 1,
+             AC = oC instanceof yC ? oC.text.length : oC.children.length;
+ ... (14 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2496-L2503` → after: `L479-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L479-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L479-L484) · [Before (L2496-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2496-L2503)

```diff
- 
-       function qX(XX, RX) {
-         const CX = [];
-         if (void 0 !== XX)
-           for (let fX = 0; fX < XX.length; fX++) {
-             const aX = RX(XX[fX], fX);
-             void 0 !== aX && CX.push(aX)
-           }
+       get newLength() {
+         let CC = 0;
+         for (let DC = 0; DC < this.sections.length; DC += 2) {
+           let lC = this.sections[DC + 1];
+           CC += lC < 0 ? this.sections[DC] : lC
+         }
```

#### 30. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2506-L2510` → after: `L487-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L487-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L487-L494) · [Before (L2506-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2506-L2510)

```diff
- 
-       function* lX(XX, RX) {
-         for (const CX of XX) {
-           const XX = RX(CX);
-           void 0 !== XX && (yield XX)
+       get empty() {
+         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
+       }
+       iterGaps(CC) {
+         for (let DC = 0, lC = 0, oC = 0; DC < this.sections.length;) {
+           let aC = this.sections[DC++],
+             PC = this.sections[DC++];
+           PC < 0 ? (CC(lC, oC, aC), oC += aC) : oC += PC, lC += aC
```

#### 31. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2513-L2517` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L497-L498) · [Before (L2513-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2513-L2517)

```diff
- 
-       function YX(XX, RX, CX) {
-         if (XX.has(RX)) return XX.get(RX);
-         const fX = CX();
-         return XX.set(RX, fX), fX
+       iterChangedRanges(CC) {
+         eC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
```

#### 32. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2519-L2521` → after: `L500-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L500-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L500-L507) · [Before (L2519-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2519-L2521)

```diff
- 
-       function DX(XX, RX) {
-         return !XX.has(RX) && (XX.add(RX), !0)
+       get invertedDesc() {
+         let CC = [];
+         for (let DC = 0; DC < this.sections.length;) {
+           let lC = this.sections[DC++],
+             oC = this.sections[DC++];
+           oC < 0 ? CC.push(lC, oC) : CC.push(oC, lC)
+         }
+         return new TC(CC)
```

#### 33. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2523-L2525` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L509-L510) · [Before (L2523-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2523-L2525)

```diff
- 
-       function* IX(XX) {
-         yield XX
+       composeDesc(CC) {
+         return this.empty ? CC : CC.empty ? this : tC(this, CC)
```

#### 34. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2527-L2545` → after: `L512-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L512-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L512-L531) · [Before (L2527-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2527-L2545)

```diff
- 
-       function wX(XX, RX, CX) {
-         let fX;
-         if (void 0 !== XX) {
-           fX = [];
-           const aX = XX.length;
-           let nX, AX, oX = 0,
-             iX = 0;
-           for (; oX < aX;) {
-             for (; iX < aX;) {
-               if (AX = RX(XX[iX], iX), 0 === iX) nX = AX;
-               else if (AX !== nX) break;
-               iX++
-             }
-             if (oX < iX) {
-               const RX = CX(XX.slice(oX, iX), nX, oX, iX);
- ... (3 more removed lines; see GitHub link above)
+       mapDesc(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return CC.empty ? this : qC(this, CC, DC)
+       }
+       mapPos(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UC.Simple,
+           oC = 0,
+           aC = 0;
+         for (let PC = 0; PC < this.sections.length;) {
+           let AC = this.sections[PC++],
+             KC = this.sections[PC++],
+             LC = oC + AC;
+           if (KC < 0) {
+             if (LC > CC) return aC + (CC - oC);
+             aC += AC
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2550-L2564` → after: `L538-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L538-L543) · [Before (L2550-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2550-L2564)

```diff
- 
-       function HX(XX, RX) {
-         if (void 0 === XX) return;
-         const CX = new Map;
-         return XX.forEach(((XX, fX) => {
-           const [aX, nX] = RX(fX, XX);
-           CX.set(aX, nX)
-         })), CX
-       }
- 
-       function sX(XX, RX) {
-         if (void 0 !== XX) {
-           if (void 0 === RX) return XX.length > 0;
-           for (let CX = 0; CX < XX.length; CX++)
-             if (RX(XX[CX])) return !0
+       touchesRange(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
+         for (let lC = 0, oC = 0; lC < this.sections.length && oC <= DC;) {
+           let aC = oC + this.sections[lC++];
+           if (this.sections[lC++] >= 0 && oC <= DC && aC >= CC) return !(oC < CC && aC > DC) || "cover";
+           oC = aC
```

#### 36. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2568-L2572` → after: `L547-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L547-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L547-L554) · [Before (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2568-L2572)

```diff
- 
-       function OX(XX, RX, CX) {
-         let fX;
-         for (let aX = 0; aX < XX.length; aX++) RX(XX[aX]) ? fX = void 0 === fX ? aX : fX : void 0 !== fX && (CX(fX, aX), fX = void 0);
-         void 0 !== fX && CX(fX, XX.length)
+       toString() {
+         let CC = "";
+         for (let DC = 0; DC < this.sections.length;) {
+           let lC = this.sections[DC++],
+             oC = this.sections[DC++];
+           CC += (CC ? " " : "") + lC + (oC >= 0 ? ":" + oC : "")
+         }
+         return CC
```

#### 37. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2574-L2576` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L556-L557) · [Before (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2574-L2576)

```diff
- 
-       function gX(XX, RX) {
-         return void 0 === RX || 0 === RX.length ? XX : void 0 === XX || 0 === XX.length ? RX : [...XX, ...RX]
+       toJSON() {
+         return this.sections
```

#### 38. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2578-L2580` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L559-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L559-L561) · [Before (L2578-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2578-L2580)

```diff
- 
-       function EX(XX, RX) {
-         return RX
+       static fromJSON(CC) {
+         if (!Array.isArray(CC) || CC.length % 2 || CC.some((CC => "number" != typeof CC))) throw new RangeError("Invalid JSON representation of ChangeDesc");
+         return new TC(CC)
```

#### 39. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2582-L2584` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L563-L564) · [Before (L2582-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2582-L2584)

```diff
- 
-       function tX(XX) {
-         return XX.map(EX)
+       static create(CC) {
+         return new TC(CC)
```

#### 40. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2586-L2599` → after: `L566-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L566-L569) · [Before (L2586-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2586-L2599)

```diff
- 
-       function rX(XX, RX, CX) {
-         const fX = tX(XX);
-         ! function(XX, RX, CX) {
-           RX.sort(((RX, fX) => CX(XX[RX], XX[fX]) || WC(RX, fX)))
-         }(XX, fX, CX);
-         let aX = XX[fX[0]];
-         const nX = [fX[0]];
-         for (let AX = 1; AX < fX.length; AX++) {
-           const CX = fX[AX],
-             oX = XX[CX];
-           RX(aX, oX) || (nX.push(CX), aX = oX)
-         }
-         return nX.sort(), nX.map((RX => XX[RX]))
+     }
+     class dC extends TC {
+       constructor(CC, DC) {
+         super(CC), this.inserted = DC
```

#### 41. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2601-L2607` → after: `L571-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L571-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L571-L573) · [Before (L2601-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2601-L2607)

```diff
- 
-       function XR(XX, RX, CX) {
-         return 0 === XX.length ? [] : 1 === XX.length ? XX.slice() : CX ? rX(XX, RX, CX) : function(XX, RX) {
-           const CX = [];
-           for (let fX = 0; fX < XX.length; fX++) dR(CX, XX[fX], RX);
-           return CX
-         }(XX, RX)
+       apply(CC) {
+         if (this.length != CC.length) throw new RangeError("Applying change set to a document with the wrong length");
+         return eC(this, ((DC, lC, oC, aC, PC) => CC = CC.replace(oC, oC + (lC - DC), PC)), !1), CC
```

#### 42. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2609-L2611` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L575-L576) · [Before (L2609-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2609-L2611)

```diff
- 
-       function RR() {
-         return []
+       mapDesc(CC) {
+         return qC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
```

#### 43. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2613-L2621` → after: `L578-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L578-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L578-L588) · [Before (L2613-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2613-L2621)

```diff
- 
-       function CR(XX, RX, CX, fX, aX) {
-         if (0 === XX.length) return XX.push(RX), !0;
-         const nX = pR(XX, RX, hC, CX);
-         if (nX < 0) {
-           if (fX && !aX) {
-             const CX = ~nX;
-             if (CX > 0 && fX(RX, XX[CX - 1])) return !1;
-             if (CX < XX.length && fX(RX, XX[CX])) return XX.splice(CX, 1, RX), !0
+       invert(CC) {
+         let DC = this.sections.slice(),
+           lC = [];
+         for (let oC = 0, aC = 0; oC < DC.length; oC += 2) {
+           let PC = DC[oC],
+             AC = DC[oC + 1];
+           if (AC >= 0) {
+             DC[oC] = AC, DC[oC + 1] = PC;
+             let KC = oC >> 1;
+             for (; lC.length < KC;) lC.push(rC.empty);
+             lC.push(PC ? CC.slice(aC, aC + PC) : rC.empty)
```

#### 44. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2623` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L590) · [Before (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2623)

```diff
-           return XX.splice(~nX, 0, RX), !0
+           aC += PC
```

#### 45. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2625` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L592) · [Before (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2625)

```diff
-         return !!aX && (XX.splice(nX, 0, RX), !0)
+         return new dC(DC, lC)
```

#### 46. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2627-L2642` → after: `L594-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L594-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L594-L625) · [Before (L2627-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2627-L2642)

```diff
- 
-       function fR(XX, RX, CX) {
-         return function(XX, RX) {
-           if (0 === XX.length) return LX;
-           let CX = XX[0];
-           const fX = [CX];
-           for (let aX = 1; aX < XX.length; aX++) {
-             const nX = XX[aX];
-             switch (RX(nX, CX)) {
-               case !0:
-               case 0:
-                 continue;
-               case -1:
-                 return Tf.fail("Array is unsorted.")
-             }
-             fX.push(CX = nX)
+       compose(CC) {
+         return this.empty ? CC : CC.empty ? this : tC(this, CC, !0)
+       }
+       map(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return CC.empty ? this : qC(this, CC, DC, !0)
+       }
+       iterChanges(CC) {
+         eC(this, CC, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       }
+       get desc() {
+         return TC.create(this.sections)
+       }
+       filter(CC) {
+         let DC = [],
+           lC = [],
+ ... (16 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2644-L2645` → after: `L627-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L627-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L627-L631) · [Before (L2644-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2644-L2645)

```diff
-           return fX
-         }(PR(XX, RX), CX ?? RX ?? MC)
+         }
+         return {
+           changes: new dC(DC, lC),
+           filtered: TC.create(oC)
+         }
```

#### 48. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2647-L2654` → after: `L633-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L633-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L633-L640) · [Before (L2647-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2647-L2654)

```diff
- 
-       function aR(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uC;
-         if (void 0 === XX || void 0 === RX) return XX === RX;
-         if (XX.length !== RX.length) return !1;
-         for (let fX = 0; fX < XX.length; fX++)
-           if (!CX(XX[fX], RX[fX], fX)) return !1;
-         return !0
+       toJSON() {
+         let CC = [];
+         for (let DC = 0; DC < this.sections.length; DC += 2) {
+           let lC = this.sections[DC],
+             oC = this.sections[DC + 1];
+           oC < 0 ? CC.push(lC) : 0 == oC ? CC.push([lC]) : CC.push([lC].concat(this.inserted[DC >> 1].toJSON()))
+         }
+         return CC
```

#### 49. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2657-L2662` → after: `L648-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L648-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L648-L670) · [Before (L2657-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2657-L2662)

```diff
-       function nR(XX) {
-         let RX;
-         if (void 0 !== XX)
-           for (let CX = 0; CX < XX.length; CX++) {
-             const fX = XX[CX];
-             (RX ?? !fX) && (RX ?? (RX = XX.slice(0, CX)), fX && RX.push(fX))
+         function KC() {
+           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !oC.length) return;
+           PC < DC && MC(oC, DC - PC, -1);
+           let CC = new dC(oC, aC);
+           AC = AC ? AC.compose(CC.map(AC)) : CC, oC = [], aC = [], PC = 0
+         }
+         return function CC(LC) {
+           if (Array.isArray(LC))
+             for (let DC of LC) CC(DC);
+           else if (LC instanceof dC) {
+             if (LC.length != DC) throw new RangeError(`Mismatched change set length (got ${LC.length}, expected ${DC})`);
+             KC(), AC = AC ? AC.compose(LC.map(AC)) : LC
+           } else {
+             let {
+               from: CC,
+               to: AC = CC,
+ ... (7 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2664` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L672) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2664)

```diff
-         return RX ?? XX
+         }(CC), KC(!AC), AC
```

#### 51. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2666-L2679` → after: `L674-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L674-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L674-L690) · [Before (L2666-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2666-L2679)

```diff
- 
-       function AR(XX, RX, CX) {
-         if (!RX || !XX || 0 === RX.length || 0 === XX.length) return RX;
-         const fX = [];
-         XX: for (let aX = 0, nX = 0; nX < RX.length; nX++) {
-           nX > 0 && Tf.assertGreaterThanOrEqual(CX(RX[nX], RX[nX - 1]), 0);
-           RX: for (const AX = aX; aX < XX.length; aX++) switch (aX > AX && Tf.assertGreaterThanOrEqual(CX(XX[aX], XX[aX - 1]), 0), CX(RX[nX], XX[aX])) {
-             case -1:
-               fX.push(RX[nX]);
-               continue XX;
-             case 0:
-               continue XX;
-             case 1:
-               continue RX
+       static empty(CC) {
+         return new dC(CC ? [CC, -1] : [], [])
+       }
+       static fromJSON(CC) {
+         if (!Array.isArray(CC)) throw new RangeError("Invalid JSON representation of ChangeSet");
+         let DC = [],
+           lC = [];
+         for (let oC = 0; oC < CC.length; oC++) {
+           let aC = CC[oC];
+           if ("number" == typeof aC) DC.push(aC, -1);
+           else {
+             if (!Array.isArray(aC) || "number" != typeof aC[0] || aC.some(((CC, DC) => DC && "string" != typeof CC))) throw new RangeError("Invalid JSON representation of ChangeSet");
+             if (1 == aC.length) DC.push(aC[0], 0);
+             else {
+               for (; lC.length < oC;) lC.push(rC.empty);
+               lC[oC] = rC.of(aC.slice(1)), DC.push(aC[0], lC[oC].length)
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2682` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L693) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2682)

```diff
-         return fX
+         return new dC(DC, lC)
```

#### 53. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2684-L2686` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L695-L696) · [Before (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2684-L2686)

```diff
- 
-       function oR(XX, RX) {
-         return void 0 === RX ? XX : void 0 === XX ? [RX] : (XX.push(RX), XX)
+       static createSet(CC, DC) {
+         return new dC(CC, DC)
```

#### 54. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2689-L2691` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L700-L705) · [Before (L2689-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2689-L2691)

```diff
-       function iR(XX, RX) {
-         return void 0 === XX ? RX : void 0 === RX ? XX : CC(XX) ? CC(RX) ? gX(XX, RX) : oR(XX, RX) : CC(RX) ? oR(RX, XX) : [XX, RX]
-       }
+     function MC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == DC && lC <= 0) return;
+       let aC = CC.length - 2;
+       aC >= 0 && lC <= 0 && lC == CC[aC + 1] ? CC[aC] += DC : aC >= 0 && 0 == DC && 0 == CC[aC] ? CC[aC + 1] += lC : oC ? (CC[aC] += DC, CC[aC + 1] += lC) : CC.push(DC, lC)
+     }
```

#### 55. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2693-L2694` → after: `L707-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L707-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L707-L713) · [Before (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2693-L2694)

```diff
-       function LR(XX, RX) {
-         return RX < 0 ? XX.length + RX : RX
+     function IC(CC, DC, lC) {
+       if (0 == lC.length) return;
+       let oC = DC.length - 2 >> 1;
+       if (oC < CC.length) CC[CC.length - 1] = CC[CC.length - 1].append(lC);
+       else {
+         for (; CC.length < oC;) CC.push(rC.empty);
+         CC.push(lC)
```

#### 56. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2697-L2702` → after: `L717-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L717-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L717-L772) · [Before (L2697-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2697-L2702)

```diff
-       function cR(XX, RX, CX, fX) {
-         if (void 0 === RX || 0 === RX.length) return XX;
-         if (void 0 === XX) return RX.slice(CX, fX);
-         CX = void 0 === CX ? 0 : LR(RX, CX), fX = void 0 === fX ? RX.length : LR(RX, fX);
-         for (let aX = CX; aX < fX && aX < RX.length; aX++) void 0 !== RX[aX] && XX.push(RX[aX]);
-         return XX
+     function eC(CC, DC, lC) {
+       let oC = CC.inserted;
+       for (let aC = 0, PC = 0, AC = 0; AC < CC.sections.length;) {
+         let KC = CC.sections[AC++],
+           LC = CC.sections[AC++];
+         if (LC < 0) aC += KC, PC += KC;
+         else {
+           let vC = aC,
+             bC = PC,
+             cC = rC.empty;
+           for (; vC += KC, bC += LC, LC && oC && (cC = cC.append(oC[AC - 2 >> 1])), !(lC || AC == CC.sections.length || CC.sections[AC + 1] < 0);) KC = CC.sections[AC++], LC = CC.sections[AC++];
+           DC(aC, vC, PC, bC, cC), aC = vC, PC = bC
+         }
+       }
+     }
+ 
+ ... (40 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2705-L2706` → after: `L776-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L776-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L776-L797) · [Before (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2705-L2706)

```diff
-       function dR(XX, RX, CX) {
-         return !WX(XX, RX, CX) && (XX.push(RX), !0)
+     function tC(CC, DC) {
+       let lC = [],
+         oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         aC = new FC(CC),
+         PC = new FC(DC),
+         AC = 0;
+       for (let KC = !1;;) {
+         if (++AC > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (aC.done && PC.done) return oC ? dC.createSet(lC, oC) : TC.create(lC);
+         if (0 == aC.ins) MC(lC, aC.len, 0, KC), aC.next();
+         else if (0 != PC.len || PC.done) {
+           if (aC.done || PC.done) throw new Error("Mismatched change set lengths");
+           {
+             let CC = Math.min(aC.len2, PC.len),
+               DC = lC.length;
+             if (-1 == aC.ins) {
+ ... (6 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2708-L2710` → after: `L799-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L799-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L799-L802) · [Before (L2708-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2708-L2710)

```diff
- 
-       function hR(XX, RX, CX) {
-         return void 0 !== XX ? (dR(XX, RX, CX), XX) : [RX]
+     }
+     class FC {
+       constructor(CC) {
+         this.set = CC, this.i = 0, this.next()
```

#### 59. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2712-L2714` → after: `L804-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L804-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L804-L808) · [Before (L2712-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2712-L2714)

```diff
- 
-       function PR(XX, RX) {
-         return 0 === XX.length ? LX : XX.slice().sort(RX)
+       next() {
+         let {
+           sections: CC
+         } = this.set;
+         this.i < CC.length ? (this.len = CC[this.i++], this.ins = CC[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
```

#### 60. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2716-L2718` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L810-L811) · [Before (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2716-L2718)

```diff
- 
-       function* GR(XX) {
-         for (let RX = XX.length - 1; RX >= 0; RX--) yield XX[RX]
+       get done() {
+         return -2 == this.ins
```

#### 61. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2720-L2726` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L813-L814) · [Before (L2720-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2720-L2726)

```diff
- 
-       function NR(XX, RX, CX, fX) {
-         for (; CX < fX;) {
-           if (XX[CX] !== RX[CX]) return !1;
-           CX++
-         }
-         return !0
+       get len2() {
+         return this.ins < 0 ? this.len : this.ins
```

#### 62. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2728-L2733` → after: `L816-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L816-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L816-L820) · [Before (L2728-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2728-L2733)

```diff
-       var eR = Array.prototype.at ? (XX, RX) => null == XX ? void 0 : XX.at(RX) : (XX, RX) => {
-         if (void 0 !== XX && (RX = LR(XX, RX)) < XX.length) return XX[RX]
-       };
- 
-       function bR(XX) {
-         return void 0 === XX || 0 === XX.length ? void 0 : XX[0]
+       get text() {
+         let {
+           inserted: CC
+         } = this.set, DC = this.i - 2 >> 1;
+         return DC >= CC.length ? rC.empty : CC[DC]
```

#### 63. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2735-L2738` → after: `L822-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L822-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L822-L826) · [Before (L2735-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2735-L2738)

```diff
- 
-       function QR(XX) {
-         if (void 0 !== XX)
-           for (const RX of XX) return RX
+       textBit(CC) {
+         let {
+           inserted: DC
+         } = this.set, lC = this.i - 2 >> 1;
+         return lC >= DC.length && !CC ? rC.empty : DC[lC].slice(this.off, null == CC ? void 0 : this.off + CC)
```

#### 64. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2740-L2742` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L828-L829) · [Before (L2740-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2740-L2742)

```diff
- 
-       function TR(XX) {
-         return Tf.assert(0 !== XX.length), XX[0]
+       forward(CC) {
+         CC == this.len ? this.next() : (this.len -= CC, this.off += CC)
```

#### 65. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2744-L2747` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L831-L832) · [Before (L2744-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2744-L2747)

```diff
- 
-       function uR(XX) {
-         for (const RX of XX) return RX;
-         Tf.fail("iterator is empty")
+       forward2(CC) {
+         -1 == this.ins ? this.forward(CC) : CC == this.ins ? this.next() : (this.ins -= CC, this.off += CC)
```

#### 66. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2749-L2751` → after: `L834-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L834-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L834-L837) · [Before (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2749-L2751)

```diff
- 
-       function jR(XX) {
-         return void 0 === XX || 0 === XX.length ? void 0 : XX[XX.length - 1]
+     }
+     class JC {
+       constructor(CC, DC, lC) {
+         this.from = CC, this.to = DC, this.flags = lC
```

#### 67. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2753-L2755` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L839-L840) · [Before (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2753-L2755)

```diff
- 
-       function SR(XX) {
-         return Tf.assert(0 !== XX.length), XX[XX.length - 1]
+       get anchor() {
+         return 32 & this.flags ? this.to : this.from
```

#### 68. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2757-L2759` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L842-L843) · [Before (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2757-L2759)

```diff
- 
-       function zR(XX) {
-         return void 0 !== XX && 1 === XX.length ? XX[0] : void 0
+       get head() {
+         return 32 & this.flags ? this.from : this.to
```

#### 69. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2761-L2763` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L845-L846) · [Before (L2761-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2761-L2763)

```diff
- 
-       function WR(XX) {
-         return Tf.checkDefined(zR(XX))
+       get empty() {
+         return this.from == this.to
```

#### 70. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2765-L2767` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L848-L849) · [Before (L2765-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2765-L2767)

```diff
- 
-       function ZR(XX) {
-         return void 0 !== XX && 1 === XX.length ? XX[0] : XX
+       get assoc() {
+         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
```

#### 71. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2769-L2772` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L851-L853) · [Before (L2769-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2769-L2772)

```diff
- 
-       function JR(XX, RX, CX) {
-         const fX = XX.slice(0);
-         return fX[RX] = CX, fX
+       get bidiLevel() {
+         let CC = 7 & this.flags;
+         return 7 == CC ? null : CC
```

#### 72. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2774-L2776` → after: `L855-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L855-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L855-L857) · [Before (L2774-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2774-L2776)

```diff
- 
-       function pR(XX, RX, CX, fX, aX) {
-         return BR(XX, CX(RX), CX, fX, aX)
+       get goalColumn() {
+         let CC = this.flags >> 6;
+         return 16777215 == CC ? void 0 : CC
```

#### 73. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2778-L2795` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L859-L861) · [Before (L2778-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2778-L2795)

```diff
- 
-       function BR(XX, RX, CX, fX, aX) {
-         if (!sX(XX)) return -1;
-         let nX = aX ?? 0,
-           AX = XX.length - 1;
-         for (; nX <= AX;) {
-           const aX = nX + (AX - nX >> 1);
-           switch (fX(CX(XX[aX], aX), RX)) {
-             case -1:
-               nX = aX + 1;
-               break;
-             case 0:
-               return aX;
-             case 1:
-               AX = aX - 1
-           }
- ... (2 more removed lines; see GitHub link above)
+       map(CC) {
+         let DC, lC, oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return this.empty ? DC = lC = CC.mapPos(this.from, oC) : (DC = CC.mapPos(this.from, 1), lC = CC.mapPos(this.to, -1)), DC == this.from && lC == this.to ? this : new JC(DC, lC, this.flags)
```

#### 74. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2797-L2807` → after: `L863-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L863-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L863-L877) · [Before (L2797-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2797-L2807)

```diff
- 
-       function VR(XX, RX, CX, fX, aX) {
-         if (XX && XX.length > 0) {
-           const nX = XX.length;
-           if (nX > 0) {
-             let AX = void 0 === fX || fX < 0 ? 0 : fX;
-             const oX = void 0 === aX || AX + aX > nX - 1 ? nX - 1 : AX + aX;
-             let iX;
-             for (arguments.length <= 2 ? (iX = XX[AX], AX++) : iX = CX; AX <= oX;) iX = RX(iX, XX[AX], AX), AX++;
-             return iX
-           }
+       extend(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (CC <= this.anchor && DC >= this.anchor) return OC.range(CC, DC, void 0, void 0, lC);
+         let oC = Math.abs(CC - this.anchor) > Math.abs(DC - this.anchor) ? CC : DC;
+         return OC.range(this.anchor, oC, void 0, void 0, lC)
+       }
+       eq(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.anchor == CC.anchor && this.head == CC.head && this.goalColumn == CC.goalColumn && (!DC || !this.empty || this.assoc == CC.assoc)
+       }
+       toJSON() {
+         return {
+           anchor: this.anchor,
+           head: this.head
```

#### 75. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2811-L2814` → after: `L880-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L880-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L880-L882) · [Before (L2811-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2811-L2814)

```diff
-       var MR = Object.prototype.hasOwnProperty;
- 
-       function UR(XX, RX) {
-         return MR.call(XX, RX)
+       static fromJSON(CC) {
+         if (!CC || "number" != typeof CC.anchor || "number" != typeof CC.head) throw new RangeError("Invalid JSON representation for SelectionRange");
+         return OC.range(CC.anchor, CC.head)
```

#### 76. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2816-L2818` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L884-L885) · [Before (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2816-L2818)

```diff
- 
-       function FR(XX, RX) {
-         return MR.call(XX, RX) ? XX[RX] : void 0
+       static create(CC, DC, lC) {
+         return new JC(CC, DC, lC)
```

#### 77. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2820-L2824` → after: `L887-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L887-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L887-L890) · [Before (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2820-L2824)

```diff
- 
-       function xR(XX) {
-         const RX = [];
-         for (const CX in XX) MR.call(XX, CX) && RX.push(CX);
-         return RX
+     }
+     class OC {
+       constructor(CC, DC) {
+         this.Ey = CC, this.mainIndex = DC
```

#### 78. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2826-L2833` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L892-L894) · [Before (L2826-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2826-L2833)

```diff
- 
-       function yR(XX) {
-         const RX = [];
-         do {
-           const CX = Object.getOwnPropertyNames(XX);
-           for (const XX of CX) dR(RX, XX)
-         } while (XX = Object.getPrototypeOf(XX));
-         return RX
+       map(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return CC.empty ? this : OC.create(this.Ey.map((lC => lC.map(CC, DC))), this.mainIndex)
```

#### 79. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2835-L2839` → after: `L896-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L896-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L896-L901) · [Before (L2835-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2835-L2839)

```diff
- 
-       function kR(XX) {
-         const RX = [];
-         for (const CX in XX) MR.call(XX, CX) && RX.push(XX[CX]);
-         return RX
+       eq(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.Ey.length != CC.Ey.length || this.mainIndex != CC.mainIndex) return !1;
+         for (let lC = 0; lC < this.Ey.length; lC++)
+           if (!this.Ey[lC].eq(CC.Ey[lC], DC)) return !1;
+         return !0
```

#### 80. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2841-L2845` → after: `L903-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L903-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L903-L904) · [Before (L2841-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2841-L2845)

```diff
- 
-       function mR(XX, RX) {
-         const CX = new Array(XX);
-         for (let fX = 0; fX < XX; fX++) CX[fX] = RX(fX);
-         return CX
+       get main() {
+         return this.Ey[this.mainIndex]
```

#### 81. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2847-L2851` → after: `L906-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L906-L907) · [Before (L2847-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2847-L2851)

```diff
- 
-       function vR(XX, RX) {
-         const CX = [];
-         for (const fX of XX) CX.push(RX ? RX(fX) : fX);
-         return CX
+       asSingle() {
+         return 1 == this.Ey.length ? this : new OC([this.main], 0)
```

#### 82. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2853-L2859` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L909-L911) · [Before (L2853-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2853-L2859)

```diff
- 
-       function KR(XX) {
-         for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
-         for (const aX of CX)
-           if (void 0 !== aX)
-             for (const RX in aX) UR(aX, RX) && (XX[RX] = aX[RX]);
-         return XX
+       addRange(CC) {
+         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return OC.create([CC].concat(this.Ey), DC ? 0 : this.mainIndex + 1)
```

#### 83. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2861-L2872` → after: `L913-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L913-L916) · [Before (L2861-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2861-L2872)

```diff
- 
-       function qR(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uC;
-         if (XX === RX) return !0;
-         if (!XX || !RX) return !1;
-         for (const fX in XX)
-           if (MR.call(XX, fX)) {
-             if (!MR.call(RX, fX)) return !1;
-             if (!CX(XX[fX], RX[fX])) return !1
-           } for (const fX in RX)
-           if (MR.call(RX, fX) && !MR.call(XX, fX)) return !1;
-         return !0
+       replaceRange(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
+           lC = this.Ey.slice();
+         return lC[DC] = CC, OC.create(lC, this.mainIndex)
```

#### 84. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2874-L2881` → after: `L918-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L918-L921) · [Before (L2874-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2874-L2881)

```diff
- 
-       function lR(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hC;
-         const fX = new Map;
-         for (let aX = 0; aX < XX.length; aX++) {
-           const nX = XX[aX],
-             AX = RX(nX);
-           void 0 !== AX && fX.set(AX, CX(nX))
+       toJSON() {
+         return {
+           Ey: this.Ey.map((CC => CC.toJSON())),
+           main: this.mainIndex
```

#### 85. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2885-L2893` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L924-L926) · [Before (L2885-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2885-L2893)

```diff
- 
-       function YR(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hC;
-         const fX = [];
-         for (let aX = 0; aX < XX.length; aX++) {
-           const nX = XX[aX];
-           fX[RX(nX)] = CX(nX)
-         }
-         return fX
+       static fromJSON(CC) {
+         if (!CC || !Array.isArray(CC.Ey) || "number" != typeof CC.main || CC.main >= CC.Ey.length) throw new RangeError("Invalid JSON representation for EditorSelection");
+         return new OC(CC.Ey.map((CC => JC.fromJSON(CC))), CC.main)
```

#### 86. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2895-L2901` → after: `L928-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L928-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L928-L938) · [Before (L2895-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2895-L2901)

```diff
- 
-       function DR(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hC;
-         const fX = ER();
-         for (let aX = 0; aX < XX.length; aX++) {
-           const nX = XX[aX];
-           fX.add(RX(nX), CX(nX))
+       static single(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
+         return new OC([OC.range(CC, DC)], 0)
+       }
+       static create(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (0 == CC.length) throw new RangeError("A selection needs at least one range");
+         for (let lC = 0, oC = 0; oC < CC.length; oC++) {
+           let aC = CC[oC];
+           if (aC.empty ? aC.from <= lC : aC.from < lC) return OC.normalized(CC.slice(), DC);
+           lC = aC.to
```

#### 87. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2903` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L940) · [Before (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2903)

```diff
-         return fX
+         return new OC(CC, DC)
```

#### 88. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2905-L2908` → after: `L942-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L942-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L942-L946) · [Before (L2905-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2905-L2908)

```diff
- 
-       function IR(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hC;
-         return vR(DR(XX, RX).values(), CX)
+       static cursor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0,
+           oC = arguments.length > 3 ? arguments[3] : void 0;
+         return JC.create(CC, CC, (0 == DC ? 0 : DC < 0 ? 8 : 16) | (null == lC ? 7 : Math.min(6, lC)) | (null !== oC && void 0 !== oC ? oC : 16777215) << 6)
```

#### 89. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2910-L2917` → after: `L948-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L948-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L948-L962) · [Before (L2910-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2910-L2917)

```diff
- 
-       function wR(XX, RX) {
-         const CX = {};
-         if (void 0 !== XX)
-           for (let fX = 0; fX < XX.length; fX++) {
-             const aX = XX[fX],
-               nX = `${RX(aX)}`;
-             (CX[nX] ?? (CX[nX] = [])).push(aX)
+       static range(CC, DC, lC, oC, aC) {
+         let PC = (null !== lC && void 0 !== lC ? lC : 16777215) << 6 | (null == oC ? 7 : Math.min(6, oC));
+         return aC || CC == DC || (aC = DC < CC ? 1 : -1), DC < CC ? JC.create(DC, CC, 48 | PC) : JC.create(CC, DC, (aC ? aC < 0 ? 8 : 16 : 0) | PC)
+       }
+       static normalized(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = CC[DC];
+         CC.sort(((CC, DC) => CC.from - DC.from)), DC = CC.indexOf(lC);
+         for (let oC = 1; oC < CC.length; oC++) {
+           let lC = CC[oC],
+             aC = CC[oC - 1];
+           if (lC.empty ? lC.from <= aC.to : lC.from < aC.to) {
+             let PC = aC.from,
+               AC = Math.max(lC.to, aC.to);
+             oC <= DC && DC--, CC.splice(--oC, 2, lC.anchor > lC.head ? OC.range(AC, PC) : OC.range(PC, AC))
```

#### 90. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2919` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L964-L965) · [Before (L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2919)

```diff
-         return CX
+         }
+         return new OC(CC, DC)
```

#### 91. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2922-L2925` → after: `L969-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L969-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L969-L976) · [Before (L2922-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2922-L2925)

```diff
-       function HR(XX) {
-         const RX = {};
-         for (const CX in XX) MR.call(XX, CX) && (RX[CX] = XX[CX]);
-         return RX
+     function VC(CC, DC) {
+       for (let lC of CC.Ey)
+         if (lC.to > DC) throw new RangeError("Selection points outside of document")
+     }
+     let HC = 0;
+     class WC {
+       constructor(CC, DC, lC, oC, aC) {
+         this.combine = CC, this.compareInput = DC, this.compare = lC, this.isStatic = oC, this.id = HC++, this.default = CC([]), this.extensions = "function" == typeof aC ? aC(this) : aC
```

#### 92. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2927-L2932` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L978-L979) · [Before (L2927-L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2927-L2932)

```diff
- 
-       function sR(XX, RX) {
-         const CX = {};
-         for (const fX in RX) MR.call(RX, fX) && (CX[fX] = RX[fX]);
-         for (const fX in XX) MR.call(XX, fX) && (CX[fX] = XX[fX]);
-         return CX
+       get reader() {
+         return this
```

#### 93. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2934-L2936` → after: `L981-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L981-L983) · [Before (L2934-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2934-L2936)

```diff
- 
-       function OR(XX, RX) {
-         for (const CX in RX) MR.call(RX, CX) && (XX[CX] = RX[CX])
+       static define() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return new WC(CC.combine || (CC => CC), CC.compareInput || ((CC, DC) => CC === DC), CC.compare || (CC.combine ? (CC, DC) => CC === DC : mC), !!CC.static, CC.enables)
```

#### 94. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2938-L2940` → after: `L985-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L985-L986) · [Before (L2938-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2938-L2940)

```diff
- 
-       function gR(XX, RX) {
-         return null == RX ? void 0 : RX.bind(XX)
+       of(CC) {
+         return new fC([], this, 0, CC)
```

#### 95. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2942-L2945` → after: `L988-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L988-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L988-L990) · [Before (L2942-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2942-L2945)

```diff
- 
-       function ER() {
-         const XX = new Map;
-         return XX.add = tR, XX.remove = rR, XX
+       compute(CC, DC) {
+         if (this.isStatic) throw new Error("Can't compute a static facet");
+         return new fC(CC, this, 1, DC)
```

#### 96. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2947-L2950` → after: `L992-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L992-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L992-L994) · [Before (L2947-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2947-L2950)

```diff
- 
-       function tR(XX, RX) {
-         let CX = this.get(XX);
-         return void 0 !== CX ? CX.push(RX) : this.set(XX, CX = [RX]), CX
+       computeN(CC, DC) {
+         if (this.isStatic) throw new Error("Can't compute a static facet");
+         return new fC(CC, this, 2, DC)
```

#### 97. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2952-L2955` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L996-L997) · [Before (L2952-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2952-L2955)

```diff
- 
-       function rR(XX, RX) {
-         const CX = this.get(XX);
-         void 0 !== CX && (EC(CX, RX), CX.length || this.delete(XX))
+       from(CC, DC) {
+         return DC || (DC = CC => CC), this.compute([CC], (lC => DC(lC.field(CC))))
```

#### 98. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2958-L2964` → after: `L1001-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1001-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1001-L1018) · [Before (L2958-L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2958-L2964)

```diff
-       function XC(XX) {
-         const RX = (null == XX ? void 0 : XX.slice()) ?? [];
-         let CX = 0;
- 
-         function fX() {
-           return CX === RX.length
-         }
+     function mC(CC, DC) {
+       return CC == DC || CC.length == DC.length && CC.every(((CC, lC) => CC === DC[lC]))
+     }
+     class fC {
+       constructor(CC, DC, lC, oC) {
+         this.dependencies = CC, this.facet = DC, this.type = lC, this.value = oC, this.id = HC++
+       }
+       dynamicSlot(CC) {
+         var DC;
+         let lC = this.value,
+           oC = this.facet.compareInput,
+           aC = this.id,
+           PC = CC[aC] >> 1,
+           AC = 2 == this.type,
+           KC = !1,
+           LC = !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2966-L2974` → after: `L1020-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1020-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1020-L1024) · [Before (L2966-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2966-L2974)

```diff
-           enqueue: function() {
-             RX.push(...arguments)
-           },
-           dequeue: function() {
-             if (fX()) throw new Error("Queue is empty");
-             const XX = RX[CX];
-             if (RX[CX] = void 0, CX++, CX > 100 && CX > RX.length >> 1) {
-               const XX = RX.length - CX;
-               RX.copyWithin(0, CX), RX.length = XX, CX = 0
+           create: CC => (CC.values[PC] = lC(CC), 1),
+           update(CC, DC) {
+             if (KC && DC.docChanged || LC && (DC.docChanged || DC.selection) || gC(CC, vC)) {
+               let DC = lC(CC);
+               if (AC ? !GC(DC, CC.values[PC], oC) : !oC(DC, CC.values[PC])) return CC.values[PC] = DC, 1
```

#### 100. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2976` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1026) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2976)

```diff
-             return XX
+             return 0
```

#### 101. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2978` → after: `L1028-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1028-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1028-L1035) · [Before (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2978)

```diff
-           yd: fX
+           reconfigure: (CC, DC) => {
+             let KC, LC = DC.config.address[aC];
+             if (null != LC) {
+               let aC = bD(DC, LC);
+               if (this.dependencies.every((lC => lC instanceof WC ? DC.facet(lC) === CC.facet(lC) : !(lC instanceof NC) || DC.field(lC, !1) == CC.field(lC, !1))) || (AC ? GC(KC = lC(CC), aC, oC) : oC(KC = lC(CC), aC))) return CC.values[PC] = aC, 0
+             } else KC = lC(CC);
+             return CC.values[PC] = KC, 1
+           }
```

#### 102. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L2982-L3043` → after: `L1040-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1040-L1045) · [Before (L2982-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L2982-L3043)

```diff
-       function RC(XX, RX) {
-         const CX = new Map;
-         let fX = 0;
- 
-         function* aX() {
-           for (const XX of CX.values()) CC(XX) ? yield* XX: yield XX
-         }
-         const nX = {
-           has(fX) {
-             const aX = XX(fX);
-             if (!CX.has(aX)) return !1;
-             const nX = CX.get(aX);
-             return CC(nX) ? WX(nX, fX, RX) : RX(nX, fX)
-           },
-           add(aX) {
-             const nX = XX(aX);
- ... (46 more removed lines; see GitHub link above)
+     function GC(CC, DC, lC) {
+       if (CC.length != DC.length) return !1;
+       for (let oC = 0; oC < CC.length; oC++)
+         if (!lC(CC[oC], DC[oC])) return !1;
+       return !0
+     }
```

#### 103. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3045-L3047` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1047-L1051) · [Before (L3045-L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3045-L3047)

```diff
-       function CC(XX) {
-         return Array.isArray(XX)
-       }
+     function gC(CC, DC) {
+       let lC = !1;
+       for (let oC of DC) 1 & vD(CC, oC) && (lC = !0);
+       return lC
+     }
```

#### 104. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3049-L3051` → after: `L1053-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1053-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1053-L1057) · [Before (L3049-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3049-L3051)

```diff
-       function fC(XX) {
-         return CC(XX) ? XX : [XX]
-       }
+     function zC(CC, DC, lC) {
+       let oC = lC.map((DC => CC[DC.id])),
+         aC = lC.map((CC => CC.type)),
+         PC = oC.filter((CC => !(1 & CC))),
+         AC = CC[DC.id] >> 1;
```

#### 105. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3054` → after: `L1060-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1060-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1060-L1067) · [Before (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3054)

```diff
-         return "string" === typeof XX
+         let lC = [];
+         for (let DC = 0; DC < oC.length; DC++) {
+           let PC = bD(CC, oC[DC]);
+           if (2 == aC[DC])
+             for (let CC of PC) lC.push(CC);
+           else lC.push(PC)
+         }
+         return DC.combine(lC)
```

#### 106. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3056-L3058` → after: `L1069-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1069-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1069-L1158) · [Before (L3056-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3056-L3058)

```diff
- 
-       function nC(XX) {
-         return "number" === typeof XX
+       return {
+         create(CC) {
+           for (let DC of oC) vD(CC, DC);
+           return CC.values[AC] = KC(CC), 1
+         },
+         update(CC, lC) {
+           if (!gC(CC, PC)) return 0;
+           let oC = KC(CC);
+           return DC.compare(oC, CC.values[AC]) ? 0 : (CC.values[AC] = oC, 1)
+         },
+         reconfigure(CC, aC) {
+           let PC = gC(CC, oC),
+             LC = aC.config.facets[DC.id],
+             vC = aC.facet(DC);
+           if (LC && !PC && mC(lC, LC)) return CC.values[AC] = vC, 0;
+           let bC = KC(CC);
+ ... (74 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3060-L3062` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1160-L1161) · [Before (L3060-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3060-L3062)

```diff
- 
-       function AC(XX, RX) {
-         return void 0 !== XX && RX(XX) ? XX : void 0
+       get(CC) {
+         return CC.config.compartments.get(this)
```

#### 108. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3064-L3066` → after: `L1163-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1163-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1163-L1166) · [Before (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3064-L3066)

```diff
- 
-       function oC(XX, RX) {
-         return void 0 !== XX && RX(XX) ? XX : Tf.fail(`Invalid cast. The supplied value ${XX} did not pass the test '${Tf.getFunctionName(RX)}'.`)
+     }
+     class KD {
+       constructor(CC, DC) {
+         this.compartment = CC, this.inner = DC
```

#### 109. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3068-L3072` → after: `L1168-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1168-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1168-L1171) · [Before (L3068-L3072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3068-L3072)

```diff
- 
-       function iC(XX) {}
- 
-       function LC() {
-         return !1
+     }
+     class LD {
+       constructor(CC, DC, lC, oC, aC, PC) {
+         for (this.base = CC, this.compartments = DC, this.dynamicSlots = lC, this.address = oC, this.staticValues = aC, this.facets = PC, this.statusTemplate = []; this.statusTemplate.length < lC.length;) this.statusTemplate.push(0)
```

#### 110. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3074-L3076` → after: `L1173-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1173-L1175) · [Before (L3074-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3074-L3076)

```diff
- 
-       function cC() {
-         return !0
+       staticFacet(CC) {
+         let DC = this.address[CC.id];
+         return null == DC ? CC.default : this.staticValues[DC >> 1]
```

#### 111. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3079-L3081` → after: `L1191-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1191-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1191-L1310) · [Before (L3079-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3079-L3081)

```diff
-       function dC() {}
- 
-       function hC(XX) {
+             function PC(CC, AC) {
+               let KC = aC.get(CC);
+               if (null != KC) {
+                 if (KC <= AC) return;
+                 let DC = oC[KC].indexOf(CC);
+                 DC > -1 && oC[KC].splice(DC, 1), CC instanceof KD && lC.delete(CC.compartment)
+               }
+               if (aC.set(CC, AC), Array.isArray(CC))
+                 for (let DC of CC) PC(DC, AC);
+               else if (CC instanceof KD) {
+                 if (lC.has(CC.compartment)) throw new RangeError("Duplicate use of compartment in extensions");
+                 let oC = DC.get(CC.compartment) || CC.inner;
+                 lC.set(CC.compartment, oC), PC(oC, AC)
+               } else if (CC instanceof PD) PC(CC.inner, CC.prec);
+               else if (CC instanceof NC) oC[AC].push(CC), CC.provides && PC(CC.provides, AC);
+               else if (CC instanceof fC) oC[AC].push(CC), CC.facet.extensions && PC(CC.facet.extensions, DD);
+ ... (104 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3084-L3086` → after: `L1313-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1313-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1313-L1317) · [Before (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3084-L3086)

```diff
- 
-       function PC(XX) {
-         return XX.toLowerCase()
+     }
+     xD.reconfigure = xD.define(), xD.appendConfig = xD.define();
+     class nD {
+       constructor(CC, DC, lC, oC, aC, PC) {
+         this.startState = CC, this.changes = DC, this.selection = lC, this.effects = oC, this.annotations = aC, this.scrollIntoView = PC, this._doc = null, this._state = null, lC && VC(lC, DC.newLength), aC.some((CC => CC.type == nD.time)) || (this.annotations = aC.concat(nD.time … [truncated]
```

#### 113. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3088-L3091` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1319-L1320) · [Before (L3088-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3088-L3091)

```diff
-       var GC = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
- 
-       function NC(XX) {
-         return GC.test(XX) ? XX.replace(GC, PC) : XX
+       static create(CC, DC, lC, oC, aC, PC) {
+         return new nD(CC, DC, lC, oC, aC, PC)
```

#### 114. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3093-L3095` → after: `L1322-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1322-L1323) · [Before (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3093-L3095)

```diff
- 
-       function eC() {
-         throw new Error("Not implemented")
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
```

#### 115. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3097-L3100` → after: `L1325-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1325-L1326) · [Before (L3097-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3097-L3100)

```diff
- 
-       function bC(XX) {
-         let RX;
-         return () => (XX && (RX = XX(), XX = void 0), RX)
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
```

#### 116. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3102-L3109` → after: `L1328-L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1328-L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1328-L1329) · [Before (L3102-L3109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3102-L3109)

```diff
- 
-       function QC(XX) {
-         const RX = new Map;
-         return CX => {
-           const fX = `${typeof CX}:${CX}`;
-           let aX = RX.get(fX);
-           return void 0 !== aX || RX.has(fX) || (aX = XX(CX), RX.set(fX, aX)), aX
-         }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
```

#### 117. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3111-L3114` → after: `L1331-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1331-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1331-L1333) · [Before (L3111-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3111-L3114)

```diff
-       var TC = (XX => (XX[XX.None = 0] = "None", XX[XX.Normal = 1] = "Normal", XX[XX.Aggressive = 2] = "Aggressive", XX[XX.VeryAggressive = 3] = "VeryAggressive", XX))(TC || {});
- 
-       function uC(XX, RX) {
-         return XX === RX
+       annotation(CC) {
+         for (let DC of this.annotations)
+           if (DC.type == CC) return DC.value
```

#### 118. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3116-L3118` → after: `L1335-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1335-L1336) · [Before (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3116-L3118)

```diff
- 
-       function jC(XX, RX) {
-         return XX === RX || void 0 !== XX && void 0 !== RX && XX.toUpperCase() === RX.toUpperCase()
+       get docChanged() {
+         return !this.changes.empty
```

#### 119. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3120-L3122` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1338-L1339) · [Before (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3120-L3122)

```diff
- 
-       function SC(XX, RX) {
-         return uC(XX, RX)
+       get reconfigured() {
+         return this.startState.config != this.state.config
```

#### 120. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3124-L3126` → after: `L1341-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1341-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1341-L1343) · [Before (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3124-L3126)

```diff
- 
-       function zC(XX, RX) {
-         return XX === RX ? 0 : void 0 === XX ? -1 : void 0 === RX ? 1 : XX < RX ? -1 : 1
+       isUserEvent(CC) {
+         let DC = this.annotation(nD.userEvent);
+         return !(!DC || !(DC == CC || DC.length > CC.length && DC.slice(0, CC.length) == CC && "." == DC[CC.length]))
```

#### 121. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3129-L3130` → after: `L1347-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1347-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1347-L1474) · [Before (L3129-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3129-L3130)

```diff
-       function WC(XX, RX) {
-         return zC(XX, RX)
+     function wD(CC, DC) {
+       let lC = [];
+       for (let oC = 0, aC = 0;;) {
+         let PC, AC;
+         if (oC < CC.length && (aC == DC.length || DC[aC] >= CC[oC])) PC = CC[oC++], AC = CC[oC++];
+         else {
+           if (!(aC < DC.length)) return lC;
+           PC = DC[aC++], AC = DC[aC++]
+         }!lC.length || lC[lC.length - 1] < PC ? lC.push(PC, AC) : lC[lC.length - 1] < AC && (lC[lC.length - 1] = AC)
+       }
+     }
+ 
+     function uD(CC, DC, lC) {
+       var oC;
+       let aC, PC, AC;
+       return lC ? (aC = DC.changes, PC = dC.empty(DC.changes.length), AC = CC.changes.compose(DC.changes)) : (aC = DC.changes.map(CC.changes), PC = CC.changes.mapDesc(DC.changes, !0), AC = CC.changes.compose(aC)), {
+ ... (112 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3132-L3134` → after: `L1476-L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1476-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1476-L1488) · [Before (L3132-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3132-L3134)

```diff
- 
-       function ZC(XX, RX) {
-         return WC(null == XX ? void 0 : XX.start, null == RX ? void 0 : RX.start) || WC(null == XX ? void 0 : XX.length, null == RX ? void 0 : RX.length)
+       applyTransaction(CC) {
+         let DC, lC = this.config,
+           {
+             base: oC,
+             compartments: aC
+           } = lC;
+         for (let AC of CC.effects) AC.is(AD.reconfigure) ? (lC && (aC = new Map, lC.compartments.forEach(((CC, DC) => aC.set(DC, CC))), lC = null), aC.set(AC.value.compartment, AC.value.extension)) : AC.is(xD.reconfigure) ? (lC = null, oC = AC.value) : AC.is(xD.appendConfig) && ( … [truncated]
+         if (lC) DC = CC.startState.values.slice();
+         else {
+           lC = LD.resolve(oC, aC, this), DC = new MD(lC, this.doc, this.selection, lC.dynamicSlots.map((() => null)), ((CC, DC) => DC.reconfigure(CC, this)), null).values
+         }
+         let PC = CC.startState.facet(hD) ? CC.newSelection : CC.newSelection.asSingle();
+         new MD(lC, CC.newDoc, PC, DC, ((DC, lC) => lC.update(DC, CC)), CC)
```

#### 123. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3136-L3139` → after: `L1490-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1490-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1490-L1498) · [Before (L3136-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3136-L3139)

```diff
- 
-       function JC(XX, RX, CX) {
-         for (let fX = 0; fX < XX.length; fX++) RX = Math.max(RX, CX(XX[fX]));
-         return RX
+       replaceSelection(CC) {
+         return "string" == typeof CC && (CC = this.toText(CC)), this.changeByRange((DC => ({
+           changes: {
+             from: DC.from,
+             to: DC.to,
+             insert: CC
+           },
+           range: OC.cursor(DC.from + CC.length)
+         })))
```

#### 124. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3141-L3143` → after: `L1500-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1500-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1500-L1518) · [Before (L3141-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3141-L3143)

```diff
- 
-       function pC(XX, RX) {
-         return VR(XX, ((XX, CX) => -1 === RX(XX, CX) ? XX : CX))
+       changeByRange(CC) {
+         let DC = this.selection,
+           lC = CC(DC.Ey[0]),
+           oC = this.changes(lC.changes),
+           aC = [lC.range],
+           PC = sD(lC.effects);
+         for (let AC = 1; AC < DC.Ey.length; AC++) {
+           let lC = CC(DC.Ey[AC]),
+             KC = this.changes(lC.changes),
+             LC = KC.map(oC);
+           for (let CC = 0; CC < AC; CC++) aC[CC] = aC[CC].map(LC);
+           let vC = oC.mapDesc(KC, !0);
+           aC.push(lC.range.map(vC)), oC = oC.compose(LC), PC = xD.mapEffects(PC, LC).concat(xD.mapEffects(sD(lC.effects), vC))
+         }
+         return {
+           changes: oC,
+ ... (3 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3145-L3147` → after: `L1520-L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1520-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1520-L1522) · [Before (L3145-L3147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3145-L3147)

```diff
- 
-       function BC(XX, RX) {
-         return XX === RX ? 0 : void 0 === XX ? -1 : void 0 === RX ? 1 : (XX = XX.toUpperCase()) < (RX = RX.toUpperCase()) ? -1 : XX > RX ? 1 : 0
+       changes() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+         return CC instanceof dC ? CC : dC.of(CC, this.doc.length, this.facet(MD.lineSeparator))
```

#### 126. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3149-L3151` → after: `L1524-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1524-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1524-L1525) · [Before (L3149-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3149-L3151)

```diff
- 
-       function VC(XX, RX) {
-         return XX === RX ? 0 : void 0 === XX ? -1 : void 0 === RX ? 1 : (XX = XX.toLowerCase()) < (RX = RX.toLowerCase()) ? -1 : XX > RX ? 1 : 0
+       toText(CC) {
+         return rC.of(CC.split(this.facet(MD.lineSeparator) || ZC))
```

#### 127. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3153-L3155` → after: `L1527-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1527-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1527-L1530) · [Before (L3153-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3153-L3155)

```diff
- 
-       function MC(XX, RX) {
-         return zC(XX, RX)
+       sliceDoc() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
+         return this.doc.sliceString(CC, DC, this.lineBreak)
```

#### 128. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3157-L3159` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1532-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1532-L1534) · [Before (L3157-L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3157-L3159)

```diff
- 
-       function UC(XX) {
-         return XX ? BC : MC
+       facet(CC) {
+         let DC = this.config.address[CC.id];
+         return null == DC ? CC.default : (vD(this, DC), bD(this, DC))
```

#### 129. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3161-L3176` → after: `L1536-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1536-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1536-L1545) · [Before (L3161-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3161-L3176)

```diff
-       var FC, xC, yC = (() => function(XX) {
-         const RX = new Intl.Collator(XX, {
-           usage: "sort",
-           sensitivity: "variant",
-           numeric: !0
-         }).compare;
-         return (XX, CX) => function(XX, RX, CX) {
-           if (XX === RX) return 0;
-           if (void 0 === XX) return -1;
-           if (void 0 === RX) return 1;
-           const fX = CX(XX, RX);
-           return fX < 0 ? -1 : fX > 0 ? 1 : 0
-         }(XX, CX, RX)
-       })();
- 
-       function kC() {
+       toJSON(CC) {
+         let DC = {
+           doc: this.sliceDoc(),
+           selection: this.selection.toJSON()
+         };
+         if (CC)
+           for (let lC in CC) {
+             let oC = CC[lC];
+             oC instanceof NC && null != this.config.address[oC.id] && (DC[lC] = oC.spec.toJSON(this.field(CC[lC]), this))
+           }
```

#### 130. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3179-L3181` → after: `L1548-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1548-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1548-L1563) · [Before (L3179-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3179-L3181)

```diff
- 
-       function mC(XX) {
-         xC !== XX && (xC = XX, FC = void 0)
+       static fromJSON(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         if (!CC || "string" != typeof CC.doc) throw new RangeError("Invalid JSON representation for EditorState");
+         let oC = [];
+         if (lC)
+           for (let aC in lC)
+             if (Object.prototype.hasOwnProperty.call(CC, aC)) {
+               let DC = lC[aC],
+                 PC = CC[aC];
+               oC.push(DC.init((CC => DC.spec.fromJSON(PC, CC))))
+             } return MD.create({
+           doc: CC.doc,
+           selection: OC.fromJSON(CC.selection),
+           extensions: DC.extensions ? oC.concat([DC.extensions]) : oC
+         })
```

#### 131. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3183-L3185` → after: `L1565-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1565-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1565-L1570) · [Before (L3183-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3183-L3185)

```diff
- 
-       function vC(XX, RX) {
-         return FC ?? (FC = yC(xC)), FC(XX, RX)
+       static create() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           DC = LD.resolve(CC.extensions || [], new Map),
+           lC = CC.doc instanceof rC ? CC.doc : rC.of((CC.doc || "").split(DC.staticFacet(MD.lineSeparator) || ZC)),
+           oC = CC.selection ? CC.selection instanceof OC ? CC.selection : OC.single(CC.selection.anchor, CC.selection.head) : OC.single(0);
+         return VC(oC, lC.length), DC.staticFacet(hD) || (oC = oC.asSingle()), new MD(DC, lC, oC, DC.dynamicSlots.map((() => null)), ((CC, DC) => DC.create(CC)), null)
```

#### 132. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3187-L3189` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1572-L1573) · [Before (L3187-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3187-L3189)

```diff
- 
-       function KC(XX, RX, CX, fX) {
-         return XX === RX ? 0 : void 0 === XX ? -1 : void 0 === RX ? 1 : fX(XX[CX], RX[CX])
+       get tabSize() {
+         return this.facet(MD.tabSize)
```

#### 133. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3191-L3193` → after: `L1575-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1575-L1576) · [Before (L3191-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3191-L3193)

```diff
- 
-       function qC(XX, RX) {
-         return WC(XX ? 1 : 0, RX ? 1 : 0)
+       get lineBreak() {
+         return this.facet(MD.lineSeparator) || "\n"
```

#### 134. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3195-L3208` → after: `L1578-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1578-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1578-L1597) · [Before (L3195-L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3195-L3208)

```diff
- 
-       function lC(XX, RX, CX) {
-         const fX = Math.max(2, Math.floor(.34 * XX.length));
-         let aX, nX = Math.floor(.4 * XX.length) + 1;
-         for (const AX of RX) {
-           const RX = CX(AX);
-           if (void 0 !== RX && Math.abs(RX.length - XX.length) <= fX) {
-             if (RX === XX) continue;
-             if (RX.length < 3 && RX.toLowerCase() !== XX.toLowerCase()) continue;
-             const CX = YC(XX, RX, nX - .1);
-             if (void 0 === CX) continue;
-             Tf.assert(CX < nX), nX = CX, aX = AX
-           }
-         }
+       get readOnly() {
+         return this.facet(iD)
+       }
+       phrase(CC) {
+         for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
+         for (let aC of this.facet(MD.phrases))
+           if (Object.prototype.hasOwnProperty.call(aC, CC)) {
+             CC = aC[CC];
+             break
+           } return lC.length && (CC = CC.replace(/\$(\$|\d*)/g, ((CC, DC) => {
+           if ("$" == DC) return "$";
+           let oC = +(DC || 1);
+           return !oC || oC > lC.length ? CC : lC[oC - 1]
+         }))), CC
+       }
+       languageDataAt(CC, DC) {
+ ... (4 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3211-L3232` → after: `L1600-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1600-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1600-L1618) · [Before (L3211-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3211-L3232)

```diff
- 
-       function YC(XX, RX, CX) {
-         let fX = new Array(RX.length + 1),
-           aX = new Array(RX.length + 1);
-         const nX = CX + .01;
-         for (let oX = 0; oX <= RX.length; oX++) fX[oX] = oX;
-         for (let oX = 1; oX <= XX.length; oX++) {
-           const AX = XX.charCodeAt(oX - 1),
-             iX = Math.ceil(oX > CX ? oX - CX : 1),
-             LX = Math.floor(RX.length > CX + oX ? CX + oX : RX.length);
-           aX[0] = oX;
-           let cX = oX;
-           for (let XX = 1; XX < iX; XX++) aX[XX] = nX;
-           for (let CX = iX; CX <= LX; CX++) {
-             const nX = XX[oX - 1].toLowerCase() === RX[CX - 1].toLowerCase() ? fX[CX - 1] + .1 : fX[CX - 1] + 2,
-               iX = AX === RX.charCodeAt(CX - 1) ? fX[CX - 1] : Math.min(fX[CX] + 1, aX[CX - 1] + 1, nX);
- ... (6 more removed lines; see GitHub link above)
+       charCategorizer(CC) {
+         let DC = this.languageDataAt("wordChars", CC);
+         return dD(DC.length ? DC[0] : "")
+       }
+       wordAt(CC) {
+         let {
+           text: DC,
+           from: lC,
+           length: oC
+         } = this.doc.lineAt(CC), aC = this.charCategorizer(CC), PC = CC - lC, AC = CC - lC;
+         for (; PC > 0;) {
+           let CC = jC(DC, PC, !1);
+           if (aC(DC.slice(CC, PC)) != ZD.Word) break;
+           PC = CC
+         }
+         for (; AC < oC;) {
+ ... (3 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3234-L3235` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1620) · [Before (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3234-L3235)

```diff
-         const AX = fX[RX.length];
-         return AX > CX ? void 0 : AX
+         return PC == AC ? null : OC.range(PC + lC, AC + lC)
```

#### 137. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3238-L3240` → after: `L1624-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1624-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1624-L1656) · [Before (L3238-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3238-L3240)

```diff
-       function DC(XX, RX, CX) {
-         const fX = XX.length - RX.length;
-         return fX >= 0 && (CX ? jC(XX.slice(fX), RX) : XX.indexOf(RX, fX) === fX)
+     function ID(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         oC = {};
+       for (let aC of CC)
+         for (let CC of Object.keys(aC)) {
+           let DC = aC[CC],
+             PC = oC[CC];
+           if (void 0 === PC) oC[CC] = DC;
+           else if (PC === DC || void 0 === DC);
+           else {
+             if (!Object.hasOwnProperty.call(lC, CC)) throw new Error("Config merge conflict for field " + CC);
+             oC[CC] = lC[CC](PC, DC)
+           }
+         }
+       for (let aC in DC) void 0 === oC[aC] && (oC[aC] = DC[aC]);
+       return oC
+ ... (17 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3243-L3244` → after: `L1660-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1660-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1660-L1666) · [Before (L3243-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3243-L3244)

```diff
-       function IC(XX, RX) {
-         return DC(XX, RX) ? XX.slice(0, XX.length - RX.length) : XX
+     function qD(CC, DC) {
+       return CC == DC || CC.constructor == DC.constructor && CC.eq(DC)
+     }
+     eD.prototype.startSide = eD.prototype.endSide = 0, eD.prototype.point = !1, eD.prototype.mapMode = UC.TrackDel;
+     class tD {
+       constructor(CC, DC, lC) {
+         this.from = CC, this.to = DC, this.value = lC
```

#### 139. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3246-L3248` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1668-L1669) · [Before (L3246-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3246-L3248)

```diff
- 
-       function wC(XX, RX) {
-         return DC(XX, RX) ? XX.slice(0, XX.length - RX.length) : void 0
+       static create(CC, DC, lC) {
+         return new tD(CC, DC, lC)
```

#### 140. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3251-L3268` → after: `L1673-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1673-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1673-L1678) · [Before (L3251-L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3251-L3268)

```diff
-       function HC(XX) {
-         let RX = XX.length;
-         for (let CX = RX - 1; CX > 0; CX--) {
-           let fX = XX.charCodeAt(CX);
-           if (fX >= 48 && fX <= 57)
-             do {
-               --CX, fX = XX.charCodeAt(CX)
-             } while (CX > 0 && fX >= 48 && fX <= 57);
-           else {
-             if (!(CX > 4) || 110 !== fX && 78 !== fX) break;
-             if (--CX, fX = XX.charCodeAt(CX), 105 !== fX && 73 !== fX) break;
-             if (--CX, fX = XX.charCodeAt(CX), 109 !== fX && 77 !== fX) break;
-             --CX, fX = XX.charCodeAt(CX)
-           }
-           if (45 !== fX && 46 !== fX) break;
-           RX = CX
- ... (2 more removed lines; see GitHub link above)
+     function FD(CC, DC) {
+       return CC.from - DC.from || CC.value.startSide - DC.value.startSide
+     }
+     class JD {
+       constructor(CC, DC, lC, oC) {
+         this.from = CC, this.to = DC, this.value = lC, this.dKC = oC
```

#### 141. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3270-L3274` → after: `L1680-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1680-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1680-L1681) · [Before (L3270-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3270-L3274)

```diff
- 
-       function sC(XX, RX) {
-         for (let CX = 0; CX < XX.length; CX++)
-           if (XX[CX] === RX) return OC(XX, CX), !0;
-         return !1
+       get length() {
+         return this.to[this.to.length - 1]
```

#### 142. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3276-L3279` → after: `L1683-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1683-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1683-L1692) · [Before (L3276-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3276-L3279)

```diff
- 
-       function OC(XX, RX) {
-         for (let CX = RX; CX < XX.length - 1; CX++) XX[CX] = XX[CX + 1];
-         XX.pop()
+       findIndex(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           aC = lC ? this.to : this.from;
+         for (let PC = oC, AC = aC.length;;) {
+           if (PC == AC) return PC;
+           let oC = PC + AC >> 1,
+             KC = aC[oC] - CC || (lC ? this.value[oC].endSide : this.value[oC].startSide) - DC;
+           if (oC == PC) return KC >= 0 ? PC : AC;
+           KC >= 0 ? AC = oC : PC = oC + 1
+         }
```

#### 143. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3281-L3283` → after: `L1694-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1694-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1694-L1696) · [Before (L3281-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3281-L3283)

```diff
- 
-       function gC(XX, RX) {
-         XX[RX] = XX[XX.length - 1], XX.pop()
+       between(CC, DC, lC, oC) {
+         for (let aC = this.findIndex(DC, -1e9, !0), PC = this.findIndex(lC, 1e9, !1, aC); aC < PC; aC++)
+           if (!1 === oC(this.from[aC] + CC, this.to[aC] + CC, this.value[aC])) return !1
```

#### 144. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3285-L3291` → after: `L1698-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1698-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1698-L1718) · [Before (L3285-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3285-L3291)

```diff
- 
-       function EC(XX, RX) {
-         return function(XX, RX) {
-           for (let CX = 0; CX < XX.length; CX++)
-             if (RX(XX[CX])) return gC(XX, CX), !0;
-           return !1
-         }(XX, (XX => XX === RX))
+       map(CC, DC) {
+         let lC = [],
+           oC = [],
+           aC = [],
+           PC = -1,
+           AC = -1;
+         for (let KC = 0; KC < this.value.length; KC++) {
+           let LC, vC, bC = this.value[KC],
+             cC = this.from[KC] + CC,
+             hC = this.to[KC] + CC;
+           if (cC == hC) {
+             let CC = DC.mapPos(cC, bC.startSide, bC.mapMode);
+             if (null == CC) continue;
+             if (LC = vC = CC, bC.startSide != bC.endSide && (vC = DC.mapPos(cC, bC.endSide), vC < LC)) continue
+           } else if (LC = DC.mapPos(cC, bC.startSide), vC = DC.mapPos(hC, bC.endSide), LC > vC || LC == vC && bC.startSide > 0 && bC.endSide <= 0) continue;
+           (vC - LC || bC.endSide - bC.startSide) < 0 || (PC < 0 && (PC = LC), bC.point && (AC = Math.max(AC, vC - LC)), lC.push(bC), oC.push(LC - PC), aC.push(vC - PC))
+ ... (5 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3293-L3295` → after: `L1720-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1720-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1720-L1723) · [Before (L3293-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3293-L3295)

```diff
- 
-       function tC(XX) {
-         return XX ? hC : NC
+     }
+     class OD {
+       constructor(CC, DC, lC, oC) {
+         this.chunkPos = CC, this.chunk = DC, this.nextLayer = lC, this.dKC = oC
```

#### 146. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3297-L3303` → after: `L1725-L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1725-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1725-L1726) · [Before (L3297-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3297-L3303)

```diff
- 
-       function rC(XX) {
-         let {
-           prefix: RX,
-           suffix: CX
-         } = XX;
-         return `${RX}*${CX}`
+       static create(CC, DC, lC, oC) {
+         return new OD(CC, DC, lC, oC)
```

#### 147. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3305-L3307` → after: `L1728-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1728-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1728-L1730) · [Before (L3305-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3305-L3307)

```diff
- 
-       function Xf(XX, RX) {
-         return Tf.assert(nf(XX, RX)), RX.substring(XX.prefix.length, RX.length - XX.suffix.length)
+       get length() {
+         let CC = this.chunk.length - 1;
+         return CC < 0 ? 0 : Math.max(this.chunkEnd(CC), this.nextLayer.length)
```

#### 148. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3309-L3316` → after: `L1732-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1732-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1732-L1735) · [Before (L3309-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3309-L3316)

```diff
- 
-       function Rf(XX, RX, CX) {
-         let fX, aX = -1;
-         for (let nX = 0; nX < XX.length; nX++) {
-           const AX = XX[nX],
-             oX = RX(AX);
-           oX.prefix.length > aX && nf(oX, CX) && (aX = oX.prefix.length, fX = AX)
-         }
+       get size() {
+         if (this.yc) return 0;
+         let CC = this.nextLayer.size;
+         for (let DC of this.chunk) CC += DC.value.length;
```

#### 149. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3319-L3321` → after: `L1738-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1738-L1739) · [Before (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3319-L3321)

```diff
- 
-       function Cf(XX, RX, CX) {
-         return CX ? jC(XX.slice(0, RX.length), RX) : 0 === XX.lastIndexOf(RX, 0)
+       chunkEnd(CC) {
+         return this.chunkPos[CC] + this.chunk[CC].length
```

#### 150. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3323-L3325` → after: `L1741-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1741-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1741-L1785) · [Before (L3323-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3323-L3325)

```diff
- 
-       function ff(XX, RX) {
-         return Cf(XX, RX) ? XX.substr(RX.length) : XX
+       update(CC) {
+         let {
+           add: DC = [],
+           sort: lC = !1,
+           filterFrom: oC = 0,
+           filterTo: aC = this.length
+         } = CC, PC = CC.filter;
+         if (0 == DC.length && !PC) return this;
+         if (lC && (DC = DC.slice().sort(FD)), this.yc) return DC.length ? OD.of(DC) : this;
+         let AC = new WD(this, null, -1).goto(0),
+           KC = 0,
+           LC = [],
+           vC = new VD;
+         for (; AC.value || KC < DC.length;)
+           if (KC < DC.length && (AC.from - DC[KC].from || AC.startSide - DC[KC].value.startSide) >= 0) {
+             let CC = DC[KC++];
+ ... (29 more added lines; see GitHub link above)
```

#### 151. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3327-L3330` → after: `L1787-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1787-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1787-L1795) · [Before (L3327-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3327-L3330)

```diff
- 
-       function af(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hC;
-         return Cf(CX(XX), CX(RX)) ? XX.substring(RX.length) : void 0
+       between(CC, DC, lC) {
+         if (!this.yc) {
+           for (let oC = 0; oC < this.chunk.length; oC++) {
+             let aC = this.chunkPos[oC],
+               PC = this.chunk[oC];
+             if (DC >= aC && CC <= aC + PC.length && !1 === PC.between(aC, CC - aC, DC - aC, lC)) return
+           }
+           this.nextLayer.between(CC, DC, lC)
+         }
```

#### 152. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3332-L3338` → after: `L1797-L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1797-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1797-L1799) · [Before (L3332-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3332-L3338)

```diff
- 
-       function nf(XX, RX) {
-         let {
-           prefix: CX,
-           suffix: fX
-         } = XX;
-         return RX.length >= CX.length + fX.length && Cf(RX, CX) && DC(RX, fX)
+       iter() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return mD.from([this]).goto(CC)
```

#### 153. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3340-L3342` → after: `L1801-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1801-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1801-L1802) · [Before (L3340-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3340-L3342)

```diff
- 
-       function Af(XX, RX) {
-         return CX => XX(CX) && RX(CX)
+       get yc() {
+         return this.nextLayer == this
```

#### 154. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3344-L3352` → after: `L1804-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1804-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1804-L1806) · [Before (L3344-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3344-L3352)

```diff
- 
-       function of() {
-         for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-         return function() {
-           let XX;
-           for (const CX of RX)
-             if (XX = CX(...arguments), XX) return XX;
-           return XX
-         }
+       static iter(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return mD.from(CC).goto(DC)
```

#### 155. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3354-L3357` → after: `L1808-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1808-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1808-L1831) · [Before (L3354-L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3354-L3357)

```diff
- 
-       function Lf(XX) {
-         return function() {
-           return !XX(...arguments)
+       static compare(CC, DC, lC, oC) {
+         let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+           PC = CC.filter((CC => CC.dKC > 0 || !CC.yc && CC.dKC >= aC)),
+           AC = DC.filter((CC => CC.dKC > 0 || !CC.yc && CC.dKC >= aC)),
+           KC = HD(PC, AC, lC),
+           LC = new GD(PC, KC, aC),
+           vC = new GD(AC, KC, aC);
+         lC.iterGaps(((CC, DC, lC) => gD(LC, CC, vC, DC, lC, oC))), lC.empty && 0 == lC.length && gD(LC, 0, vC, 0, 0, oC)
+       }
+       static eq(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           oC = arguments.length > 3 ? arguments[3] : void 0;
+         null == oC && (oC = 999999999);
+         let aC = CC.filter((CC => !CC.yc && DC.indexOf(CC) < 0)),
+           PC = DC.filter((DC => !DC.yc && CC.indexOf(DC) < 0));
+         if (aC.length != PC.length) return !1;
+ ... (8 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3360-L3364` → after: `L1834-L1861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1834-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1834-L1861) · [Before (L3360-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3360-L3364)

```diff
- 
-       function df(XX) {}
- 
-       function hf(XX) {
-         return void 0 === XX ? void 0 : [XX]
+       static spans(CC, DC, lC, oC) {
+         let aC = new GD(CC, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(DC),
+           PC = DC,
+           AC = aC.openStart;
+         for (;;) {
+           let CC = Math.min(aC.to, lC);
+           if (aC.point) {
+             let lC = aC.activeForPoint(aC.to),
+               KC = aC.pointFrom < DC ? lC.length + 1 : aC.point.startSide < 0 ? lC.length : Math.min(lC.length, AC);
+             oC.point(PC, CC, aC.point, lC, KC, aC.pointRank), AC = Math.min(aC.openEnd(CC), lC.length)
+           } else CC > PC && (oC.span(PC, CC, aC.active, AC), AC = aC.openEnd(CC));
+           if (aC.to > lC) return AC + (aC.point && aC.to > lC ? 1 : 0);
+           PC = aC.to, aC.next()
+         }
+       }
+       static of (CC) {
+ ... (12 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3366-L3380` → after: `L1863-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1863-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1863-L1867) · [Before (L3366-L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3366-L3380)

```diff
- 
-       function Pf(XX, RX, CX, fX, aX, nX) {
-         nX ?? (nX = iC);
-         let AX = 0,
-           oX = 0;
-         const iX = XX.length,
-           LX = RX.length;
-         let cX = !1;
-         for (; AX < iX && oX < LX;) {
-           const iX = XX[AX],
-             LX = RX[oX],
-             dX = CX(iX, LX); - 1 === dX ? (fX(iX), AX++, cX = !0) : 1 === dX ? (aX(LX), oX++, cX = !0) : (nX(LX, iX), AX++, oX++)
-         }
-         for (; AX < iX;) fX(XX[AX++]), cX = !0;
-         for (; oX < LX;) aX(RX[oX++]), cX = !0;
+       static join(CC) {
+         if (!CC.length) return OD.empty;
+         let DC = CC[CC.length - 1];
+         for (let lC = CC.length - 2; lC >= 0; lC--)
+           for (let oC = CC[lC]; oC != OD.empty; oC = oC.nextLayer) DC = new OD(oC.chunkPos, oC.chunk, DC, Math.max(oC.dKC, DC.dKC));
```

#### 158. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3383-L3386` → after: `L1870-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1870-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1870-L1874) · [Before (L3383-L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3383-L3386)

```diff
- 
-       function Gf(XX) {
-         const RX = [];
-         return Nf(XX, RX, void 0, 0), RX
+     }
+     OD.empty = new OD([], [], null, -1), OD.empty.nextLayer = OD.empty;
+     class VD {
+       finishChunk(CC) {
+         this.chunks.push(new JD(this.from, this.to, this.value, this.dKC)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.dKC), this.dKC = -1, CC && (this.from = [], this.to = [], this.value = [])
```

#### 159. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3388-L3393` → after: `L1876-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1876-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1876-L1877) · [Before (L3388-L3393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3388-L3393)

```diff
- 
-       function Nf(XX, RX, CX, fX) {
-         for (const aX of XX[fX]) {
-           let nX;
-           CX ? (nX = CX.slice(), nX.push(aX)) : nX = [aX], fX === XX.length - 1 ? RX.push(nX) : Nf(XX, RX, nX, fX + 1)
-         }
+       constructor() {
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.dKC = -1, this.setMaxPoint = -1, this.nextLayer = null
```

#### 160. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3395-L3402` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1879-L1880) · [Before (L3395-L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3395-L3402)

```diff
- 
-       function ef(XX, RX) {
-         if (void 0 !== XX) {
-           const CX = XX.length;
-           let fX = 0;
-           for (; fX < CX && RX(XX[fX]);) fX++;
-           return XX.slice(0, fX)
-         }
+       add(CC, DC, lC) {
+         this.addInner(CC, DC, lC) || (this.nextLayer || (this.nextLayer = new VD)).add(CC, DC, lC)
```

#### 161. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3404-L3411` → after: `L1882-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1882-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1882-L1885) · [Before (L3404-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3404-L3411)

```diff
- 
-       function bf(XX, RX) {
-         if (void 0 !== XX) {
-           const CX = XX.length;
-           let fX = 0;
-           for (; fX < CX && RX(XX[fX]);) fX++;
-           return XX.slice(fX)
-         }
+       addInner(CC, DC, lC) {
+         let oC = CC - this.lastTo || lC.startSide - this.last.endSide;
+         if (oC <= 0 && (CC - this.lastFrom || lC.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+         return !(oC < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = CC), this.from.push(CC - this.chunkStart), this.to.push(DC - this.chunkStart), this.last = lC, this.lastFrom = CC, this.lastTo = DC, this.value.push(lC), lC.poi … [truncated]
```

#### 162. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3413-L3415` → after: `L1887-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1887-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1887-L1891) · [Before (L3413-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3413-L3415)

```diff
- 
-       function Qf() {
-         return "undefined" !== typeof process && !!process.nextTick && !process.browser && !0
+       addChunk(CC, DC) {
+         if ((CC - this.lastTo || DC.value[0].startSide - this.last.endSide) < 0) return !1;
+         this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, DC.dKC), this.chunks.push(DC), this.chunkPos.push(CC);
+         let lC = DC.value.length - 1;
+         return this.last = DC.value[lC], this.lastFrom = DC.from[lC] + CC, this.lastTo = DC.to[lC] + CC, !0
```

#### 163. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3417-L3470` → after: `L1893-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1893-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1893-L1901) · [Before (L3417-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3417-L3470)

```diff
-       var Tf, uf = (XX => (XX[XX.Off = 0] = "Off", XX[XX.Error = 1] = "Error", XX[XX.Warning = 2] = "Warning", XX[XX.Info = 3] = "Info", XX[XX.Verbose = 4] = "Verbose", XX))(uf || {});
-       (XX => {
-         let RX = 0;
- 
-         function CX(RX) {
-           return XX.currentLogLevel <= RX
-         }
- 
-         function fX(RX, fX) {
-           XX.loggingHost && CX(RX) && XX.loggingHost.log(RX, fX)
-         }
- 
-         function aX(XX) {
-           fX(3, XX)
-         }
-         var nX;
- ... (38 more removed lines; see GitHub link above)
+       finish() {
+         return this.finishInner(OD.empty)
+       }
+       finishInner(CC) {
+         if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return CC;
+         let DC = OD.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(CC) : CC, this.setMaxPoint);
+         return this.from = null, DC
+       }
+     }
```

#### 164. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3472-L3474` → after: `L1903-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1903-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1903-L1911) · [Before (L3472-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3472-L3474)

```diff
-         function PX(XX) {
-           let RX = arguments.length > 2 ? arguments[2] : void 0;
-           return LX(`${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Illegal value:"} ${"object"===typeof XX&&UR(XX,"kind")&&UR(XX,"pos")?"SyntaxKind: "+uX(XX.kind):JSON.stringify(XX)}`, RX || PX)
+     function HD(CC, DC, lC) {
+       let oC = new Map;
+       for (let PC of CC)
+         for (let CC = 0; CC < PC.chunk.length; CC++) PC.chunk[CC].dKC <= 0 && oC.set(PC.chunk[CC], PC.chunkPos[CC]);
+       let aC = new Set;
+       for (let PC of DC)
+         for (let CC = 0; CC < PC.chunk.length; CC++) {
+           let DC = oC.get(PC.chunk[CC]);
+           null == DC || (lC ? lC.mapPos(DC) : DC) != PC.chunkPos[CC] || (null === lC || void 0 === lC ? void 0 : lC.touchesRange(DC, DC + PC.chunk[CC].length)) || aC.add(PC.chunk[CC])
```

#### 165. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3476-L3486` → after: `L1913-L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1913-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1913-L1934) · [Before (L3476-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3476-L3486)

```diff
- 
-         function GX(XX) {}
- 
-         function NX(XX) {
-           if ("function" !== typeof XX) return "";
-           if (UR(XX, "name")) return XX.name;
-           {
-             const RX = Function.prototype.toString.call(XX),
-               CX = /^function\s+([\w$]+)\s*\(/.exec(RX);
-             return CX ? CX[1] : ""
-           }
+       return aC
+     }
+     class WD {
+       constructor(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = CC, this.skip = DC, this.MKC = lC, this.rank = oC
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       get endSide() {
+         return this.value ? this.value.endSide : 0
+       }
+       goto(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(CC, DC, !1), this
+ ... (6 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3488-L3515` → after: `L1936-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1936-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1936-L1938) · [Before (L3488-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3488-L3515)

```diff
- 
-         function eX() {
-           let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             RX = arguments.length > 2 ? arguments[2] : void 0;
-           const CX = function(XX) {
-             const RX = QX.get(XX);
-             if (RX) return RX;
-             const CX = [];
-             for (const aX in XX) {
-               const RX = XX[aX];
-               "number" === typeof RX && CX.push([RX, aX])
-             }
-             const fX = PR(CX, ((XX, RX) => WC(XX[0], RX[0])));
-             return QX.set(XX, fX), fX
-           }(arguments.length > 1 ? arguments[1] : void 0);
-           if (0 === XX) return CX.length > 0 && 0 === CX[0][0] ? CX[0][1] : "0";
- ... (12 more removed lines; see GitHub link above)
+         if (this.chunkIndex < this.layer.chunk.length) {
+           let oC = this.layer.chunk[this.chunkIndex].findIndex(CC - this.layer.chunkPos[this.chunkIndex], DC, !0);
+           (!lC || this.rangeIndex < oC) && this.setRangeIndex(oC)
```

#### 167. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3517-L3530` → after: `L1940-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1940-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1940-L1954) · [Before (L3517-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3517-L3530)

```diff
-         XX.getAssertionLevel = function() {
-           return RX
-         }, XX.setAssertionLevel = function(CX) {
-           const fX = RX;
-           if (RX = CX, CX > fX)
-             for (const RX of xR(AX)) {
-               const fX = AX[RX];
-               void 0 !== fX && XX[RX] !== fX.assertion && CX >= fX.level && (XX[RX] = fX, AX[RX] = void 0)
-             }
-         }, XX.shouldAssert = oX, XX.fail = LX, XX.failBadSyntaxKind = function XX(RX, CX, fX) {
-           return LX(`${CX||"Unexpected node."}\r\nNode ${uX(RX.kind)} was unexpected.`, fX || XX)
-         }, XX.assert = cX, XX.assertEqual = function XX(RX, CX, fX, aX, nX) {
-           if (RX !== CX) {
-             LX(`Expected ${RX} === ${CX}. ${fX?aX?`${fX} ${aX}`:fX:""}`, nX || XX)
+         this.next()
+       }
+       forward(CC, DC) {
+         (this.to - CC || this.endSide - DC) < 0 && this.gotoInner(CC, DC, !0)
+       }
+       next() {
+         for (;;) {
+           if (this.chunkIndex == this.layer.chunk.length) {
+             this.from = this.to = 1e9, this.value = null;
+             break
+           } {
+             let CC = this.layer.chunkPos[this.chunkIndex],
+               DC = this.layer.chunk[this.chunkIndex],
+               lC = CC + DC.from[this.rangeIndex];
+             if (this.from = lC, this.to = CC + DC.to[this.rangeIndex], this.value = DC.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.MKC < 0 || this.value.point && this.to - this.from >= this.MKC) break
```

#### 168. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3562-L3634` → after: `L1957-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L1957-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L1957-L2002) · [Before (L3562-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3562-L3634)

```diff
- 
-         function jX(XX) {
-           return eX(XX, Za, !0)
-         }
- 
-         function SX(XX) {
-           return eX(XX, Ja, !0)
-         }
- 
-         function zX(XX) {
-           return eX(XX, Kn, !0)
-         }
- 
-         function WX(XX) {
-           return eX(XX, Yn, !0)
-         }
- ... (57 more removed lines; see GitHub link above)
+       }
+       setRangeIndex(CC) {
+         if (CC == this.layer.chunk[this.chunkIndex].value.length) {
+           if (this.chunkIndex++, this.skip)
+             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
+           this.rangeIndex = 0
+         } else this.rangeIndex = CC
+       }
+       nextChunk() {
+         this.chunkIndex++, this.rangeIndex = 0, this.next()
+       }
+       compare(CC) {
+         return this.from - CC.from || this.startSide - CC.startSide || this.rank - CC.rank || this.to - CC.to || this.endSide - CC.endSide
+       }
+     }
+     class mD {
+ ... (30 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3637-L3687` → after: `L2007-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2007-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2007-L2051) · [Before (L3637-L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3637-L3687)

```diff
-         function kX(XX) {
-           "__tsDebuggerDisplay" in XX || Object.defineProperties(XX, {
-             __tsDebuggerDisplay: {
-               value: XX => `NodeArray ${XX=String(XX).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
-             }
-           })
-         }
-         XX.attachFlowNodeDebugInfo = function(XX) {
-           return xX && ("function" === typeof Object.setPrototypeOf ? (UX || (UX = Object.create(Object.prototype), yX(UX)), Object.setPrototypeOf(XX, UX)) : yX(XX)), XX
-         }, XX.attachNodeArrayDebugInfo = function(XX) {
-           xX && ("function" === typeof Object.setPrototypeOf ? (FX || (FX = Object.create(Array.prototype), kX(FX)), Object.setPrototypeOf(XX, FX)) : kX(XX))
-         }, XX.enableDebugInfo = function() {
-           if (xX) return;
-           const XX = new WeakMap,
-             RX = new WeakMap;
-           Object.defineProperties(Yz.getSymbolConstructor().prototype, {
- ... (35 more removed lines; see GitHub link above)
+     function fD(CC, DC) {
+       for (let lC = CC[DC];;) {
+         let oC = 1 + (DC << 1);
+         if (oC >= CC.length) break;
+         let aC = CC[oC];
+         if (oC + 1 < CC.length && aC.compare(CC[oC + 1]) >= 0 && (aC = CC[oC + 1], oC++), lC.compare(aC) < 0) break;
+         CC[oC] = lC, CC[DC] = aC, DC = oC
+       }
+     }
+     class GD {
+       constructor(CC, DC, lC) {
+         this.MKC = lC, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = mD.from(CC, DC, lC)
+       }
+       goto(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(CC, DC), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = CC, this.endSide = DC, this.openStart = -1, this.next(), this
+ ... (29 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3689-L3699` → after: `L2053-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2053-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2053-L2057) · [Before (L3689-L3699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3689-L3699)

```diff
-           }), Object.defineProperties(Yz.getSignatureConstructor().prototype, {
-             __debugFlags: {
-               get() {
-                 return pX(this.flags)
-               }
-             },
-             __debugSignatureToString: {
-               value() {
-                 var XX;
-                 return null == (XX = this.Nc) ? void 0 : XX.signatureToString(this)
-               }
+             this.removeActive(oC), lC && YD(lC, oC)
+           } else {
+             if (!this.cursor.value) {
+               this.to = this.endSide = 1e9;
+               break
```

#### 171. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3701-L3746` → after: `L2059-L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2059-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2059-L2067) · [Before (L3701-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3701-L3746)

```diff
-           });
-           const CX = [Yz.getNodeConstructor(), Yz.getIdentifierConstructor(), Yz.getTokenConstructor(), Yz.getSourceFileConstructor()];
-           for (const fX of CX) UR(fX.prototype, "__debugKind") || Object.defineProperties(fX.prototype, {
-             __tsDebuggerDisplay: {
-               value() {
-                 return `${Zd(this)?"GeneratedIdentifier":ZM(this)?`Identifier '${wL(this)}'`:JM(this)?`PrivateIdentifier '${wL(this)}'`:iM(this)?`StringLiteral ${JSON.stringify(this.text.length<10?this.text:this.text.slice(10)+"...")}`:AM(this)?`NumericLiteral ${this.text}`:oM(th … [truncated]
-               }
-             },
-             __debugKind: {
-               get() {
-                 return uX(this.kind)
-               }
-             },
-             __debugNodeFlags: {
-               get() {
-                 return jX(this.flags)
- ... (30 more removed lines; see GitHub link above)
+             if (this.cursor.from > CC) {
+               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
+               break
+             } {
+               let CC = this.cursor.value;
+               if (CC.point) {
+                 if (!(DC && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
+                   this.point = CC, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = CC.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
+                   break
```

#### 172. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3748-L3774` → after: `L2069-L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2069-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2069-L2070) · [Before (L3748-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3748-L3774)

```diff
-                 return CX
-               }
-             }
-           });
-           xX = !0
-         }, XX.formatVariance = function(XX) {
-           const RX = 7 & XX;
-           let CX = 0 === RX ? "in out" : 3 === RX ? "[bivariant]" : 2 === RX ? "in" : 1 === RX ? "out" : 4 === RX ? "[independent]" : "";
-           return 8 & XX ? CX += " (unmeasurable)" : 16 & XX && (CX += " (unreliable)"), CX
-         };
-         class mX {
-           __debugToString() {
-             var XX;
-             switch (this.kind) {
-               case 3:
-                 return (null == (XX = this.debugInfo) ? void 0 : XX.call(this)) || "(function mapper)";
- ... (11 more removed lines; see GitHub link above)
+                 this.cursor.next()
+               } else this.addActive(lC), this.cursor.next()
```

#### 173. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L3778-L3996` → after: `L2074-L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2074-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2074-L2076) · [Before (L3778-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L3778-L3996)

```diff
- 
-         function vX(XX) {
-           let RX, CX = -1;
- 
-           function fX(XX) {
-             return XX.id || (XX.id = CX, CX--), XX.id
-           }
-           var aX;
-           let nX;
-           var AX;
-           (aX = RX || (RX = {})).lr = "\u2500", aX.ud = "\u2502", aX.dr = "\u256d", aX.dl = "\u256e", aX.ul = "\u256f", aX.ur = "\u2570", aX.udr = "\u251c", aX.udl = "\u2524", aX.dlr = "\u252c", aX.ulr = "\u2534", aX.udlr = "\u256b", (AX = nX || (nX = {}))[AX.None = 0] = "None",  … [truncated]
-           const oX = Object.create(null),
-             iX = [],
-             LX = [],
-             cX = NX(XX, new Set);
-           for (const zX of iX) zX.text = TX(zX.flowNode, zX.circular), bX(zX);
- ... (203 more removed lines; see GitHub link above)
+         if (lC) {
+           this.openStart = 0;
+           for (let DC = lC.length - 1; DC >= 0 && lC[DC] < CC; DC--) this.openStart++
```

#### 174. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L4296-L4300` → after: `L2079-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2079-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2079-L2083) · [Before (L4296-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L4296-L4300)

```diff
-       var Ef, tf, rf = Of ? () => Of.now() : Date.now,
-         Xa = {};
- 
-       function Ra(XX, RX, CX, fX) {
-         return XX ? Ca(RX, CX, fX) : na
+       activeForPoint(CC) {
+         if (!this.active.length) return this.active;
+         let DC = [];
+         for (let lC = this.active.length - 1; lC >= 0 && !(this.activeRank[lC] < this.pointRank); lC--)(this.activeTo[lC] > CC || this.activeTo[lC] == CC && this.active[lC].endSide >= this.point.endSide) && DC.push(this.active[lC]);
+         return DC.reverse()
```

#### 175. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L4302-L4303` → after: `L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2085) · [Before (L4302-L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L4302-L4303)

```diff
- 
-       function Ca(XX, RX, CX) {
+       openEnd(CC) {
```

#### 176. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L4305-L4380` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2087) · [Before (L4305-L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L4305-L4380)

```diff
-         return {
-           enter: function() {
-             1 === ++fX && da(RX)
-           },
-           exit: function() {
-             0 === --fX ? (da(CX), ha(XX, RX, CX)) : fX < 0 && Tf.fail("enter/exit count does not match.")
-           }
-         }
-       }
-       aX(Xa, {
-         clearMarks: () => Qa,
-         clearMeasures: () => ba,
-         createTimer: () => Ca,
-         createTimerIf: () => Ra,
-         disable: () => ja,
-         enable: () => ua,
- ... (60 more removed lines; see GitHub link above)
+         for (let lC = this.activeTo.length - 1; lC >= 0 && this.activeTo[lC] > CC; lC--) DC++;
```

#### 177. `bundles/bloxd.io/chunks/js/618.js` (Changed code · before: `L4384-L125586` → after: `L2092-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44aR2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5b47ecc51271ade041819945c9893fbbc508241adaddd1a29c5e91d30ee6c44a) · [After (L2092-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/618.js#L2092-L2146) · [Before (L4384-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/618.js#L4384-L125586)

```diff
-       function ua() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JA;
-         var RX;
-         return Aa || (Aa = !0, Ef || (Ef = gf()), (null == Ef ? void 0 : Ef.performance) && (oa = Ef.performance.timeOrigin, (Ef.shouldWriteNativeEvents || (null == (RX = null == XX ? void 0 : XX.cpuProfilingEnabled) ? void 0 : RX.call(XX)) || (null == XX ? void 0 : XX.debugMode) … [truncated]
-       }
- 
-       function ja() {
-         Aa && (ia.clear(), La.clear(), ca.clear(), tf = void 0, Aa = !1)
-       }(XX => {
-         let RX, fX, aX = 0,
-           nX = 0;
-         const AX = [];
-         let oX;
-         const iX = [];
-         let LX;
-         var cX;
- ... (121187 more removed lines; see GitHub link above)
+     function gD(CC, DC, lC, oC, aC, PC) {
+       CC.goto(DC), lC.goto(oC);
+       let AC = oC + aC,
+         KC = oC,
+         LC = oC - DC,
+         vC = !!PC.boundChange;
+       for (let bC = !1;;) {
+         let DC = CC.to + LC - lC.to,
+           oC = DC || CC.endSide - lC.endSide,
+           aC = oC < 0 ? CC.to + LC : lC.to,
+           cC = Math.min(aC, AC);
+         if (CC.point || lC.point ? (CC.point && lC.point && qD(CC.point, lC.point) && zD(CC.activeForPoint(CC.to), lC.activeForPoint(lC.to)) || PC.comparePoint(KC, cC, CC.point, lC.point), bC = !1) : (bC && PC.boundChange(KC), cC > KC && !zD(CC.active, lC.active) && PC.compareRan … [truncated]
+         KC = aC, oC <= 0 && CC.next(), oC >= 0 && lC.next()
+       }
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/619.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/619.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be)

#### 1. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L4)

```diff
-   53885: (XX, RX, CX) => {
+   54269: CC => {
+     function DC(CC) {
+       var DC = new Error("Cannot find module '" + CC + "'");
+       throw DC.code = "MODULE_NOT_FOUND", DC
+     }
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
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L6` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L24) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => LX
+       d: () => oC
```

#### 3. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L8-L11` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L26-L35) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L8-L11)

```diff
-     var fX = CX(3455),
-       aX = CX(38320),
-       nX = CX(53821),
-       AX = CX.n(nX);
+     const oC = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 4. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L13-L23` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L37-L41) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L13-L23)

```diff
-     function oX(XX) {
-       return AX().isImportDeclaration(XX) && AX().isStringLiteral(XX.moduleSpecifier) && function(XX) {
-         const RX = XX.importClause;
-         if (!RX) return !0;
-         if (RX.isTypeOnly) return !1;
-         const CX = RX.namedBindings;
-         return !(CX && !AX().isNamespaceImport(CX)) || !!RX.name || CX.elements.some((XX => !XX.isTypeOnly))
-       }(XX) || AX().isExportDeclaration(XX) && XX.moduleSpecifier && AX().isStringLiteral(XX.moduleSpecifier) && function(XX) {
-         return !XX.isTypeOnly && (!XX.exportClause || !AX().isNamedExports(XX.exportClause) || 0 === XX.exportClause.elements.length || XX.exportClause.elements.some((XX => !XX.isTypeOnly)))
-       }(XX) ? XX.moduleSpecifier.text : AX().isImportEqualsDeclaration(XX) && !XX.isTypeOnly && AX().isExternalModuleReference(XX.moduleReference) && XX.moduleReference.expression && AX().isStringLiteral(XX.moduleReference.expression) ? XX.moduleReference.expression.text : AX().i … [truncated]
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 5. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L25-L38` → after: `L43-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L43-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L43-L1854) · [Before (L25-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L25-L38)

```diff
-     function iX(XX, RX, CX) {
-       if (!RX.startsWith("./") && !RX.startsWith("../")) return;
-       const aX = ((XX.includes("/") ? XX.slice(0, XX.lastIndexOf("/") + 1) : "") + RX).split("/"),
-         nX = [];
-       for (const fX of aX)
-         if ("" !== fX && "." !== fX)
-           if (".." !== fX) nX.push(fX);
-           else {
-             if (0 === nX.length) return;
-             nX.pop()
-           } const AX = nX.join("/");
-       for (const oX of [AX, `${AX}.ts`, `${AX}.js`])
-         if (oX in CX && !(0, fX.l)(oX)) return oX
-     }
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
+ ... (1796 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L40-L64` → after: `L1856-L4283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L1856-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L1856-L4283) · [Before (L40-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L40-L64)

```diff
-     function LX(XX) {
-       const RX = new Set,
-         CX = (0, aX.c)(XX);
-       if (!CX) return [];
-       const fX = [CX],
-         nX = new Set;
-       for (; fX.length > 0;) {
-         const CX = fX.pop();
-         if (!CX || nX.has(CX)) continue;
-         nX.add(CX);
-         const LX = AX().createSourceFile(CX, XX[CX], AX().ScriptTarget.Latest, !1),
-           cX = LX => {
-             const dX = oX(LX),
-               hX = dX ? (0, aX.q)(dX) : null;
-             if (hX) RX.add(hX);
-             else if (dX) {
- ... (9 more removed lines; see GitHub link above)
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (2412 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L66` → after: `L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L4285) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L66)

```diff
-   53858: XX => {
+   54309: CC => {
```

#### 8. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L71` → after: `L4290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR4290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L4290) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L71)

```diff
-     RX.keys = () => [], RX.resolve = RX, RX.id = 53858, XX.exports = RX
+     DC.keys = () => [], DC.resolve = DC, DC.id = 54309, CC.exports = DC
```

#### 9. `bundles/bloxd.io/chunks/js/619.js` (Changed code · before: `L73-L79` → after: `L4292-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9beR4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-04ff1188cad10ddf822060c22c4f5221c01a76a4d8694f97bab1c8990199e9be) · [After (L4292-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/619.js#L4292-L4299) · [Before (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/619.js#L73-L79)

```diff
-   53847: () => {},
-   53830: () => {},
-   53864: () => {},
-   53843: () => {},
-   53837: () => {},
-   53827: () => {},
-   53851: () => {}
+   54267: () => {},
+   54300: () => {},
+   54282: () => {},
+   54318: () => {},
+   54292: () => {},
+   54284: () => {},
+   54279: () => {},
+   54305: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/620.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/620.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-239312ab42b8e877ff5758e6e10fe35c0182d607b90b7f287165d12684806147)

#### 1. `bundles/bloxd.io/chunks/js/620.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-239312ab42b8e877ff5758e6e10fe35c0182d607b90b7f287165d12684806147R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-239312ab42b8e877ff5758e6e10fe35c0182d607b90b7f287165d12684806147) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/620.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/620.js#L4-L6)

```diff
-   53872: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       default: () => SX
+   54258: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC
```

#### 2. `bundles/bloxd.io/chunks/js/620.js` (Changed code · before: `L8-L413` → after: `L8-L7363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-239312ab42b8e877ff5758e6e10fe35c0182d607b90b7f287165d12684806147R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-239312ab42b8e877ff5758e6e10fe35c0182d607b90b7f287165d12684806147) · [After (L8-L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/620.js#L8-L7363) · [Before (L8-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/620.js#L8-L413)

```diff
-     var fX = CX(58),
-       aX = CX(5495),
-       nX = CX(1860),
-       AX = CX(1189),
-       oX = CX.n(AX),
-       iX = CX(1590),
-       LX = CX(1275),
-       cX = CX(5477),
-       dX = CX(5486),
-       hX = CX(5488),
-       PX = CX(1373);
- 
-     function GX(XX) {
-       return XX.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
-     }
-     cX.b.registerLanguage("javascript", dX.b), cX.b.registerLanguage("typescript", hX.c);
- ... (390 more removed lines; see GitHub link above)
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/621.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/621.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778)

#### 1. `bundles/bloxd.io/chunks/js/621.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/621.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/621.js#L4)

```diff
-   53887: (XX, RX, CX) => {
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
```

#### 2. `bundles/bloxd.io/chunks/js/621.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/621.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/621.js#L6)

```diff
-       ensureLocalBloxdTypes: () => bX
+       e: () => hC,
+       f: () => KC
```

#### 3. `bundles/bloxd.io/chunks/js/621.js` (Changed code · before: `L8-L17` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/621.js#L18-L117) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/621.js#L8-L17)

```diff
-     var fX = CX(5507),
-       aX = CX(53797),
-       nX = CX(53791),
-       AX = CX(38309),
-       oX = CX(38320),
-       iX = CX(38330);
-     const LX = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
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
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/621.js` (Changed code · before: `L20-L21` → after: `L120-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778) · [After (L120-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/621.js#L120-L148) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/621.js#L20-L21)

```diff
-       return XX.replace(/^\//, "")
-     }
+       throw new Error("Method '" + CC + "' is not implemented.")
+     }
+ 
+     function vC(CC, DC) {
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
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/621.js` (Changed code · before: `L24-L107` → after: `L151-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-c24fe83b2abc32361add71ac0ba37abb8a7971d901603dbf22dcc77fd9852778) · [After (L151-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/621.js#L151-L229) · [Before (L24-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/621.js#L24-L107)

```diff
-       return cX((0, oX.r)(XX.name, "")).replace(/\/$/, "")
-     }
- 
-     function hX(XX) {
-       return XX.typesVfsPath.slice(XX.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function PX(XX) {
-       return JSON.stringify({
-         name: XX.specifier,
-         types: hX(XX)
-       }, null, "\t") + "\n"
-     }
-     async function GX(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const CX = [];
- ... (68 more removed lines; see GitHub link above)
+       return {
+         args: [],
+         createDirectory: function() {
+           return LC("createDirectory")
+         },
+         directoryExists: vC("directoryExists", (function(DC) {
+           return Array.from(CC.keys()).some((function(CC) {
+             return CC.startsWith(DC)
+           }))
+         })),
+         exit: function() {
+           return LC("exit")
+         },
+         fileExists: vC("fileExists", (function(DC) {
+           return CC.has(DC) || CC.has(cC(DC))
+         })),
+ ... (63 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/622.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/622.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55df2d9221fa4a42c66b747c506e8867463e9296c8ce2ebf719924f6051ed4b5)

#### 1. `bundles/bloxd.io/chunks/js/622.js` (Changed code · before: `L4-L20` → after: `L4-L125577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55df2d9221fa4a42c66b747c506e8867463e9296c8ce2ebf719924f6051ed4b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55df2d9221fa4a42c66b747c506e8867463e9296c8ce2ebf719924f6051ed4b5) · [After (L4-L125577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/622.js#L4-L125577) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/622.js#L4-L20)

```diff
-   54014: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       installImageBitmapTextureLoader: () => LX
-     });
-     var fX = CX(41854),
-       aX = CX(54019),
-       nX = CX(4433);
- 
-     function AX(XX, RX) {
-       if ("string" === typeof XX) {
-         const CX = (0, nX.h)(XX);
-         return CX ? new Blob([(0, nX.b)(CX.base64)], {
-           type: CX.mimeType || RX
-         }) : null
-       }
-       return XX instanceof Blob ? XX : new Blob([XX], {
- ... (1 more removed lines; see GitHub link above)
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
+ ... (125558 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/622.js` (Changed code · before: `L22-L72` → after: `L125579-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55df2d9221fa4a42c66b747c506e8867463e9296c8ce2ebf719924f6051ed4b5R125579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-55df2d9221fa4a42c66b747c506e8867463e9296c8ce2ebf719924f6051ed4b5) · [After (L125579-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/622.js#L125579-L125586) · [Before (L22-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/622.js#L22-L72)

```diff
-     }
-     const oX = function(XX, RX, CX, fX) {
-       let nX, oX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
-         iX = arguments.length > 5 ? arguments[5] : void 0,
-         LX = arguments.length > 6 ? arguments[6] : void 0;
-       try {
-         nX = AX(XX, oX)
-       } catch {
-         nX = null
-       }
-       return nX ? (createImageBitmap(nX, {
-         premultiplyAlpha: "none",
-         colorSpaceConversion: "none",
-         ...iX
-       }).then((XX => {
-         RX(XX)
- ... (35 more removed lines; see GitHub link above)
+     })({
+       get exports() {
+         return aC
+       },
+       set exports(DC) {
+         aC = DC, CC.exports && (CC.exports = DC)
+       }
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/623.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/623.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786)

#### 1. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L4)

```diff
-   54102: (XX, RX, CX) => {
+   54350: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L6)

```diff
-       b: () => nX
+       collectImportedWorldCodePluginNames: () => vC
```

#### 3. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L8-L9` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L8-L11) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L8-L9)

```diff
-     var fX = CX(54090),
-       aX = CX(54105);
+     var oC = lC(3559),
+       aC = lC(38913),
+       PC = lC(54276),
+       AC = lC.n(PC);
```

#### 4. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L12-L38` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L14-L22) · [Before (L12-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L12-L38)

```diff
-       (0, aX.b)(XX), (0, fX.n)(XX);
-       const RX = XX._surfaces;
-       for (const CX of RX) CX._renderingContexts.length = 0, CX._ro?.disconnect(), CX._context.unconfigure();
-       RX.length = 0;
-       try {
-         XX._disposeManagedResources?.(), XX._disposeStorageBuffers?.()
-       } finally {
-         XX._device.destroy()
-       }
-     }
-   },
-   54090: (XX, RX, CX) => {
-     CX.d(RX, {
-       b: () => hX,
-       f: () => bX,
-       h: () => PX,
- ... (11 more removed lines; see GitHub link above)
+       return AC().isImportDeclaration(CC) && AC().isStringLiteral(CC.moduleSpecifier) && function(CC) {
+         const DC = CC.importClause;
+         if (!DC) return !0;
+         if (DC.isTypeOnly) return !1;
+         const lC = DC.namedBindings;
+         return !(lC && !AC().isNamespaceImport(lC)) || !!DC.name || lC.elements.some((CC => !CC.isTypeOnly))
+       }(CC) || AC().isExportDeclaration(CC) && CC.moduleSpecifier && AC().isStringLiteral(CC.moduleSpecifier) && function(CC) {
+         return !CC.isTypeOnly && (!CC.exportClause || !AC().isNamedExports(CC.exportClause) || 0 === CC.exportClause.elements.length || CC.exportClause.elements.some((CC => !CC.isTypeOnly)))
+       }(CC) ? CC.moduleSpecifier.text : AC().isImportEqualsDeclaration(CC) && !CC.isTypeOnly && AC().isExternalModuleReference(CC.moduleReference) && CC.moduleReference.expression && AC().isStringLiteral(CC.moduleReference.expression) ? CC.moduleReference.expression.text : AC().i … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L43-L971` → after: `L26-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L26-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L26-L57) · [Before (L43-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L43-L971)

```diff
-       const iX = RX.getContext("webgpu");
-       iX || (0, fX.b)(54), AX(RX) && RX.setAttribute("data-engine", aX);
-       const LX = CX?.format ?? navigator.gpu.getPreferredCanvasFormat(),
-         cX = CX?.srgb ? (dX = LX).endsWith("-srgb") ? dX : `${dX}-srgb` : LX;
-       var dX;
-       const hX = CX?.alphaMode ?? "opaque";
-       iX.configure({
-         device: XX._device,
-         format: LX,
-         alphaMode: hX,
-         viewFormats: [cX]
-       });
-       const PX = 1 === CX?.msaaSamples ? 1 : 4,
-         GX = (0, nX.d)({
-           lbl: "swapchain",
-           format: cX,
- ... (913 more removed lines; see GitHub link above)
+       if (!DC.startsWith("./") && !DC.startsWith("../")) return;
+       const aC = ((CC.includes("/") ? CC.slice(0, CC.lastIndexOf("/") + 1) : "") + DC).split("/"),
+         PC = [];
+       for (const oC of aC)
+         if ("" !== oC && "." !== oC)
+           if (".." !== oC) PC.push(oC);
+           else {
+             if (0 === PC.length) return;
+             PC.pop()
+           } const AC = PC.join("/");
+       for (const KC of [AC, `${AC}.ts`, `${AC}.js`])
+         if (KC in lC && !(0, oC.k)(KC)) return KC
+     }
+ 
+     function vC(CC) {
+       const DC = new Set,
+ ... (16 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L974-L1190` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L61) · [Before (L974-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L974-L1190)

```diff
-           return XX
-         }();
-       if (aX._frameGraph = AX, !1 !== RX?.defaultRenderTask) {
-         const RX = XX.msaaSamples > 1,
-           nX = RX ? (0, fX.d)({
-             lbl: "scene-color",
-             format: XX.format,
-             dFormat: "depth24plus-stencil8",
-             samples: XX.msaaSamples,
-             size: XX
-           }) : XX.scRT,
-           oX = RX ? void 0 : (0, fX.d)({
-             lbl: "scene-depth",
-             dFormat: "depth24plus-stencil8",
-             samples: 1,
-             size: XX
- ... (201 more removed lines; see GitHub link above)
+         bC(vC)
```

#### 7. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L1194-L1211` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L66) · [Before (L1194-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L1194-L1211)

```diff
-   54058: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       generateMipmaps: () => PX,
-       recordMipmaps: () => GX
-     });
-     var fX = CX(54046),
-       aX = CX(54053),
-       nX = {
-         magFilter: "linear",
-         minFilter: "linear"
-       };
-     var AX = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
-       oX = null,
-       iX = null,
-       LX = null,
-       cX = null,
- ... (2 more removed lines; see GitHub link above)
+   54309: CC => {
```

#### 8. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L1213-L1236` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L68-L69) · [Before (L1213-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L1213-L1236)

```diff
-       const RX = XX._device;
-       RX !== dX && (oX?.clear(), oX = null, iX = null, LX = null, cX = null, dX = null, dX = RX), iX ??= RX.createShaderModule({
-         code: AX
-       }), LX ??= function(XX) {
-         return (0, aX.d)(XX, nX)
-       }(XX), cX ??= RX.createBindGroupLayout({
-         entries: [{
-           binding: 0,
-           visibility: fX.h.FRAGMENT,
-           texture: {
-             sampleType: "float"
-           }
-         }, {
-           binding: 1,
-           visibility: fX.h.FRAGMENT,
-           sampler: {}
- ... (8 more removed lines; see GitHub link above)
+       var DC = new Error("Cannot find module '" + CC + "'");
+       throw DC.code = "MODULE_NOT_FOUND", DC
```

#### 9. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L1238-L1315` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L71) · [Before (L1238-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L1238-L1315)

```diff
- 
-     function GX(XX, RX, CX, fX) {
-       if (RX.mipLevelCount <= 1) return;
-       const aX = XX._device,
-         nX = function(XX, RX) {
-           const CX = XX._device;
-           hX(XX), oX ??= new Map;
-           let fX = oX.get(RX);
-           return fX || (fX = CX.createRenderPipeline({
-             layout: CX.createPipelineLayout({
-               bindGroupLayouts: [cX]
-             }),
-             vertex: {
-               module: iX,
-               entryPoint: "vs"
-             },
- ... (62 more removed lines; see GitHub link above)
+     DC.keys = () => [], DC.resolve = DC, DC.id = 54309, CC.exports = DC
```

#### 10. `bundles/bloxd.io/chunks/js/623.js` (Changed code · before: `L1317-L1380` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-89929e31464dbc9a6f1984d8ec730311ead7243c370785d0b6d0556b405f1786) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/623.js#L73-L79) · [Before (L1317-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/623.js#L1317-L1380)

```diff
-   54036: (XX, RX, CX) => {
-     CX.d(RX, {
-       d: () => LX,
-       e: () => cX
-     });
-     var fX = CX(54039),
-       aX = CX(54046),
-       nX = CX(54051),
-       AX = CX(54053),
-       oX = CX(54058),
-       iX = CX(54063);
- 
-     function LX(XX, RX, CX, oX) {
-       let LX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-       (RX < 1 || CX < 1 || oX < 1) && (0, fX.b)(722, RX, CX, oX);
-       const cX = XX._device,
- ... (48 more removed lines; see GitHub link above)
+   54300: () => {},
+   54282: () => {},
+   54318: () => {},
+   54292: () => {},
+   54284: () => {},
+   54279: () => {},
+   54305: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/624.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/624.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8be4266243e6470b458f98330d1be6e7525c75c46ccd680c3f1f78f881524a76)

#### 1. `bundles/bloxd.io/chunks/js/624.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8be4266243e6470b458f98330d1be6e7525c75c46ccd680c3f1f78f881524a76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8be4266243e6470b458f98330d1be6e7525c75c46ccd680c3f1f78f881524a76) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/624.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/624.js#L4-L6)

```diff
-   54137: (XX, RX, CX) => {
-     CX.d(RX, {
-       parseShaderPack: () => fX
+   54331: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => nC
```

#### 2. `bundles/bloxd.io/chunks/js/624.js` (Changed code · before: `L10-L15` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8be4266243e6470b458f98330d1be6e7525c75c46ccd680c3f1f78f881524a76R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8be4266243e6470b458f98330d1be6e7525c75c46ccd680c3f1f78f881524a76) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/624.js#L21-L44) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/624.js#L10-L15)

```diff
-       var RX, CX;
-       const fX = XX.get("shaderPackUrl"),
-         aX = null !== (RX = XX.get("shaderPackMode")) && void 0 !== RX ? RX : "strict";
-       if (null === fX) {
-         if (XX.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
+       return CC.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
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
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/624.js` (Changed code · before: `L17-L26` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8be4266243e6470b458f98330d1be6e7525c75c46ccd680c3f1f78f881524a76R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-8be4266243e6470b458f98330d1be6e7525c75c46ccd680c3f1f78f881524a76) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/624.js#L46) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/624.js#L17-L26)

```diff
-       if ("lite" !== XX.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(XX) {
-           return "strict" === XX || "allow" === XX
-         }(aX)) throw new Error(`Unknown shaderPackMode "${aX}" - use strict or allow`);
-       const nX = (null !== (CX = XX.get("variants")) && void 0 !== CX ? CX : "").split(",").find((XX => XX.trim().startsWith("liteShaderPack")));
-       if (void 0 !== nX) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${nX.trim()}`);
-       return {
-         url: fX,
-         mode: aX
-       }
+       return lC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/625.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/625.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95)

#### 1. `bundles/bloxd.io/chunks/js/625.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/625.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/625.js#L4)

```diff
-   54158: (XX, RX, CX) => {
+   54354: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/625.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/625.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/625.js#L6)

```diff
-       d: () => LX
+       ensureLocalBloxdTypes: () => iC
```

#### 3. `bundles/bloxd.io/chunks/js/625.js` (Changed code · before: `L8-L15` → after: `L8-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95) · [After (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/625.js#L8-L66) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/625.js#L8-L15)

```diff
-     var fX = CX(38547),
-       aX = CX(38584),
-       nX = CX(41958),
-       AX = CX(38552),
-       oX = CX(38664);
-     class iX {
-       constructor(XX, RX, CX, fX) {
-         this.name = XX, this.worldAxisForNormal = RX, this.worldAxisForFileX = CX, this.worldAxisForFileY = fX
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
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/625.js` (Changed code · before: `L159` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/625.js#L71-L94) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/625.js#L159)

```diff
-       return XX.charCodeAt(0) + (XX.charCodeAt(1) << 8) + (XX.charCodeAt(2) << 16) + (XX.charCodeAt(3) << 24)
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

#### 5. `bundles/bloxd.io/chunks/js/625.js` (Changed code · before: `L161-L427` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-5c940cfc977c5f7d2c4f8e07f2960e8a2313f10cbd733fa1933ef069e8983e95) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/625.js#L96-L107) · [Before (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/625.js#L161-L427)

```diff
-     const cX = LX("DXT1"),
-       dX = LX("DXT3"),
-       hX = LX("DXT5"),
-       PX = LX("DX10");
-     class GX {
-       static GetDDSInfo(XX) {
-         const RX = new Int32Array(XX.buffer, XX.byteOffset, 31),
-           CX = new Int32Array(XX.buffer, XX.byteOffset, 35);
-         let fX = 1;
-         RX[2] & oX && (fX = Math.max(1, RX[7]));
-         const aX = RX[21],
-           nX = aX === PX ? CX[32] : 0;
-         let AX = 0;
-         switch (aX) {
-           case 113:
-             AX = 2;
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/626.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/626.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2)

#### 1. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L2)

```diff
- export const ids = [625, 626];
+ export const ids = [626];
```

#### 2. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L4)

```diff
-   54173: (XX, RX, CX) => {
+   54477: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L6)

```diff
-       _DDSTextureLoader: () => nX
+       installImageBitmapTextureLoader: () => vC
```

#### 4. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L8-L12` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L8-L17) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L8-L12)

```diff
-     var fX = CX(41958),
-       aX = CX(54155);
-     class nX {
-       constructor() {
-         this.supportCascades = !0
+     var oC = lC(42401),
+       aC = lC(54484),
+       PC = lC(4656);
+ 
+     function AC(CC, DC) {
+       if ("string" === typeof CC) {
+         const lC = (0, PC.d)(CC);
+         return lC ? new Blob([(0, PC.b)(lC.base64)], {
+           type: lC.mimeType || DC
+         }) : null
```

#### 5. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L14-L32` → after: `L19-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L19-L30) · [Before (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L14-L32)

```diff
-       loadCubeData(XX, RX, CX, nX) {
-         const AX = RX.gG();
-         let oX, iX = !1,
-           LX = 1e3;
-         if (Array.isArray(XX))
-           for (let fX = 0; fX < XX.length; fX++) {
-             const CX = XX[fX];
-             oX = aX.DDSTools.GetDDSInfo(CX), RX.width = oX.width, RX.height = oX.height, iX = (oX.isRGB || oX.isLuminance || oX.mipmapCount > 1) && RX.generateMipMaps, AX._unpackFlipY(oX.isCompressed), aX.DDSTools.UploadDDSLevels(AX, RX, CX, oX, iX, 6, -1, fX), oX.isFourCC || 1 ! … [truncated]
-           } else {
-             const nX = XX;
-             oX = aX.DDSTools.GetDDSInfo(nX), RX.width = oX.width, RX.height = oX.height, CX && (oX.sphericalPolynomial = new fX.c), iX = (oX.isRGB || oX.isLuminance || oX.mipmapCount > 1) && RX.generateMipMaps, AX._unpackFlipY(oX.isCompressed), aX.DDSTools.UploadDDSLevels(AX, RX, … [truncated]
-           }
-         AX._setCubeMapTextureParams(RX, iX, LX), RX.isReady = !0, RX.onLoadedObservable.notifyObservers(RX), RX.onLoadedObservable.clear(), nX && nX({
-           isDDS: !0,
-           width: RX.width,
-           info: oX,
- ... (3 more removed lines; see GitHub link above)
+       return CC instanceof Blob ? CC : new Blob([CC], {
+         type: DC
+       })
+     }
+     const KC = function(CC, DC, lC, oC) {
+       let PC, KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
+         LC = arguments.length > 5 ? arguments[5] : void 0,
+         vC = arguments.length > 6 ? arguments[6] : void 0;
+       try {
+         PC = AC(CC, KC)
+       } catch {
+         PC = null
```

#### 6. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L34-L40` → after: `L32-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L32-L63) · [Before (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L34-L40)

```diff
-       loadData(XX, RX, CX) {
-         const fX = aX.DDSTools.GetDDSInfo(XX),
-           nX = (fX.isRGB || fX.isLuminance || fX.mipmapCount > 1) && RX.generateMipMaps && Math.max(fX.width, fX.height) >> fX.mipmapCount - 1 === 1;
-         CX(fX.width, fX.height, nX, fX.isFourCC, (() => {
-           aX.DDSTools.UploadDDSLevels(RX.gG(), RX, XX, fX, nX, 1)
-         }))
-       }
+       return PC ? (createImageBitmap(PC, {
+         premultiplyAlpha: "none",
+         colorSpaceConversion: "none",
+         ...LC
+       }).then((CC => {
+         DC(CC)
+       }), (() => {
+         (0, aC.d)(CC, DC, lC, oC, KC, LC, vC)
+       })), null) : (0, aC.d)(CC, DC, lC, oC, KC, LC, vC)
+     };
+     let LC = "idle";
+ 
+     function vC() {
+       "idle" === LC && "function" === typeof createImageBitmap && (LC = "pending", async function() {
+         const CC = document.createElement("canvas");
+         CC.width = 1, CC.height = 2;
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L43` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L66) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L43)

```diff
-   54158: (XX, RX, CX) => {
+   54484: (CC, DC, lC) => {
```

#### 8. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L45` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L68-L69) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L45)

```diff
-       d: () => LX
+       c: () => oC.i,
+       d: () => oC.n
```

#### 9. `bundles/bloxd.io/chunks/js/626.js` (Changed code · before: `L47-L468` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-6fb81443977c42f64e0fbf9b3a7cf0fc9cc7cc376c6db630d8bb55bf95a1bfb2) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/626.js#L71-L72) · [Before (L47-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/626.js#L47-L468)

```diff
-     var fX = CX(38547),
-       aX = CX(38584),
-       nX = CX(41958),
-       AX = CX(38552),
-       oX = CX(38664);
-     class iX {
-       constructor(XX, RX, CX, fX) {
-         this.name = XX, this.worldAxisForNormal = RX, this.worldAxisForFileX = CX, this.worldAxisForFileY = fX
-       }
-     }
-     class LX {
-       static _NearestPow2Floor(XX) {
-         return XX <= 1 ? 1 : 1 << Math.floor(Math.log2(XX))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(XX) {
-         if (!XX.isCube) return null;
- ... (406 more removed lines; see GitHub link above)
+     var oC = lC(42585);
+     (0, oC.q)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/627.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/627.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb)

#### 1. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L4-L6)

```diff
-   54183: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       _ENVTextureLoader: () => ZX
+   54568: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC
```

#### 2. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L8-L18` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L8-L9) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L8-L18)

```diff
-     var fX = CX(41911),
-       aX = CX(38547),
-       nX = CX(38584),
-       AX = CX(41958),
-       oX = CX(41806),
-       iX = CX(41962),
-       LX = (CX(42062), CX(54192)),
-       cX = CX(40278),
-       dX = (CX(54202), CX(54226), CX(42042));
-     const hX = "image/png",
-       PX = [134, 22, 135, 150, 246, 214, 150, 54];
+     var oC = lC(54556),
+       aC = lC(54572);
```

#### 3. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L21-L28` → after: `L12-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L12-L20) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L21-L28)

```diff
-       const RX = new DataView(XX.buffer, XX.byteOffset, XX.byteLength);
-       let CX = 0;
-       for (let AX = 0; AX < PX.length; AX++)
-         if (RX.getUint8(CX++) !== PX[AX]) return cX.e.Error("Not a babylon environment map"), null;
-       let fX, aX = "";
-       for (; fX = RX.getUint8(CX++);) aX += String.fromCharCode(fX);
-       let nX = JSON.parse(aX);
-       return nX = NX(nX), nX.binaryDataPosition = CX, nX.specular && (nX.specular.lodGenerationScale = nX.specular.lodGenerationScale || .8), nX
+       (0, aC.c)(CC), (0, oC.t)(CC);
+       const DC = CC._surfaces;
+       for (const lC of DC) lC._renderingContexts.length = 0, lC._ro?.disconnect(), lC._context.unconfigure();
+       DC.length = 0;
+       try {
+         CC._disposeManagedResources?.(), CC._disposeStorageBuffers?.()
+       } finally {
+         CC._device.destroy()
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L32-L36` → after: `L38-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L38-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L38-L76) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L32-L36)

```diff
-       if (XX.version > 2) throw new Error(`Unsupported babylon environment map version "${XX.version}". Latest supported version is "2".`);
-       return 2 === XX.version ? XX : XX = {
-         ...XX,
-         version: 2,
-         imageType: hX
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
+       LC.configure({
+         device: CC._device,
+         format: vC,
+         alphaMode: hC,
+         viewFormats: [bC]
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L40-L50` → after: `L80-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L80-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L80-L104) · [Before (L40-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L40-L50)

```diff
-     function eX(XX, RX) {
-       const CX = (RX = NX(RX)).specular;
-       let fX = Math.log2(RX.width);
-       if (fX = Math.round(fX) + 1, CX.mipmaps.length !== 6 * fX) throw new Error(`Unsupported specular mipmaps number "${CX.mipmaps.length}"`);
-       const aX = new Array(fX);
-       for (let nX = 0; nX < fX; nX++) {
-         aX[nX] = new Array(6);
-         for (let fX = 0; fX < 6; fX++) {
-           const AX = CX.mipmaps[6 * nX + fX];
-           aX[nX][fX] = new Uint8Array(XX.buffer, XX.byteOffset + RX.binaryDataPosition + AX.position, AX.length)
-         }
+     function vC(CC) {
+       const DC = CC._context.getCurrentTexture(),
+         lC = CC.scRT;
+       lC._colorTexture = DC, lC._colorView = DC.createView({
+         format: CC.format
+       }), lC._width = DC.width, lC._height = DC.height
+     }
+ 
+     function bC(CC) {
+       const DC = CC.canvas;
+       if (!AC(DC)) return;
+       const lC = CC._w ?? DC.clientWidth,
+         oC = CC._h ?? DC.clientHeight;
+       if (!(lC > 0 && oC > 0)) return;
+       const aC = Math.min(globalThis.devicePixelRatio || 1, CC.maxDevicePixelRatio);
+       cC(CC, lC * aC | 0, oC * aC | 0)
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L56-L58` → after: `L110-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L110-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L110-L140) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L56-L58)

```diff
-       RX = NX(RX);
-       const CX = new Array(6),
-         fX = RX.irradiance?.irradianceTexture;
+       return -1 !== CC._renderingContexts.indexOf(DC)
+     }
+ 
+     function QC(CC, DC) {
+       return -1 === CC._renderingContexts.indexOf(DC) && (CC._renderingContexts.push(DC), !0)
+     }
+     var rC = null;
+     var yC = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function iC(CC, DC) {
+       const PC = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...rC ? rC() : {}
+       });
+       PC || (0, oC.c)(47);
+       const AC = rC?.deviceFeatures?.(PC, DC) ?? function(CC) {
+           return yC.filter((DC => CC.features.has(DC)))
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L60-L64` → after: `L142-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L142-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L142-L149) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L60-L64)

```diff
-         if (6 !== fX.faces.length) throw new Error(`Incorrect irradiance texture faces number "${fX.faces.length}"`);
-         for (let aX = 0; aX < 6; aX++) {
-           const nX = fX.faces[aX];
-           CX[aX] = new Uint8Array(XX.buffer, XX.byteOffset + RX.binaryDataPosition + nX.position, nX.length)
-         }
+         const [{
+           wrapRenderableForFO: CC,
+           lightFoVersion: DC,
+           applyLightFoOffset: oC
+         }, {
+           makePackMeshWorld: aC
+         }] = await Promise.all([lC.e(681).then((() => lC(65145))), lC.e(682).then((() => lC(65148)))]);
+         kC = CC, QC = aC, iC = DC, XC = oC
```

#### 8. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L66` → after: `L151-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L151-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L151-L174) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L66)

```diff
-       return CX
+       const RC = {
+           _device: KC
+         },
+         EC = [RC];
+       return Object.assign(RC, {
+         engine: RC,
+         surfaces: EC,
+         _surfaces: EC,
+         _device: KC,
+         _options: DC,
+         drawCallCount: 0,
+         gpuFrameTimeMs: 0,
+         useHighPrecisionMatrix: cC,
+         useFloatingOrigin: hC,
+         _animFrameId: 0,
+         _renderFn: null,
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L70-L82` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L178) · [Before (L70-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L70-L82)

```diff
-       const fX = (CX = NX(CX)).specular;
-       if (!fX) return Promise.resolve([]);
-       XX._lodGenerationScale = fX.lodGenerationScale;
-       const nX = [],
-         AX = eX(RX, CX);
-       nX.push(uX(XX, AX, CX.imageType));
-       const oX = CX.irradiance?.irradianceTexture;
-       if (oX) {
-         const fX = bX(RX, CX);
-         let AX = null;
-         CX.irradiance?.irradianceTexture?.dominantDirection && (AX = aX.r.FromArray(CX.irradiance.irradianceTexture.dominantDirection)), nX.push(jX(XX, fX, oX.size, CX.imageType, AX))
-       }
-       return Promise.all(nX)
+       cC(CC, DC, lC)
```

#### 10. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L84-L104` → after: `L180-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L180-L182) · [Before (L84-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L84-L104)

```diff
-     async function TX(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX) {
-       return await new Promise(((dX, hX) => {
-         if (CX) {
-           const CX = RX.createTexture(null, !0, !0, null, 1, null, (XX => {
-             hX(XX)
-           }), XX);
-           fX?.onEffectCreatedObservable.addOnce((oX => {
-             oX.executeWhenCompiled((() => {
-               fX.externalTextureSamplerBinding = !0, fX.onApply = fX => {
-                 fX._bindTexture("textureSampler", CX), fX.setFloat2("scale", 1, RX._features.needsInvertingBitmap && XX instanceof ImageBitmap ? -1 : 1)
-               }, RX.scenes.length && (RX.scenes[0].postProcessManager.directRender([fX], LX, !0, nX, AX), RX.restoreDefaultFramebuffer(), CX.dispose(), URL.revokeObjectURL(aX), dX())
-             }))
-           }))
-         } else {
-           if (RX._uploadImageToTexture(cX, XX, nX, AX), oX) {
-             const CX = iX[AX];
- ... (5 more removed lines; see GitHub link above)
+ 
+     function RC(CC) {
+       CC._animFrameId && cancelAnimationFrame(CC._animFrameId), CC._animFrameId = 0, CC._renderFn = null, CC._flushGpuRetirements?.(CC)
```

#### 11. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L106-L138` → after: `L184-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L184-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L184-L198) · [Before (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L106-L138)

```diff
-     async function uX(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : hX;
-       const fX = XX.gG();
-       XX.format = 5, XX.type = 0, XX.generateMipMaps = !0, XX._cachedAnisotropicFilteringLevel = null, fX.updateTextureSamplingMode(3, XX), await SX(XX, RX, !0, CX), XX.isReady = !0
-     }
-     async function jX(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hX,
-         aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       const nX = XX.gG(),
-         AX = new oX.b(nX, 5),
-         LX = new iX.c(nX, AX);
-       XX._irradianceTexture = LX, LX._dominantDirection = aX, AX.isCube = !0, AX.format = 5, AX.type = 0, AX.generateMipMaps = !0, AX._cachedAnisotropicFilteringLevel = null, AX.generateMipMaps = !0, AX.width = CX, AX.height = CX, nX.updateTextureSamplingMode(3, AX), await SX(AX, … [truncated]
-     }
-     async function SX(XX, RX, aX) {
-       let AX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hX;
-       if (!(0, fX.i)(XX.width)) throw new Error("Texture size must be a power of two");
- ... (17 more removed lines; see GitHub link above)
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
+         oC = 0;
+       for (let PC = lC.length; PC--;) oC += lC[PC]._renderingContexts.length;
+       if (!oC) return CC.drawCallCount = 0, CC._flushGpuRetirements?.(CC);
+       const aC = CC._device.createCommandEncoder({
+         label: "frame"
```

#### 12. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L140-L188` → after: `L200-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L200-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L200-L209) · [Before (L140-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L140-L188)

```diff
-       else if (XX._isRGBD = !0, XX.invertY = !0, NX) {
-         const RX = 3;
-         QX = {};
-         const CX = XX._lodGenerationScale,
-           fX = XX._lodGenerationOffset;
-         for (let aX = 0; aX < RX; aX++) {
-           const nX = (cX - 1) * CX + fX,
-             AX = fX + (nX - fX) * (1 - aX / (RX - 1)),
-             LX = Math.round(Math.min(Math.max(AX, 0), nX)),
-             dX = new oX.b(PX, 2);
-           dX.isCube = !0, dX.invertY = !0, dX.generateMipMaps = !1, PX.updateTextureSamplingMode(2, dX);
-           const hX = new iX.c(null);
-           switch (hX._isCube = !0, hX._texture = dX, QX[LX] = hX, aX) {
-             case 0:
-               XX._lodTextureLow = hX;
-               break;
- ... (33 more removed lines; see GitHub link above)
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
```

#### 13. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L192-L204` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L212-L215) · [Before (L192-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L192-L204)

```diff
-       if (await Promise.all(SX), RX.length < cX) {
-         let CX;
-         const fX = Math.pow(2, cX - 1 - RX.length),
-           aX = fX * fX * 4;
-         switch (XX.type) {
-           case 0:
-             CX = new Uint8Array(aX);
-             break;
-           case 2:
-             CX = new Uint16Array(aX);
-             break;
-           case 1:
-             CX = new Float32Array(aX)
+         const DC = CC._currentEncoder;
+         for (let CC = 0; CC < lC.length; CC++) {
+           const oC = lC[CC];
+           oC._captureService?.(oC, DC)
```

#### 14. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L206-L207` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L217-L219) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L206-L207)

```diff
-         for (let nX = RX.length; nX < cX; nX++)
-           for (let RX = 0; RX < 6; RX++) PX._uploadArrayBufferViewToTexture(bX?.texture || XX, CX, RX, nX)
+         CC._gpuTimerEnd?.(DC), CC._cbs[0] = DC.finish(), CC._device.queue.submit(CC._cbs), CC._flushGpuRetirements?.(CC), CC.drawCallCount = oC, CC._gpuTimerResolve?.()
+       } finally {
+         CC._currentEncoder = void 0
```

#### 15. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L209-L211` → after: `L221-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L221-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L221-L243) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L209-L211)

```diff
-       if (bX) {
-         const RX = XX._irradianceTexture;
-         XX._irradianceTexture = null, PX._releaseTexture(XX), bX._swapAndDie(XX), XX._irradianceTexture = RX
+     }
+   },
+   54512: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => aC,
+       i: () => PC,
+       j: () => oC
+     });
+     var oC = globalThis.GPUTextureUsage,
+       aC = globalThis.GPUBufferUsage,
+       PC = globalThis.GPUShaderStage;
+     globalThis.GPUColorWrite
+   },
+   54572: (CC, DC, lC) => {
+     function oC(CC) {
+       aC(CC.splice(0))
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L217` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L248-L252) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L217)

```diff
-       const CX = (RX = NX(RX)).irradiance;
+       CC._flushGpuRetirements ??= AC, (CC._retirements ??= []).push(DC)
+     }
+ 
+     function AC(CC) {
+       const DC = CC._retirements;
```

#### 17. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L219-L220` → after: `L254-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L254-L260) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L219-L220)

```diff
-       const fX = new AX.c;
-       aX.r.FromArrayToRef(CX.x, 0, fX.x), aX.r.FromArrayToRef(CX.y, 0, fX.y), aX.r.FromArrayToRef(CX.z, 0, fX.z), aX.r.FromArrayToRef(CX.xx, 0, fX.xx), aX.r.FromArrayToRef(CX.yy, 0, fX.yy), aX.r.FromArrayToRef(CX.zz, 0, fX.zz), aX.r.FromArrayToRef(CX.yz, 0, fX.yz), aX.r.FromArray … [truncated]
+       CC._retirements = null;
+       const lC = CC._retiring ??= new Set;
+       lC.add(DC), queueMicrotask((() => {
+         CC._device.queue.onSubmittedWorkDone().then((() => {
+           lC.delete(DC), oC(DC)
+         })).catch((() => {}))
+       }))
```

#### 18. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L222-L241` → after: `L262-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L262-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L262-L295) · [Before (L222-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L222-L241)

```diff
-     var WX = CX(54229);
-     class ZX {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(XX, RX, CX, fX, aX) {
-         if (Array.isArray(XX)) return;
-         const nX = GX(XX);
-         if (nX) {
-           RX.width = nX.width, RX.height = nX.width;
-           try {
-             (0, WX.b)(), zX(RX, nX), QX(RX, XX, nX).then((() => {
-               RX.isReady = !0, RX.onLoadedObservable.notifyObservers(RX), RX.onLoadedObservable.clear(), fX && fX()
-             }), (XX => {
-               aX?.("Can not upload environment levels", XX)
-             }))
- ... (4 more removed lines; see GitHub link above)
+ 
+     function KC(CC) {
+       const DC = CC._retirements,
+         lC = CC._retiring;
+       CC._retirements = null, CC._retiring = null, DC && oC(DC), lC?.forEach(oC)
+     }
+     lC.d(DC, {
+       c: () => KC,
+       f: () => PC
+     })
+   },
+   54560: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => PC,
+       d: () => AC,
+       e: () => KC
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L243-L244` → after: `L297-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L297-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L297-L338) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L243-L244)

```diff
-       loadData() {
-         throw ".env not supported in 2d."
+     }
+ 
+     function AC(CC, DC) {
+       if (CC._eager) return void CC._syncEager?.(DC);
+       KC(CC);
+       const lC = CC._descriptor,
+         {
+           width: PC,
+           height: AC
+         } = (CC._resolveSize ?? aC)(lC);
+       CC._width = PC, CC._height = AC;
+       const LC = DC._device;
+       lC.format && (CC._colorTexture = LC.createTexture({
+         label: lC.lbl,
+         size: {
+           width: PC,
+ ... (26 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L248` → after: `L342-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L342-L352) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L248)

```diff
-   54229: (XX, RX, CX) => {
+   54585: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC,
+       c: () => aC,
+       d: () => PC
+     });
+     var oC = Float32Array,
+       aC = Float64Array,
+       PC = Uint32Array
+   },
+   54588: (CC, DC, lC) => {
```

#### 21. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L252-L274` → after: `L356-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L356-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L356-L367) · [Before (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L252-L274)

```diff
-     var fX = CX(54158),
-       aX = CX(41962);
-     let nX = !1;
- 
-     function AX() {
-       nX || (nX = !0, aX.c.prototype._sphericalPolynomialTargetSize = 0, aX.c.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(aX.c.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = fX.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = XX, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
- ... (7 more removed lines; see GitHub link above)
+     var oC = 16
+   },
+   54510: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = null;
+ 
+     function aC(CC) {
+       for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), aC = 1; aC < DC; aC++) lC[aC - 1] = arguments[aC];
+       const PC = new Error(oC?.(CC, lC) ?? `#${CC}`);
+       throw PC.lite = lC, PC
```

#### 22. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L277` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L370) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L277)

```diff
-   54158: (XX, RX, CX) => {
+   54538: (CC, DC, lC) => {
```

#### 23. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L281-L288` → after: `L374-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L374-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L374-L427) · [Before (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L281-L288)

```diff
-     var fX = CX(38547),
-       aX = CX(38584),
-       nX = CX(41958),
-       AX = CX(38552),
-       oX = CX(38664);
-     class iX {
-       constructor(XX, RX, CX, fX) {
-         this.name = XX, this.worldAxisForNormal = RX, this.worldAxisForFileX = CX, this.worldAxisForFileY = fX
+     var oC = lC(54528);
+ 
+     function aC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const lC = DC.compare,
+         aC = DC.lodMinClamp ?? 0,
+         PC = DC.lodMaxClamp ?? 32,
+         AC = void 0 !== lC || 0 !== aC || 32 !== PC ? `${lC??""}:${aC}:${PC}` : "";
+       return (0, oC.e)(CC, DC, AC)
+     }
+   },
+   54519: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
+     });
+     var oC = null;
+ ... (38 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L291-L293` → after: `L432-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L432-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L432-L446) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L291-L293)

```diff
-     class LX {
-       static _NearestPow2Floor(XX) {
-         return XX <= 1 ? 1 : 1 << Math.floor(Math.log2(XX))
+   },
+   54581: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => qC,
+       d: () => JC
+     });
+     var oC = lC(54560),
+       aC = lC(54556);
+ 
+     function PC(CC, DC) {
+       DC._passes.length = 0, CC._currentProcessedTask = DC;
+       try {
+         DC.record()
+       } finally {
+         CC._currentProcessedTask = null
```

#### 25. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L295-L334` → after: `L448-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L448-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L448-L519) · [Before (L295-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L295-L334)

```diff
-       static ConvertCubeMapTextureToSphericalPolynomial(XX) {
-         if (!XX.isCube) return null;
-         XX.Bx()?.gG().flushFramebuffer();
-         const RX = XX.getSize().width,
-           CX = XX._sphericalPolynomialTargetSize,
-           fX = CX > 0 ? this._NearestPow2Floor(CX) : 0,
-           aX = !XX.noMipmap && !0 === XX._texture?.generateMipMaps,
-           nX = fX > 0 && fX < RX && aX,
-           AX = nX ? Math.max(0, Math.round(Math.log2(RX / fX))) : 0,
-           oX = nX ? Math.max(1, Math.floor(RX / Math.pow(2, AX))) : RX,
-           iX = XX.readPixels(0, AX, void 0, !1),
-           LX = XX.readPixels(1, AX, void 0, !1);
-         let cX, dX;
-         XX.isRenderTarget ? (cX = XX.readPixels(3, AX, void 0, !1), dX = XX.readPixels(2, AX, void 0, !1)) : (cX = XX.readPixels(2, AX, void 0, !1), dX = XX.readPixels(3, AX, void 0, !1));
-         const hX = XX.readPixels(4, AX, void 0, !1),
-           PX = XX.readPixels(5, AX, void 0, !1),
- ... (24 more removed lines; see GitHub link above)
+     }
+     var AC = lC(54585);
+ 
+     function KC(CC) {
+       const DC = CC.worldMatrixVersion;
+       if (CC._viewVer === DC) return CC._viewCache;
+       const lC = CC._viewCache,
+         oC = CC.worldMatrix,
+         aC = CC._useFloatingOrigin,
+         PC = aC ? 0 : oC[12],
+         AC = aC ? 0 : oC[13],
+         KC = aC ? 0 : oC[14];
+       return lC[0] = oC[0], lC[1] = oC[4], lC[2] = oC[8], lC[3] = 0, lC[4] = oC[1], lC[5] = oC[5], lC[6] = oC[9], lC[7] = 0, lC[8] = oC[2], lC[9] = oC[6], lC[10] = oC[10], lC[11] = 0, lC[12] = -(oC[0] * PC + oC[1] * AC + oC[2] * KC), lC[13] = -(oC[4] * PC + oC[5] * AC + oC[6] * K … [truncated]
+     }
+     var LC = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L336-L337` → after: `L521-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L521-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L521-L538) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L336-L337)

```diff
-       static _AreaElement(XX, RX) {
-         return Math.atan2(XX * RX, Math.sqrt(XX * XX + RX * RX + 1))
+       return aC
+     }
+     var iC = lC(54588),
+       XC = new AC.d(1),
+       RC = new AC.b(XC.buffer);
+ 
+     function EC(CC) {
+       let DC = 0;
+       for (const lC of CC) DC += lC._lightVersion ?? 0;
+       return DC
+     }
+ 
+     function xC(CC, DC) {
+       CC.fill(0);
+       let lC = 0;
+       for (const oC of DC) {
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L339-L357` → after: `L540-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L540-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L540-L719) · [Before (L339-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L339-L357)

```diff
-       static _DownsampleFace(XX, RX, CX, fX) {
-         const aX = XX instanceof Float32Array ? XX : Float32Array.from(XX),
-           nX = CX * CX * fX,
-           AX = new Float32Array(nX),
-           oX = RX / CX,
-           iX = 1 / (oX * oX);
-         for (let cX = 0; cX < CX; cX++) {
-           const XX = Math.floor(cX * oX),
-             nX = Math.floor((cX + 1) * oX);
-           for (let LX = 0; LX < CX; LX++) {
-             const dX = Math.floor(LX * oX),
-               hX = Math.floor((LX + 1) * oX),
-               PX = (cX * CX + LX) * fX;
-             for (let CX = 0; CX < fX; CX++) {
-               let oX = 0;
-               for (let AX = XX; AX < nX; AX++)
- ... (3 more removed lines; see GitHub link above)
+       XC[0] = lC, CC[0] = RC[0]
+     }
+ 
+     function nC(CC, DC) {
+       let lC = DC._lightGpuState;
+       const oC = 16 + 16 * iC.b * 4;
+       if (lC && lC._byteSize === oC) return lC;
+       const aC = !lC;
+       lC?._buffer.destroy();
+       const PC = new AC.b(oC / 4);
+       return xC(PC, DC.lights), CC._applyLightFoOffset?.(PC, DC), lC = {
+         _buffer: yC(CC, PC),
+         _scratch: PC,
+         AY: EC(DC.lights) + (CC._lightFoVersion?.(DC) ?? 0),
+         _listVersion: DC._lightListVersion ?? 0,
+         _lightCount: DC.lights.length,
+ ... (164 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L360-L363` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L758-L760) · [Before (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L360-L363)

```diff
-         if (XX instanceof Float32Array) return AX;
-         const LX = new(0, XX.constructor)(nX);
-         for (let cX = 0; cX < nX; cX++) LX[cX] = AX[cX] + .5 | 0;
-         return LX
+         bC.sort(sC), cC.sort(sC), lC && TC(CC, CC.engine, !1)
+       } catch (kC) {
+         throw vC._batchState?._release(void 0, PC ?? [LC]), kC
```

#### 29. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L365-L372` → after: `L762-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L762-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L762-L771) · [Before (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L365-L372)

```diff
-       static ConvertCubeMapToSphericalPolynomial(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const CX = RX > 0 ? this._NearestPow2Floor(RX) : 0;
-         if (CX > 0 && XX.size > CX) {
-           const RX = 5 === XX.format ? 4 : 3,
-             fX = ["right", "left", "up", "down", "front", "back"],
-             aX = {};
-           for (const nX of fX) aX[nX] = this._DownsampleFace(XX[nX], XX.size, CX, RX);
+       return lC && (! function(CC, DC) {
+         const lC = CC._config,
+           oC = CC._colorAttachment;
+         oC.view = DC._colorView, CC._renderPassDescriptor.colorAttachments = DC._colorView ? [oC] : [];
+         const aC = lC.depth ?? DC,
+           PC = aC._depthView;
+         let AC;
+         if (PC) {
+           const CC = aC._descriptor,
+             DC = (lC.depth ? aC._eager : !1 === lC.depthClear) ? "load" : "clear";
```

#### 30. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L374-L377` → after: `L773-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L773-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L773-L777) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L374-L377)

```diff
-             ...XX,
-             ...aX,
-             size: CX
-           }
+             view: PC,
+             depthClearValue: CC.depthClearValue ?? 0,
+             depthLoadOp: DC,
+             depthStoreOp: "store"
+           }, CC.dFormat?.includes("stencil") && (AC.stencilClearValue = 0, AC.stencilLoadOp = DC, AC.stencilStoreOp = "store")
```

#### 31. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L379-L411` → after: `L779-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L779-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L779-L821) · [Before (L379-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L379-L411)

```diff
-         const fX = new nX.b;
-         let iX = 0;
-         const LX = 2 / XX.size,
-           cX = LX,
-           dX = .5 * LX,
-           hX = dX - 1;
-         for (let nX = 0; nX < 6; nX++) {
-           const RX = this._FileFaces[nX],
-             CX = XX[RX.name];
-           let PX = hX;
-           const GX = 5 === XX.format ? 4 : 3;
-           for (let nX = 0; nX < XX.size; nX++) {
-             let NX = hX;
-             for (let cX = 0; cX < XX.size; cX++) {
-               const hX = RX.worldAxisForFileX.scale(NX).add(RX.worldAxisForFileY.scale(PX)).add(RX.worldAxisForNormal);
-               hX.normalize();
- ... (17 more removed lines; see GitHub link above)
+         CC._renderPassDescriptor.depthStencilAttachment = AC
+       }(CC, KC), CC._updateContext.targetWidth = KC._width, CC._updateContext.targetHeight = KC._height), aC && (Object.assign(CC, vC), LC?._release(CC.engine, [vC._batchState])), vC
+     }
+ 
+     function UC(CC, DC) {
+       const lC = CC.engine,
+         oC = CC._config,
+         PC = oC.rt,
+         AC = CC.mr,
+         KC = CC._opaqueBindings,
+         LC = CC._ob,
+         vC = CC._sceneBG;
+       if (function(CC, DC, lC, oC) {
+           const aC = DC?.viewport;
+           if (!aC) return;
+           const PC = Math.floor(aC.x * lC),
+ ... (27 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L414-L415` → after: `L881-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L881-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L881-L998) · [Before (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L414-L415)

```diff
-         const PX = 6 * (4 * Math.PI) / 6 / iX;
-         return fX.scaleInPlace(PX), fX.convertIncidentRadianceToIrradiance(), fX.convertIrradianceToLambertianRadiance(), nX.c.FromHarmonics(fX)
+         oC = AC.push(QC)
+       }
+       if (oC && (AC.sort(((CC, DC) => CC.order - DC.order)), CC._renderableVersion++, CC._materialEpoch++), DC.length = 0, !PC) return aC;
+       const KC = PC;
+       return lC.e(686).then((() => lC(65176))).then((DC => {
+         let {
+           C: lC
+         } = DC;
+         return lC(CC, KC, aC)
+       }), (DC => {
+         const lC = CC._runtimeBuilds;
+         lC ? lC._x(DC) : console.error(DC)
+       }))
+     }
+     var eC = null;
+ 
+ ... (102 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L418` → after: `L1002-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L1002-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L1002-L1016) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L418)

```diff
-     LX._FileFaces = [new iX("right", new fX.r(1, 0, 0), new fX.r(0, 0, -1), new fX.r(0, -1, 0)), new iX("left", new fX.r(-1, 0, 0), new fX.r(0, 0, 1), new fX.r(0, -1, 0)), new iX("up", new fX.r(0, 1, 0), new fX.r(1, 0, 0), new fX.r(0, 0, 1)), new iX("down", new fX.r(0, -1, 0), ne … [truncated]
+     async function tC(CC) {
+       const DC = CC;
+       for (DC._built || (DC._materialSwapQueue.length = 0); DC._deferredBuilders.length;) {
+         const CC = DC._deferredBuilders.splice(0);
+         await Promise.all(CC.map((CC => CC())))
+       }
+       await IC(DC), eC?.get(DC)?.() || (DC._runtimeBuilds?._e(), DC._renderableVersion++, DC._built = !0), await (DC._rebuildHook?.(DC))
+     }
+     var FC = null;
+     async function JC(CC) {
+       const DC = CC,
+         oC = DC.surface;
+       (0, aC.g)(oC, DC) || (await tC(CC), DC._renderables.sort(OC), await Promise.all(DC._frameGraph._tasks.map((CC => CC._preload?.()))), FC && await FC(DC), DC._frameGraph.build(), oC._renderingContexts[0] && (await lC.e(684).then((() => lC(65160)))).configureSwapchainOverlaySc … [truncated]
+     }
+     var OC = (CC, DC) => CC.order - DC.order
```

#### 34. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L420` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L1018) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L420)

```diff
-   54202: (XX, RX, CX) => {
+   54552: (CC, DC, lC) => {
```

#### 35. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L422` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L1020-L1021) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L422)

```diff
-       c: () => nX
+       b: () => vC,
+       e: () => bC
```

#### 36. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L424-L455` → after: `L1023-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L1023-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L1023-L1059) · [Before (L424-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L424-L455)

```diff
-     var fX = CX(54192),
-       aX = CX(54209);
-     class nX {
-       static ExpandRGBDTexture(XX) {
-         const RX = XX._texture;
-         if (!RX || !XX.isRGBD) return;
-         const aX = RX.gG(),
-           nX = aX.getCaps(),
-           AX = RX.isReady;
-         let oX = !1;
-         nX.textureHalfFloatRender && nX.textureHalfFloatLinearFiltering ? (oX = !0, RX.type = 2) : nX.textureFloatRender && nX.textureFloatLinearFiltering && (oX = !0, RX.type = 1), oX && (RX.isReady = !1, RX._isRGBD = !1, RX.invertY = !1);
-         const iX = async () => {
-           const nX = aX.isWebGPU,
-             AX = nX ? 1 : 0;
-           RX.isReady = !1, nX ? await CX.e(661).then((() => CX(64902))) : await CX.e(643).then((() => CX(64907)));
-           const oX = new fX.b("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aX, !1, void 0, RX.type, void 0, null, !1, void 0, AX);
- ... (16 more removed lines; see GitHub link above)
+     var oC = lC(54510),
+       aC = lC(54512),
+       PC = lC(54519),
+       AC = lC(54528),
+       KC = lC(54530),
+       LC = lC(54532);
+ 
+     function vC(CC, DC, lC) {
+       let KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       (DC < 1 || lC < 1) && (0, oC.c)(676, DC, lC);
+       const vC = CC._device,
+         bC = KC.mipMaps ?? !1,
+         cC = KC.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+         hC = bC ? (0, LC.e)(DC, lC) : 1,
+         kC = vC.createTexture({
+           size: {
+ ... (21 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L457` → after: `L1061-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L1061-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L1061-L1190) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L457)

```diff
-         oX && (AX ? iX() : XX.onLoadObservable.addOnce(iX))
+       return (0, PC.c)(yC), CC._dlr && CC._dlr.t(yC, {
+         kind: "dynamic",
+         width: DC,
+         height: lC,
+         format: cC,
+         levels: hC,
+         samplerDesc: QC,
+         source: null,
+         flipY: !0,
+         premultipliedAlpha: !1
+       }), yC
+     }
+ 
+     function bC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const aC = oC.invertY ?? !0,
+ ... (114 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/627.js` (Changed code · before: `L459-L461` → after: `L1192-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbbR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-47f136f624d8d10bd1bdc89d24cc87a5ee972f3ee1ee37cb447a0dc213b04fbb) · [After (L1192-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/627.js#L1192-L1305) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/627.js#L459-L461)

```diff
-       static async EncodeTextureToRGBD(XX, RX) {
-         let fX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return RX.gG().isWebGPU ? await CX.e(662).then((() => CX(64921))) : await CX.e(644).then((() => CX(64918))), await (0, aX.e)("rgbdEncode", XX, RX, fX, 1, 5)
+     }
+   },
+   54530: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       generateMipmaps: () => kC,
+       recordMipmaps: () => QC
+     });
+     var oC = lC(54512),
+       aC = lC(54528),
+       PC = {
+         magFilter: "linear",
+         minFilter: "linear"
+       };
+     var AC = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
+       KC = null,
+       LC = null,
+ ... (98 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/628.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/628.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb)

#### 1. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/628.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/628.js#L4)

```diff
-   54165: (XX, RX, CX) => {
+   54594: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/628.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/628.js#L6)

```diff
-       _IESTextureLoader: () => oX
+       openRankBenefitPopup: () => yC
```

#### 3. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L8` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/628.js#L8-L19) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/628.js#L8)

```diff
-     var fX = CX(38584);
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

#### 4. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L11` → after: `L22-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L22-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/628.js#L22-L69) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/628.js#L11)

```diff
-       return XX.split(" ").filter((XX => "" !== XX)).map((XX => parseFloat(XX)))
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
+       }), [yC, AC]), (0, kC.jsxs)(KC.h, {
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/628.js` (Changed code · before: `L14-L100` → after: `L72-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bbR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-da4e90abf66672603ff05e5ebefffb874ee7349963201dd112b57f3c413ac0bb) · [After (L72-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/628.js#L72-L83) · [Before (L14-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/628.js#L14-L100)

```diff
-     function nX(XX, RX, CX) {
-       for (; CX.length !== RX;) {
-         const RX = aX(XX.lines[XX.index++]);
-         CX.push(...RX)
-       }
-     }
- 
-     function AX(XX, RX, CX) {
-       let aX = 0,
-         nX = 0,
-         AX = 0,
-         oX = 0,
-         iX = 0,
-         LX = 0;
-       for (let fX = 0; fX < XX.numberOfHorizontalAngles - 1; fX++)
-         if (CX < XX.horizontalAngles[fX + 1] || fX === XX.numberOfHorizontalAngles - 2) {
- ... (71 more removed lines; see GitHub link above)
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
+       }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/629.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/629.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec)

#### 1. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/629.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/629.js#L4-L6)

```diff
-   54180: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       _BasisTextureLoader: () => QX
+   54612: (CC, DC, lC) => {
+     lC.d(DC, {
+       parseShaderPack: () => oC
```

#### 2. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L13-L48` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/629.js#L9-L15) · [Before (L13-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/629.js#L13-L48)

```diff
-     function iX() {
-       const XX = 0,
-         RX = 1,
-         CX = 2,
-         fX = 3,
-         aX = 6,
-         nX = 8,
-         AX = 9,
-         oX = 10,
-         iX = 14;
-       let LX = null;
- 
-       function cX(XX, RX, CX, fX, aX) {
-         const nX = XX.getImageTranscodedSizeInBytes(RX, CX, fX);
-         let AX = new Uint8Array(nX);
-         if (!XX.transcodeImage(AX, RX, CX, fX, 1, 0)) return null;
- ... (20 more removed lines; see GitHub link above)
+     function oC(CC) {
+       var DC, lC;
+       const oC = CC.get("shaderPackUrl"),
+         aC = null !== (DC = CC.get("shaderPackMode")) && void 0 !== DC ? DC : "strict";
+       if (null === oC) {
+         if (CC.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 3. `bundles/bloxd.io/chunks/js/629.js` (Changed code · before: `L50-L283` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ecR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-19c457b42a49532b691075ab6dbdc61b4315dec74f75a74c7898a1fec87326ec) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/629.js#L17-L25) · [Before (L50-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/629.js#L50-L283)

```diff
-       onmessage = dX => {
-         if ("init" === dX.data.action) {
-           if (dX.data.url) try {
-             importScripts(dX.data.url)
-           } catch (hX) {
-             postMessage({
-               action: "error",
-               error: hX
-             })
-           }
-           LX || (LX = BASIS({
-             wasmBinary: dX.data.wasmBinary
-           })), null !== LX && LX.then((XX => {
-             BASIS = XX, XX.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (218 more removed lines; see GitHub link above)
+       if ("lite" !== CC.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(CC) {
+           return "strict" === CC || "allow" === CC
+         }(aC)) throw new Error(`Unknown shaderPackMode "${aC}" - use strict or allow`);
+       const PC = (null !== (lC = CC.get("variants")) && void 0 !== lC ? lC : "").split(",").find((CC => CC.trim().startsWith("liteShaderPack")));
+       if (void 0 !== PC) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${PC.trim()}`);
+       return {
+         url: oC,
+         mode: aC
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/630.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/630.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9)

#### 1. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L4)

```diff
-   54215: (XX, RX, CX) => {
+   54648: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L6)

```diff
-       c: () => bX
+       d: () => vC
```

#### 3. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L8-L19` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L8-L12) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L8-L19)

```diff
-     var fX = CX(38580),
-       aX = CX(38547),
-       nX = CX(42447),
-       AX = CX(42120),
-       oX = CX(41911),
-       iX = CX(40278),
-       LX = CX(42100),
-       cX = CX(42131),
-       dX = CX(38561),
-       hX = CX(41873),
-       PX = CX(42074),
-       GX = CX(42165);
+     var oC = lC(39144),
+       aC = lC(39177),
+       PC = lC(42517),
+       AC = lC(39147),
+       KC = lC(39268);
```

#### 4. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L21-L22` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L14-L15) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L21-L22)

```diff
-       get renderList() {
-         return this._renderList
+       constructor(CC, DC, lC, oC) {
+         this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
```

#### 5. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L24-L49` → after: `L17-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L17-L45) · [Before (L24-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L24-L49)

```diff
-       set renderList(XX) {
-         this._renderList !== XX && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), XX && (this._unObserveRenderList = (0, dX.k)(XX, this._renderListHasChanged)), this._renderList = XX)
-       }
-       get disableImageProcessing() {
-         return this._disableImageProcessing
-       }
-       set disableImageProcessing(XX) {
-         XX !== this._disableImageProcessing && (this._disableImageProcessing = XX, this._scene.markAllMaterialsAsDirty(64))
-       }
-       get disableDepthPrePass() {
-         return this._disableDepthPrePass
-       }
-       set disableDepthPrePass(XX) {
-         this._disableDepthPrePass = XX, this._renderingManager.disableDepthPrePass = XX
-       }
-       get name() {
- ... (10 more removed lines; see GitHub link above)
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
+           AC = PC ? Math.max(0, Math.round(Math.log2(DC / oC))) : 0,
+           KC = PC ? Math.max(1, Math.floor(DC / Math.pow(2, AC))) : DC,
+           LC = CC.readPixels(0, AC, void 0, !1),
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L51-L77` → after: `L47-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L47-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L47-L60) · [Before (L51-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L51-L77)

```diff
-         }
-       }
-       get renderPassIds() {
-         return this._renderPassIds
-       }
-       get currentRefreshId() {
-         return this._currentRefreshId
-       }
-       getActiveMeshes() {
-         return this._activeMeshes
-       }
-       setMaterialForRendering(XX, RX) {
-         let CX;
-         CX = Array.isArray(XX) ? XX : [XX];
-         for (let fX = 0; fX < CX.length; ++fX)
-           for (let XX = 0; XX < this.options.numPasses; ++XX) {
- ... (11 more removed lines; see GitHub link above)
+             const hC = {
+               size: cC,
+               right: PC,
+               left: aC,
+               up: AC,
+               down: LC,
+               front: vC,
+               back: bC,
+               format: 5,
+               type: aC instanceof Float32Array ? 1 : 0,
+               gammaSpace: QC
+             };
+             CC(this.ConvertCubeMapToSphericalPolynomial(hC))
+           }))
```

#### 7. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L80-L105` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L63-L64) · [Before (L80-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L80-L105)

```diff
-       _unfreezeActiveMeshes() {
-         this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null;
-         for (let XX = 0; XX < this._activeMeshes.length; XX++) this._activeMeshes.data[XX]._unFreeze();
-         this._isFrozen = !1
-       }
-       constructor(XX, RX, CX) {
-         this._unObserveRenderList = null, this._renderListHasChanged = (XX, RX) => {
-           const CX = this._renderList ? this._renderList.length : 0;
-           if (0 === RX && CX > 0 || 0 === CX)
-             for (const fX of this._scene.meshes) fX._markSubMeshesAsLightDirty()
-         }, this.particleSystemList = null, this.spriteManagerList = null, this.getCustomRenderList = null, this.renderMeshes = !0, this.renderDepthOnlyMeshes = !0, this.renderOpaqueMeshes = !0, this.renderAlphaTestMeshes = !0, this.renderTransparentMeshes = !0, this.renderParticl … [truncated]
-           numPasses: 1,
-           doNotChangeAspectRatio: !0,
-           enableClusteredLights: !1,
-           ...CX
-         }, this._createRenderPassId(), this.renderPassId = this._renderPassIds[0], this._renderingManager = new cX.c(RX), this._renderingManager._useSceneAutoClearSetup = !0, this.options.enableClusteredLights && this.onInitRenderingObservable.add((() => {
- ... (10 more removed lines; see GitHub link above)
+       static _AreaElement(CC, DC) {
+         return Math.atan2(CC * DC, Math.sqrt(CC * CC + DC * DC + 1))
```

#### 8. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L107-L148` → after: `L66-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L66-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L66-L83) · [Before (L107-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L107-L148)

```diff
-       _createSceneUBO(XX, RX) {
-         const CX = this._scene.gG(),
-           fX = new LX.e(CX, void 0, RX, XX, void 0, !1);
-         return fX.addUniform("viewProjection", 16), RX && fX.addUniform("viewProjectionR", 16), fX.addUniform("view", 16), fX.addUniform("projection", 16), fX.addUniform("vEyePosition", 4), fX.addUniform("inverseProjection", 16), fX
-       }
-       _getSceneUBO() {
-         this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
-         const XX = this._engine._currentRenderTarget,
-           RX = !(!XX || !XX.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
-         if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
-           const XX = this._sceneUBOs.length;
-           this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${XX} for ${this.name}`, RX)), this._sceneUBOIsMultiview.push(RX)
-         } else this._sceneUBOIsMultiview[this._currentSceneUBOIndex] !== RX && (this._sceneUBOs[this._currentSceneUBOIndex].dispose(), this._sceneUBOs[this._currentSceneUBOIndex] = this._createSceneUBO(`Scene ubo #${this._currentSceneUBOIndex} for ${this.name}`, RX), this._sceneU … [truncated]
-         const CX = this._sceneUBOs[this._currentSceneUBOIndex++];
-         return CX.unbindEffect(), CX
-       }
- ... (26 more removed lines; see GitHub link above)
+       static _DownsampleFace(CC, DC, lC, oC) {
+         const aC = CC instanceof Float32Array ? CC : Float32Array.from(CC),
+           PC = lC * lC * oC,
+           AC = new Float32Array(PC),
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
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L183-L229` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L87-L90) · [Before (L183-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L183-L229)

```diff
-         RX || this.onAfterRenderObservable.notifyObservers(XX), this._engine.currentRenderPassId = CX
-       }
-       _checkReadiness() {
-         const XX = this._scene,
-           RX = this._engine.currentRenderPassId;
-         let CX = !0;
-         XX.getViewMatrix() || XX.updateTransformMatrix();
-         const fX = this.options.numPasses;
-         for (let aX = 0; aX < fX && CX; aX++) {
-           const RX = this.renderList ? this.renderList : XX.frameGraph ? XX.meshes : XX.getActiveMeshes().data,
-             nX = this.renderList || XX.frameGraph ? RX.length : XX.getActiveMeshes().length;
-           this._engine.currentRenderPassId = this._renderPassIds[aX], this.onBeforeRenderObservable.notifyObservers(aX);
-           let AX = null,
-             oX = nX;
-           this.getCustomRenderList && (AX = this.getCustomRenderList(aX, RX, nX), AX && (oX = AX.length)), AX || (AX = RX), this.options.doNotChangeAspectRatio || XX.updateTransformMatrix(!0);
-           for (let XX = 0; XX < oX && CX; ++XX) {
- ... (31 more removed lines; see GitHub link above)
+         if (CC instanceof Float32Array) return AC;
+         const vC = new(0, CC.constructor)(PC);
+         for (let bC = 0; bC < PC; bC++) vC[bC] = AC[bC] + .5 | 0;
+         return vC
```

#### 10. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L231-L252` → after: `L92-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L92-L103) · [Before (L231-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L231-L252)

```diff
-       _prepareRenderingManager() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const CX = this._scene;
-         let fX, aX, nX = null;
-         const AX = this.renderList ? this.renderList : CX.frameGraph ? CX.meshes : CX.getActiveMeshes().data,
-           oX = this.renderList || CX.frameGraph ? AX.length : CX.getActiveMeshes().length;
-         if (this.getCustomRenderList && (nX = this.getCustomRenderList(XX, AX, oX)), nX) fX = nX.length, aX = this.forceLayerMaskCheck;
-         else {
-           if (this._defaultRenderListPrepared && !RX && !this._engine.isWebGPU) return AX;
-           this._defaultRenderListPrepared = !0, nX = AX, fX = oX, aX = !this.renderList || this.forceLayerMaskCheck
-         }
-         const iX = CX.activeCamera,
-           LX = this.cameraForLOD ?? iX,
-           cX = CX.getBoundingBoxRenderer?.();
-         if (CX._activeMeshesFrozen && this._isFrozen) {
- ... (6 more removed lines; see GitHub link above)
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
+             size: lC
```

#### 11. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L256-L283` → after: `L106-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L106-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L106-L132) · [Before (L256-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L256-L283)

```diff
-         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), cX && cX.reset(), this.renderMeshes) {
-           const XX = CX.getRenderId(),
-             RX = CX.getFrameId();
-           for (let AX = 0; AX < fX; AX++) {
-             const fX = nX[AX];
-             if (fX && !fX.isBlocked) {
-               if (this.customIsReadyFunction) {
-                 if (!this.customIsReadyFunction(fX, this.refreshRate, !1)) {
-                   this.resetRefreshCounter();
-                   continue
-                 }
-               } else if (!fX.isReady(0 === this.refreshRate)) {
-                 this.resetRefreshCounter();
-                 continue
-               }
-               let nX, AX;
- ... (12 more removed lines; see GitHub link above)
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
+ ... (11 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L285-L286` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L134-L136) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L285-L286)

```diff
-                 fX._postActivate()
-               }
+               } else iC = (0, aC.Clamp)(iC, 0, EC), XC = (0, aC.Clamp)(XC, 0, EC), RC = (0, aC.Clamp)(RC, 0, EC);
+               const xC = new KC.e(iC, XC, RC);
+               oC.addLight(hC, xC, yC), LC += yC, rC += vC
```

#### 13. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L290-L741` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L141-L142) · [Before (L290-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L290-L741)

```diff
-         if (this.enableBoundingBoxRendering && cX && RX)
-           for (let dX = 0; dX < cX.renderList.length; dX++) {
-             const XX = cX.renderList.data[dX];
-             this._activeBoundingBoxes.push(XX)
-           }
-         if (this._scene.particlesEnabled && this.renderParticles) {
-           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
-           const XX = this.particleSystemList || CX.mJ;
-           for (let RX = 0; RX < XX.length; RX++) {
-             const CX = XX[RX],
-               fX = CX.emitter;
-             CX.isStarted() && fX && (!fX.position || fX.isEnabled()) && this._renderingManager.dispatchParticles(CX)
-           }
-           this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
-         }
-         return nX
- ... (436 more removed lines; see GitHub link above)
+         const kC = 6 * (4 * Math.PI) / 6 / LC;
+         return oC.scaleInPlace(kC), oC.convertIncidentRadianceToIrradiance(), oC.convertIrradianceToLambertianRadiance(), PC.i.FromHarmonics(oC)
```

#### 14. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L744-L745` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L145) · [Before (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L744-L745)

```diff
-     bX.REFRESHRATE_RENDER_ONCE = NX.REFRESHRATE_RENDER_ONCE, bX.REFRESHRATE_RENDER_ONEVERYFRAME = NX.REFRESHRATE_RENDER_ONEVERYFRAME, bX.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = NX.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
-     Object.getOwnPropertyDescriptor(bX.prototype, "noPrePassRenderer") || Object.defineProperty(bX.prototype, "noPrePassRenderer", (0, eX.d)("RenderTargetTexture", "noPrePassRenderer"))
+     vC._FileFaces = [new LC("right", new oC.k(1, 0, 0), new oC.k(0, 0, -1), new oC.k(0, -1, 0)), new LC("left", new oC.k(-1, 0, 0), new oC.k(0, 0, 1), new oC.k(0, -1, 0)), new LC("up", new oC.k(0, 1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, 1)), new LC("down", new oC.k(0, -1, 0), ne … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L747` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L147) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L747)

```diff
-   54194: (XX, RX, CX) => {
+   54642: (CC, DC, lC) => {
```

#### 16. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L749-L750` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L149) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L749-L750)

```diff
-       b: () => LX,
-       e: () => cX
+       DDSTools: () => QC
```

#### 17. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L752-L810` → after: `L151-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L151-L159) · [Before (L752-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L752-L810)

```diff
-     var fX = CX(42111),
-       aX = CX(39618),
-       nX = CX(38580),
-       AX = CX(41821),
-       oX = CX(42292);
-     const iX = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class LX {
-       constructor(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iX;
-         this._fullscreenViewport = new aX.d(0, 0, 1, 1);
-         const CX = RX.positions ?? iX.positions,
-           nX = RX.indices ?? iX.indices;
-         this.engine = XX, this._vertexBuffers = {
- ... (43 more removed lines; see GitHub link above)
+     var oC = lC(39177),
+       aC = lC(40814),
+       PC = lC(54648),
+       AC = lC(42619);
+     const KC = 131072,
+       LC = 131072;
+ 
+     function vC(CC) {
+       return CC.charCodeAt(0) + (CC.charCodeAt(1) << 8) + (CC.charCodeAt(2) << 16) + (CC.charCodeAt(3) << 24)
```

#### 18. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L813-L898` → after: `L166-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L166-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L166-L189) · [Before (L813-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L813-L898)

```diff
-       static RegisterShaderCodeProcessing(XX, RX) {
-         RX ? cX._CustomShaderCodeProcessing[XX ?? ""] = RX : delete cX._CustomShaderCodeProcessing[XX ?? ""]
-       }
-       static _GetShaderCodeProcessing(XX) {
-         return cX._CustomShaderCodeProcessing[XX] ?? cX._CustomShaderCodeProcessing[""]
-       }
-       get name() {
-         return this.options.name
-       }
-       set name(XX) {
-         this.options.name = XX
-       }
-       isReady() {
-         return this._drawWrapper.effect?.isReady() ?? !1
-       }
-       get drawWrapper() {
- ... (70 more removed lines; see GitHub link above)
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
+             break;
+           case 116:
+             AC = 1;
+             break;
+           case kC:
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L986-L1008` → after: `L192-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L192-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L192-L201) · [Before (L986-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L986-L1008)

```diff
-           canvas: XX,
-           dumpEngine: {
-             engine: fX,
-             renderer: nX,
-             wrapper: LX
-           }
-         }
-       }()), await dX
-     }
-     let PX = (() => {
-       var XX;
-       let RX, CX = [];
-       return XX = class {
-         static async EncodeImageAsync(XX, RX, CX, fX, aX, AX) {
-           const oX = await hX(),
-             iX = oX.dumpEngine;
- ... (7 more removed lines; see GitHub link above)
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

#### 20. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1053-L1333` → after: `L204-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L204-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L204-L211) · [Before (L1053-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1053-L1333)

```diff
-       const hX = await PX.EncodeImageAsync(CX, XX, RX, fX, oX, dX);
-       void 0 !== aX && nX.h.DownloadBlob(hX, aX), hX.type !== fX && iX.e.Warn(`DumpData: The requested mimeType '${fX}' is not supported. The result has mimeType '${hX.type}' instead.`);
-       const GX = await hX.arrayBuffer();
-       return cX ? GX : `data:${fX};base64,${(0,LX.l)(GX)}`
-     }
- 
-     function bX(XX, RX, CX, fX) {
-       let aX = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== aX || fX || (aX = ""), eX(XX, RX, CX, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", aX, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         fX && fX(XX)
-       }))
-     }
- 
-     function QX() {
-       dX && (dX?.then((XX => {
-         XX.canvas instanceof HTMLCanvasElement && XX.canvas.remove(), XX.dumpEngine && (XX.dumpEngine.engine.dispose(), XX.dumpEngine.renderer.dispose(), XX.dumpEngine.wrapper.dispose())
- ... (265 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
+         const KC = new Float32Array(oC),
+           LC = new Uint16Array(aC, lC);
+         let vC = 0;
+         for (let bC = 0; bC < DC; bC++)
+           for (let DC = 0; DC < CC; DC++) {
+             const lC = 4 * (DC + bC * CC);
+             KC[vC] = (0, AC.d)(LC[lC]), KC[vC + 1] = (0, AC.d)(LC[lC + 1]), KC[vC + 2] = (0, AC.d)(LC[lC + 2]), QC.StoreLODInAlphaChannel ? KC[vC + 3] = PC : KC[vC + 3] = (0, AC.d)(LC[lC + 3]), vC += 4
```

#### 21. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1335` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L213) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1335)

```diff
-         }(XX, eX, bX, oX, iX, cX)
+         return KC
```

#### 22. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1337-L1344` → after: `L215-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L215-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L215-L225) · [Before (L1337-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1337-L1344)

```diff
-       let QX = await XX.readPixels(oX, iX);
-       if (!QX) throw new Error(`Failed to read pixels from texture ${XX.name}.`);
-       if (QX instanceof Float32Array) {
-         const XX = new Uint8Array(QX.length);
-         let RX = QX.length;
-         for (; RX--;) {
-           const CX = QX[RX];
-           XX[RX] = Math.round(255 * (0, dX.Clamp)(CX))
+       static _GetHalfFloatRGBAArrayBuffer(CC, DC, lC, oC, aC, PC) {
+         if (QC.StoreLODInAlphaChannel) {
+           const KC = new Uint16Array(oC),
+             LC = new Uint16Array(aC, lC);
+           let vC = 0;
+           for (let lC = 0; lC < DC; lC++)
+             for (let DC = 0; DC < CC; DC++) {
+               const oC = 4 * (DC + lC * CC);
+               KC[vC] = LC[oC], KC[vC + 1] = LC[oC + 1], KC[vC + 2] = LC[oC + 2], KC[vC + 3] = (0, AC.g)(PC), vC += 4
+             }
+           return KC
```

#### 23. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1346-L1358` → after: `L227-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L227-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L227-L237) · [Before (L1346-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1346-L1358)

```diff
-         QX = XX
-       }
-       const TX = eX * bX,
-         uX = 4 * TX;
-       if (QX.length !== uX) {
-         const XX = 0 === TX ? 0 : QX.length / TX;
-         if (1 === XX || 2 === XX || 3 === XX) {
-           const RX = new Uint8Array(uX);
-           for (let CX = 0, fX = 0, aX = 0; CX < TX; CX++, aX += 4) {
-             const CX = QX[fX++];
-             if (1 === XX) {
-               RX[aX] = CX, RX[aX + 1] = CX, RX[aX + 2] = CX, RX[aX + 3] = 255;
-               continue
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
```

#### 24. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1366-L1723` → after: `L251-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L251-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L251-L258) · [Before (L1366-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1366-L1723)

```diff
-       return QX
-     }
-     const NX = {
-       CreateResizedCopy: function(XX, RX, CX) {
-         let nX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const AX = XX.Bx(),
-           oX = AX.gG(),
-           iX = new aX.c("resized" + XX.name, {
-             width: RX,
-             height: CX
-           }, AX, !XX.noMipmap, !0, XX._texture.type, !1, XX.samplingMode, !1);
-         iX.wrapU = XX.wrapU, iX.wrapV = XX.wrapV, iX.uOffset = XX.uOffset, iX.vOffset = XX.vOffset, iX.uScale = XX.uScale, iX.vScale = XX.vScale, iX.uAng = XX.uAng, iX.vAng = XX.vAng, iX.wAng = XX.wAng, iX.coordinatesIndex = XX.coordinatesIndex, iX.level = XX.level, iX.anisotropi … [truncated]
-         const LX = new cX("pass", 1, null, nX ? fX.e.BILINEAR_SAMPLINGMODE : fX.e.NEAREST_SAMPLINGMODE, oX, !1, 0);
-         return LX.externalTextureSamplerBinding = !0, LX.onEffectCreatedObservable.addOnce((RX => {
-           RX.executeWhenCompiled((() => {
-             LX.onApply = function(RX) {
- ... (342 more removed lines; see GitHub link above)
+       static _GetFloatAsUIntRGBAArrayBuffer(CC, DC, lC, aC, PC, AC) {
+         const KC = new Uint8Array(aC),
+           LC = new Float32Array(PC, lC);
+         let vC = 0;
+         for (let bC = 0; bC < DC; bC++)
+           for (let DC = 0; DC < CC; DC++) {
+             const lC = 4 * (DC + bC * CC);
+             KC[vC] = 255 * (0, oC.Clamp)(LC[lC]), KC[vC + 1] = 255 * (0, oC.Clamp)(LC[lC + 1]), KC[vC + 2] = 255 * (0, oC.Clamp)(LC[lC + 2]), QC.StoreLODInAlphaChannel ? KC[vC + 3] = AC : KC[vC + 3] = 255 * (0, oC.Clamp)(LC[lC + 3]), vC += 4
```

#### 25. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1725-L1726` → after: `L260-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L260-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L260-L269) · [Before (L1725-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1725-L1726)

```diff
-           static _Parse(RX, CX, fX, aX) {
-             return LX.d.Parse((() => new XX(RX.name, RX.fragmentUrl, RX.parameters, RX.samplers, RX.options, CX, RX.renderTargetSamplingMode, RX._engine, RX.reusable, RX.defines, RX.textureType, RX.vertexUrl, RX.indexParameters, !1, RX.textureFormat)), RX, fX, aX)
+         return KC
+       }
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(CC, DC, lC, aC, PC, KC) {
+         const LC = new Uint8Array(aC),
+           vC = new Uint16Array(PC, lC);
+         let bC = 0;
+         for (let cC = 0; cC < DC; cC++)
+           for (let DC = 0; DC < CC; DC++) {
+             const lC = 4 * (DC + cC * CC);
+             LC[bC] = 255 * (0, oC.Clamp)((0, AC.d)(vC[lC])), LC[bC + 1] = 255 * (0, oC.Clamp)((0, AC.d)(vC[lC + 1])), LC[bC + 2] = 255 * (0, oC.Clamp)((0, AC.d)(vC[lC + 2])), QC.StoreLODInAlphaChannel ? LC[bC + 3] = KC : LC[bC + 3] = 255 * (0, oC.Clamp)((0, AC.d)(vC[lC + 3])), bC … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1728-L1964` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L271) · [Before (L1728-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1728-L1964)

```diff
-         }, (() => {
-           const CX = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-           RX = [(0, iX.H)()], oX = [(0, iX.H)()], dX = [(0, iX.H)()], GX = [(0, iX.H)()], NX = [(0, iX.H)()], bX = [(0, iX.k)()], QX = [(0, iX.H)()], TX = [(0, iX.H)()], uX = [(0, iX.H)()], jX = [(0, iX.H)()], SX = [(0, iX.H)()], zX = [(0, iX.H)()], WX = [(0, iX.H)()], ZX = [(0,  … [truncated]
-             kind: "getter",
-             name: "name",
-             static: !1,
-             private: !1,
-             access: {
-               has: XX => "name" in XX,
-               get: XX => XX.name
-             },
-             metadata: CX
-           }, null, BX), (0, fX.j)(XX, null, uX, {
-             kind: "getter",
-             name: "alphaMode",
-             static: !1,
- ... (221 more removed lines; see GitHub link above)
+         return LC
```

#### 27. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1966-L1976` → after: `L273-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L273-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L273-L282) · [Before (L1966-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1966-L1976)

```diff
-       constructor(XX) {
-         let RX = arguments.length > 2 ? arguments[2] : void 0;
-         const CX = {
-           name: XX,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aX.b.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: nX.FragmentUrl,
-           ...RX
-         };
-         CX.engine || (CX.engine = aX.b.LastCreatedEngine), super(CX)
+       static _GetRGBAArrayBuffer(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
+         const vC = new Uint8Array(oC),
+           bC = new Uint8Array(aC, lC);
+         let cC = 0;
+         for (let hC = 0; hC < DC; hC++)
+           for (let DC = 0; DC < CC; DC++) {
+             const lC = 4 * (DC + hC * CC);
+             vC[cC] = bC[lC + PC], vC[cC + 1] = bC[lC + AC], vC[cC + 2] = bC[lC + KC], vC[cC + 3] = bC[lC + LC], cC += 4
+           }
+         return vC
```

#### 28. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1978-L1982` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L284-L285) · [Before (L1978-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1978-L1982)

```diff
-     }
-     nX.FragmentUrl = "pass";
-     class AX extends fX.e {
-       _gatherImports(XX, RX) {
-         XX ? (this._webGPUReady = !0, RX.push(Promise.all([CX.e(691).then((() => CX(64976)))]))) : RX.push(Promise.all([CX.e(692).then((() => CX(64981)))])), super._gatherImports(XX, RX)
+       static _ExtractLongWordOrder(CC) {
+         return 0 === CC || 255 === CC || -16777216 === CC ? 0 : 1 + QC._ExtractLongWordOrder(CC >> 8)
```

#### 29. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1984-L1993` → after: `L287-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L287-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L287-L296) · [Before (L1984-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1984-L1993)

```diff
-       constructor(XX) {
-         super({
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: XX,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || aX.b.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           fragmentShader: AX.FragmentUrl,
-           defines: "#define POSITIVEX"
-         }), this._face = 0
+       static _GetRGBArrayBuffer(CC, DC, lC, oC, aC, PC, AC, KC) {
+         const LC = new Uint8Array(oC),
+           vC = new Uint8Array(aC, lC);
+         let bC = 0;
+         for (let cC = 0; cC < DC; cC++)
+           for (let DC = 0; DC < CC; DC++) {
+             const lC = 3 * (DC + cC * CC);
+             LC[bC] = vC[lC + PC], LC[bC + 1] = vC[lC + AC], LC[bC + 2] = vC[lC + KC], bC += 3
+           }
+         return LC
```

#### 30. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1995-L1996` → after: `L298-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L298-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L298-L307) · [Before (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1995-L1996)

```diff
-       get face() {
-         return this._face
+       static _GetLuminanceArrayBuffer(CC, DC, lC, oC, aC) {
+         const PC = new Uint8Array(oC),
+           AC = new Uint8Array(aC, lC);
+         let KC = 0;
+         for (let LC = 0; LC < DC; LC++)
+           for (let DC = 0; DC < CC; DC++) {
+             const lC = DC + LC * CC;
+             PC[KC] = AC[lC], KC++
+           }
+         return PC
```

#### 31. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L1998-L2001` → after: `L309-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L309-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L309-L329) · [Before (L1998-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L1998-L2001)

```diff
-       set face(XX) {
-         if (!(XX < 0 || XX > 5)) switch (this._face = XX, this._face) {
-           case 0:
-             this.updateEffect("#define POSITIVEX");
+       static UploadDDSLevels(CC, DC, lC, oC, AC, LC) {
+         let vC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
+           rC = arguments.length > 7 ? arguments[7] : void 0,
+           yC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
+           iC = null;
+         oC.sphericalPolynomial && (iC = []);
+         const XC = !!CC.getCaps().s3tc;
+         DC.generateMipMaps = AC;
+         const RC = new Int32Array(lC.buffer, lC.byteOffset, 31);
+         let EC, xC, nC, wC, uC, jC, SC, BC = 0,
+           sC = 0,
+           ZC = 1;
+         if (542327876 !== RC[0]) return void aC.c.Error("Invalid magic number in DDS header");
+         if (!oC.isFourCC && !oC.isRGB && !oC.isLuminance) return void aC.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (oC.isCompressed && !XC) return void aC.c.Error("Compressed textures are not supported on this platform.");
+         let UC = RC[22];
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L2003-L2004` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L331-L332) · [Before (L2003-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L2003-L2004)

```diff
-           case 1:
-             this.updateEffect("#define NEGATIVEX");
+           case cC:
+             ZC = 16, sC = 33778;
```

#### 33. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L2006-L2007` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L334-L335) · [Before (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L2006-L2007)

```diff
-           case 2:
-             this.updateEffect("#define POSITIVEY");
+           case hC:
+             ZC = 16, sC = 33779;
```

#### 34. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L2009-L2010` → after: `L337-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L337-L338) · [Before (L2009-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L2009-L2010)

```diff
-           case 3:
-             this.updateEffect("#define NEGATIVEY");
+           case 113:
+             TC = !0, UC = 64;
```

#### 35. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L2012-L2013` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L340-L341) · [Before (L2012-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L2012-L2013)

```diff
-           case 4:
-             this.updateEffect("#define POSITIVEZ");
+           case 116:
+             TC = !0, UC = 128;
```

#### 36. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L2015-L2016` → after: `L343-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L343-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L343-L413) · [Before (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L2015-L2016)

```diff
-           case 5:
-             this.updateEffect("#define NEGATIVEZ")
+           case kC: {
+             wC += 20;
+             let CC = !1;
+             switch (oC.dxgiFormat) {
+               case 10:
+                 TC = !0, UC = 64, CC = !0;
+                 break;
+               case 2:
+                 TC = !0, UC = 128, CC = !0;
+                 break;
+               case 88:
+                 oC.isRGB = !0, oC.isFourCC = !1, UC = 32, CC = !0
+             }
+             if (CC) break
+           }
+           default:
+ ... (55 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/630.js` (Changed code · before: `L2020` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-059e7c197715b472b90266f36402696b46044e0fc384a542c4757bb4ce4b61d9) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/630.js#L429) · [Before (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/630.js#L2020)

```diff
-     AX.FragmentUrl = "passCube"
+     QC.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/631.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/631.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7)

#### 1. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L2)

```diff
- export const ids = [631];
+ export const ids = [630, 631];
```

#### 2. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L4)

```diff
-   54235: (XX, RX, CX) => {
+   54657: (CC, DC, lC) => {
```

#### 3. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L6)

```diff
-       _HDRTextureLoader: () => cX
+       _DDSTextureLoader: () => PC
```

#### 4. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L8)

```diff
-     var fX = CX(38547);
+     var oC = lC(42517),
+       aC = lC(54642);
```

#### 5. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L10-L32` → after: `L11-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L11-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L11-L107) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L10-L32)

```diff
-       static ConvertPanoramaToCubemap(XX, RX, CX, fX) {
-         let aX, nX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           AX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!XX) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (XX.length != RX * CX * 3) {
-           if (XX.length != RX * CX * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           aX = 4
-         } else aX = 3;
-         return {
-           front: this.CreateCubemapTexture(fX, this.FACE_FRONT, XX, RX, CX, nX, AX, aX),
-           back: this.CreateCubemapTexture(fX, this.FACE_BACK, XX, RX, CX, nX, AX, aX),
-           left: this.CreateCubemapTexture(fX, this.FACE_LEFT, XX, RX, CX, nX, AX, aX),
-           right: this.CreateCubemapTexture(fX, this.FACE_RIGHT, XX, RX, CX, nX, AX, aX),
-           up: this.CreateCubemapTexture(fX, this.FACE_UP, XX, RX, CX, nX, AX, aX),
-           down: this.CreateCubemapTexture(fX, this.FACE_DOWN, XX, RX, CX, nX, AX, aX),
-           size: fX,
- ... (7 more removed lines; see GitHub link above)
+       constructor() {
+         this.supportCascades = !0
+       }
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
+ ... (81 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L34-L73` → after: `L109-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L109-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L109-L181) · [Before (L34-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L34-L73)

```diff
-           cX = nX ? Math.max(1, Math.round(fX / 4 / XX)) : 1,
-           dX = 1 / cX,
-           hX = dX * dX,
-           PX = RX[1].subtract(RX[0]).scale(dX / XX),
-           GX = RX[3].subtract(RX[2]).scale(dX / XX),
-           NX = 1 / XX;
-         let eX = 0;
-         for (let bX = 0; bX < XX; bX++)
-           for (let nX = 0; nX < cX; nX++) {
-             let nX = RX[0],
-               iX = RX[2];
-             for (let RX = 0; RX < XX; RX++)
-               for (let dX = 0; dX < cX; dX++) {
-                 const cX = iX.subtract(nX).scale(eX).add(nX);
-                 cX.normalize();
-                 const dX = this.CalcProjectionSpherical(cX, CX, fX, aX, oX, AX);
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

#### 7. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L76-L87` → after: `L184-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L184-L195) · [Before (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L76-L87)

```diff
- 
-     function nX(XX, RX, CX, fX, aX, nX) {
-       aX > 0 ? (aX = function(XX, RX) {
-         return RX > 1023 ? XX * Math.pow(2, 1023) * Math.pow(2, RX - 1023) : RX < -1074 ? XX * Math.pow(2, -1074) * Math.pow(2, RX + 1074) : XX * Math.pow(2, RX)
-       }(1, aX - 136), XX[nX + 0] = RX * aX, XX[nX + 1] = CX * aX, XX[nX + 2] = fX * aX) : (XX[nX + 0] = 0, XX[nX + 1] = 0, XX[nX + 2] = 0)
-     }
- 
-     function AX(XX, RX) {
-       let CX, fX = "";
-       for (let aX = RX; aX < XX.length - RX && (CX = String.fromCharCode(XX[aX]), "\n" != CX); aX++) fX += CX;
-       return fX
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

#### 8. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L90-L109` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L198) · [Before (L90-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L90-L109)

```diff
-       let RX = AX(XX, 0);
-       if ("#" != RX[0] || "?" != RX[1]) throw "Bad HDR Format.";
-       let CX = !1,
-         fX = !1,
-         aX = 0;
-       do {
-         aX += RX.length + 1, RX = AX(XX, aX), "FORMAT=32-bit_rle_rgbe" == RX ? fX = !0 : 0 == RX.length && (CX = !0)
-       } while (!CX);
-       if (!fX) throw "HDR Bad header format, unsupported FORMAT";
-       aX += RX.length + 1, RX = AX(XX, aX);
-       const nX = /^-Y (.*) \+X (.*)$/g.exec(RX);
-       if (!nX || nX.length < 3) throw "HDR Bad header format, no size";
-       const oX = parseInt(nX[2]),
-         iX = parseInt(nX[1]);
-       if (oX < 8 || oX > 32767) throw "HDR Bad header format, unsupported size";
-       return aX += RX.length + 1, {
- ... (4 more removed lines; see GitHub link above)
+       return CC.charCodeAt(0) + (CC.charCodeAt(1) << 8) + (CC.charCodeAt(2) << 16) + (CC.charCodeAt(3) << 24)
```

#### 9. `bundles/bloxd.io/chunks/js/631.js` (Changed code · before: `L111-L137` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ffce4f6e9a716e3170024a253170c1ed0177affc0f03dcde40b3bd48c57aeaa7) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/631.js#L200-L466) · [Before (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/631.js#L111-L137)

```diff
- 
-     function iX(XX, RX) {
-       return function(XX, RX) {
-         let CX = RX.height;
-         const fX = RX.width;
-         let aX, AX, oX, iX, cX, dX, hX, PX, GX = RX.dataPosition;
-         const NX = new ArrayBuffer(4 * fX),
-           eX = new Uint8Array(NX),
-           bX = new ArrayBuffer(RX.width * RX.height * 4 * 3),
-           QX = new Float32Array(bX);
-         for (; CX > 0;) {
-           if (aX = XX[GX++], AX = XX[GX++], oX = XX[GX++], iX = XX[GX++], 2 != aX || 2 != AX || 128 & oX || RX.width < 8 || RX.width > 32767) return LX(XX, RX);
-           if ((oX << 8 | iX) != fX) throw "HDR Bad header format, wrong scan line width";
-           for (dX = 0, PX = 0; PX < 4; PX++)
-             for (hX = (PX + 1) * fX; dX < hX;)
-               if (aX = XX[GX++], AX = XX[GX++], aX > 128) {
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
