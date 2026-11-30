# Changed — Bundle Modifications Report (Part 022 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `22 / 76` (**302** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/617.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/617.js` (867 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56)

#### 168. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3532-L3564` → after: `L4648-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4648-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4648-L4676) · [Before (L3532-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3532-L3564)

```diff
-         }, WW.assertLessThan = function WW(iW, OW, mW, EW) {
-           iW >= OW && wW(`Expected ${iW} < ${OW}. ${mW||""}`, EW || WW)
-         }, WW.assertLessThanOrEqual = function WW(iW, OW, mW) {
-           iW > OW && wW(`Expected ${iW} <= ${OW}`, mW || WW)
-         }, WW.assertGreaterThanOrEqual = function WW(iW, OW, mW) {
-           iW < OW && wW(`Expected ${iW} >= ${OW}`, mW || WW)
-         }, WW.assertIsDefined = ZW, WW.checkDefined = function WW(iW, OW, mW) {
-           return ZW(iW, OW, mW || WW), iW
-         }, WW.assertEachIsDefined = xW, WW.checkEachDefined = function WW(iW, OW, mW) {
-           return xW(iW, OW, mW || WW), iW
-         }, WW.assertNever = lW, WW.assertEachNode = function WW(iW, OW, mW, EW) {
-           cW(1, "assertEachNode") && tW(void 0 === OW || sW(iW, OW), mW || "Unexpected node.", (() => `Node array did not pass test '${bW(OW)}'.`), EW || WW)
-         }, WW.assertNode = function WW(iW, OW, mW, EW) {
-           cW(1, "assertNode") && tW(void 0 !== iW && (void 0 === OW || OW(iW)), mW || "Unexpected node.", (() => `Node ${MW(null==iW?void 0:iW.kind)} did not pass test '${bW(OW)}'.`), EW || WW)
-         }, WW.assertNotNode = function WW(iW, OW, mW, EW) {
-           cW(1, "assertNotNode") && tW(void 0 === iW || void 0 === OW || !OW(iW), mW || "Unexpected node.", (() => `Node ${MW(iW.kind)} should not have passed test '${bW(OW)}'.`), EW || WW)
- ... (17 more removed lines; see GitHub link above)
+           DC = Math.min(DC, QC);
+           let PC = !1;
+           if (bC.some((lC => lC.from == CC && (lC.to == DC || DC == QC))) && (PC = CC == DC, !PC && DC - CC < 10)) {
+             let lC = CC - (kC + hC.value.length);
+             lC > 0 && (hC.next(lC), kC = CC);
+             for (let oC = CC;;) {
+               if (oC >= DC) {
+                 PC = !0;
+                 break
+               }
+               if (!hC.lineBreak && kC + hC.value.length > oC) break;
+               oC = kC + hC.value.length, kC += hC.value.length, hC.next()
+             }
+           }
+           let KC = MC(bC);
+           if (PC) vC.add(CC, CC, oC.d.widget({
+ ... (13 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3567-L3569` → after: `L4683-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4683-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4683-L4737) · [Before (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3567-L3569)

```diff
-         function SW(WW) {
-           return jW(WW, hE, !0)
-         }
+     function LC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         oC = null;
+       return CC.between(lC, 1e9, ((CC, lC, aC) => {
+         let {
+           spec: PC
+         } = aC;
+         if (!(DC && PC.diagnostics.indexOf(DC) < 0))
+           if (oC) {
+             if (PC.diagnostics.indexOf(oC.diagnostic) < 0) return !1;
+             oC = new AC(oC.from, lC, oC.diagnostic)
+           } else oC = new AC(CC, lC, DC || PC.diagnostics[0])
+       })), oC
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3571-L3572` → after: `L4739-L4797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4739-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4739-L4797) · [Before (L3571-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3571-L3572)

```diff
-         function YW(WW) {
-           return jW(WW, VN, !0)
+     function yC(CC, DC, lC) {
+       let oC, {
+           diagnostics: aC
+         } = CC.state.field(QC),
+         PC = -1,
+         AC = -1;
+       aC.between(DC - (lC < 0 ? 1 : 0), DC + (lC > 0 ? 1 : 0), ((CC, aC, KC) => {
+         let {
+           spec: LC
+         } = KC;
+         if (DC >= CC && DC <= aC && (CC == aC || (DC > CC || lC > 0) && (DC < aC || lC < 0))) return oC = LC.diagnostics, PC = CC, AC = aC, !1
+       }));
+       let KC = CC.state.facet(xC).tooltipFilter;
+       return oC && KC && (oC = KC(oC, CC.state)), oC ? {
+         pos: PC,
+         end: AC,
+ ... (43 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3574-L3576` → after: `L4799-L4834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4799-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4799-L4834) · [Before (L3574-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3574-L3576)

```diff
- 
-         function yW(WW) {
-           return jW(WW, fN, !0)
+       }],
+       EC = oC.q.fromClass(class {
+         constructor(CC) {
+           this.view = CC, this.timeout = -1, this.set = !0;
+           let {
+             delay: DC
+           } = CC.state.facet(xC);
+           this.lintTime = Date.now() + DC, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, DC)
+         }
+         run() {
+           clearTimeout(this.timeout);
+           let CC = Date.now();
+           if (CC < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - CC);
+           else {
+             this.set = !1;
+             let {
+ ... (20 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3578-L3580` → after: `L4836-L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4836-L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4836-L4838) · [Before (L3578-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3578-L3580)

```diff
- 
-         function TW(WW) {
-           return jW(WW, iN, !0)
+         update(CC) {
+           let DC = CC.state.facet(xC);
+           (CC.docChanged || DC != CC.startState.facet(xC) || DC.needsRefresh && DC.needsRefresh(CC)) && (this.lintTime = Date.now() + DC.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, DC.delay)))
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3582-L3584` → after: `L4840-L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4840-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4840-L4841) · [Before (L3582-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3582-L3584)

```diff
- 
-         function JW(WW) {
-           return jW(WW, NN, !0)
+         force() {
+           this.set && (this.lintTime = Date.now(), this.run())
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3586-L3588` → after: `L4843-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4843-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4843-L4844) · [Before (L3586-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3586-L3588)

```diff
- 
-         function hW(WW) {
-           return jW(WW, lN, !0)
+         destroy() {
+           clearTimeout(this.timeout)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3590-L3592` → after: `L4846-L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4846-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4846-L4882) · [Before (L3590-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3590-L3592)

```diff
- 
-         function HW(WW) {
-           return jW(WW, PN, !0)
+       });
+     const xC = aC.n.define({
+       combine: CC => ({
+         sources: CC.map((CC => CC.source)).filter((CC => null != CC)),
+         ...(0, aC.T)(CC.map((CC => CC.config)), {
+           delay: 750,
+           markerFilter: null,
+           tooltipFilter: null,
+           needsRefresh: null,
+           hideOn: () => null
+         }, {
+           delay: Math.max,
+           markerFilter: nC,
+           tooltipFilter: nC,
+           needsRefresh: (CC, DC) => CC ? DC ? lC => CC(lC) || DC(lC) : CC : DC,
+           hideOn: (CC, DC) => CC ? DC ? (lC, oC, aC) => CC(lC, oC, aC) || DC(lC, oC, aC) : CC : DC,
+ ... (21 more added lines; see GitHub link above)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3594-L3596` → after: `L4884-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4884-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4884-L4890) · [Before (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3594-L3596)

```diff
- 
-         function nW(WW) {
-           return jW(WW, vE, !0)
+         of CC) {
+         for (let CC = 0; CC < lC.length; CC++) {
+           let oC = lC[CC];
+           if (/[a-zA-Z]/.test(oC) && !DC.some((CC => CC.toLowerCase() == oC.toLowerCase()))) {
+             DC.push(oC);
+             continue CC
+           }
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3598-L3613` → after: `L4892-L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4892-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4892-L4895) · [Before (L3598-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3598-L3613)

```diff
-         WW.formatSyntaxKind = MW, WW.formatSnippetKind = function(WW) {
-           return jW(WW, pN, !1)
-         }, WW.formatScriptKind = function(WW) {
-           return jW(WW, oN, !1)
-         }, WW.formatNodeFlags = KW, WW.formatNodeCheckFlags = function(WW) {
-           return jW(WW, EN, !0)
-         }, WW.formatModifierFlags = SW, WW.formatTransformFlags = YW, WW.formatEmitFlags = yW, WW.formatSymbolFlags = TW, WW.formatTypeFlags = JW, WW.formatSignatureFlags = hW, WW.formatObjectFlags = HW, WW.formatFlowFlags = nW, WW.formatRelationComparisonResult = function(WW) {
-           return jW(WW, nE, !0)
-         }, WW.formatCheckMode = function(WW) {
-           return jW(WW, rB, !0)
-         }, WW.formatSignatureCheckMode = function(WW) {
-           return jW(WW, zB, !0)
-         }, WW.formatTypeFacts = function(WW) {
-           return jW(WW, IB, !0)
-         };
-         let oW, dW, eW = !1;
+         DC.push("")
+       }
+       return DC
+     }
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3615-L3631` → after: `L4897-L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4897-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4897-L4973) · [Before (L3615-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3615-L3631)

```diff
-         function vW(WW) {
-           "__debugFlowFlags" in WW || Object.defineProperties(WW, {
-             __tsDebuggerDisplay: {
-               value() {
-                 const WW = 2 & this.flags ? "FlowStart" : 4 & this.flags ? "FlowBranchLabel" : 8 & this.flags ? "FlowLoopLabel" : 16 & this.flags ? "FlowAssignment" : 32 & this.flags ? "FlowTrueCondition" : 64 & this.flags ? "FlowFalseCondition" : 128 & this.flags ? "FlowSwitchCl … [truncated]
-                   iW = -2048 & this.flags;
-                 return `${WW}${iW?` (${nW(iW)})`:""}`
-               }
-             },
-             __debugFlowFlags: {
-               get() {
-                 return jW(this.flags, vE, !0)
-               }
-             },
-             __debugToString: {
-               value() {
- ... (1 more removed lines; see GitHub link above)
+     function jC(CC, DC, lC) {
+       var oC;
+       let aC = lC ? uC(DC.actions) : [];
+       return (0, PC.b)("li", {
+         class: "cm-diagnostic cm-diagnostic-" + DC.severity
+       }, (0, PC.b)("span", {
+         class: "cm-diagnosticText"
+       }, DC.renderMessage ? DC.renderMessage(CC) : DC.message), null === (oC = DC.actions) || void 0 === oC ? void 0 : oC.map(((lC, oC) => {
+         let AC = !1,
+           KC = oC => {
+             if (oC.preventDefault(), AC) return;
+             AC = !0;
+             let aC = LC(CC.state.field(QC).diagnostics, DC);
+             aC && lC.apply(CC, aC.from, aC.to)
+           },
+           {
+ ... (61 more added lines; see GitHub link above)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L3634-L4077` → after: `L4977-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4977-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4977-L4979) · [Before (L3634-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L3634-L4077)

```diff
-           })
-         }
- 
-         function gW(WW) {
-           "__tsDebuggerDisplay" in WW || Object.defineProperties(WW, {
-             __tsDebuggerDisplay: {
-               value: WW => `NodeArray ${WW=String(WW).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
-             }
-           })
-         }
-         WW.attachFlowNodeDebugInfo = function(WW) {
-           return eW && ("function" === typeof Object.setPrototypeOf ? (oW || (oW = Object.create(Object.prototype), vW(oW)), Object.setPrototypeOf(WW, oW)) : vW(WW)), WW
-         }, WW.attachNodeArrayDebugInfo = function(WW) {
-           eW && ("function" === typeof Object.setPrototypeOf ? (dW || (dW = Object.create(Array.prototype), gW(dW)), Object.setPrototypeOf(WW, dW)) : gW(WW))
-         }, WW.enableDebugInfo = function() {
-           if (eW) return;
- ... (428 more removed lines; see GitHub link above)
+           },
+           onclick: CC => {
+             for (let DC = 0; DC < this.items.length; DC++) this.items[DC].dom.contains(CC.target) && this.moveSelection(DC)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4079-L4085` → after: `L4981-L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L4981-L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L4981-L5004) · [Before (L4079-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4079-L4085)

```diff
-           with(iW) {
-             const {
-               major: OW = this.major,
-               minor: mW = this.minor,
-               patch: EW = this.patch,
-               prerelease: NW = this.prerelease,
-               build: PW = this.build
+         }), this.dom = (0, PC.b)("div", {
+           class: "cm-panel-lint"
+         }, this.list, (0, PC.b)("button", {
+           type: "button",
+           name: "close",
+           "aria-label": this.view.state.phrase("close"),
+           onclick: () => XC(this.view)
+         }, "\xd7")), this.update()
+       }
+       get selectedIndex() {
+         let CC = this.view.state.field(QC).selected;
+         if (!CC) return -1;
+         for (let DC = 0; DC < this.items.length; DC++)
+           if (this.items[DC].diagnostic == CC.diagnostic) return DC;
+         return -1
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4087-L4091` → after: `L5006-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5006-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5006-L5033) · [Before (L4087-L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4087-L4091)

```diff
-             return new WW(OW, mW, EW, NW, PW)
-           }
-           toString() {
-             let WW = `${this.major}.${this.minor}.${this.patch}`;
-             return IW(this.prerelease) && (WW += `-${this.prerelease.join(".")}`), IW(this.build) && (WW += `+${this.build.join(".")}`), WW
+             for (let vC of LC.diagnostics) {
+               if (PC.has(vC)) continue;
+               PC.add(vC);
+               let CC, AC = -1;
+               for (let DC = lC; DC < this.items.length; DC++)
+                 if (this.items[DC].diagnostic == vC) {
+                   AC = DC;
+                   break
+                 } AC < 0 ? (CC = new BC(this.view, vC), this.items.splice(lC, 0, CC), oC = !0) : (CC = this.items[AC], AC > lC && (this.items.splice(lC, AC - lC), oC = !0)), DC && CC.diagnostic == DC.diagnostic ? CC.dom.hasAttribute("aria-selected") || (CC.dom.setAttribute("aria- … [truncated]
+             }
+           })); lC < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) oC = !0, this.items.pop();
+         0 == this.items.length && (this.items.push(new BC(this.view, {
+           from: -1,
+           to: -1,
+           severity: "info",
+           message: this.view.state.phrase("No diagnostics")
+ ... (12 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4093-L4107` → after: `L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5035) · [Before (L4093-L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4093-L4107)

```diff
-         };
-       hm.zero = new hm(0, 0, 0, ["0"]);
-       var Hm = hm;
- 
-       function nm(WW) {
-         const iW = Km.exec(WW);
-         if (!iW) return;
-         const [, OW, mW = "0", EW = "0", NW = "", PW = ""] = iW;
-         return NW && !Sm.test(NW) || PW && !ym.test(PW) ? void 0 : {
-           major: parseInt(OW, 10),
-           minor: parseInt(mW, 10),
-           patch: parseInt(EW, 10),
-           prerelease: NW,
-           build: PW
-         }
+         })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), oC && this.sync()
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4109-L4137` → after: `L5037-L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5037-L5038) · [Before (L4109-L4137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4109-L4137)

```diff
-       var um = class WW {
-           constructor(WW) {
-             this._alternatives = WW ? sm.checkDefined(Vm(WW), "Invalid range spec.") : wW
-           }
-           static tryParse(iW) {
-             const OW = Vm(iW);
-             if (OW) {
-               const iW = new WW("");
-               return iW._alternatives = OW, iW
-             }
-           }
-           test(WW) {
-             return "string" === typeof WW && (WW = new Hm(WW)),
-               function(WW, iW) {
-                 if (0 === iW.length) return !0;
-                 for (const OW of iW)
- ... (13 more removed lines; see GitHub link above)
+       sync() {
+         let CC = this.list.firstChild;
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4139-L4155` → after: `L5040-L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5040-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5040-L5061) · [Before (L4139-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4139-L4155)

```diff
-       function Vm(WW) {
-         const iW = [];
-         for (let OW of WW.trim().split(om)) {
-           if (!OW) continue;
-           const WW = [];
-           OW = OW.trim();
-           const mW = gm.exec(OW);
-           if (mW) {
-             if (!fm(mW[1], mW[2], WW)) return
-           } else
-             for (const iW of OW.split(dm)) {
-               const OW = Dm.exec(iW.trim());
-               if (!OW || !Cm(OW[1], OW[2], WW)) return
-             }
-           iW.push(WW)
-         }
- ... (1 more removed lines; see GitHub link above)
+         function DC() {
+           let DC = CC;
+           CC = DC.nextSibling, DC.remove()
+         }
+         for (let lC of this.items)
+           if (lC.dom.parentNode == this.list) {
+             for (; CC != lC.dom;) DC();
+             CC = lC.dom.nextSibling
+           } else this.list.insertBefore(lC.dom, CC);
+         for (; CC;) DC()
+       }
+       moveSelection(CC) {
+         if (this.selectedIndex < 0) return;
+         let DC = LC(this.view.state.field(QC).diagnostics, this.items[CC].diagnostic);
+         DC && this.view.dispatch({
+           selection: {
+ ... (6 more added lines; see GitHub link above)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4157-L4167` → after: `L5063-L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5063-L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5063-L5064) · [Before (L4157-L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4157-L4167)

```diff
- 
-       function pm(WW) {
-         const iW = em.exec(WW);
-         if (!iW) return;
-         const [, OW, mW = "*", EW = "*", NW, PW] = iW;
-         return {
-           version: new Hm(Xm(OW) ? 0 : parseInt(OW, 10), Xm(OW) || Xm(mW) ? 0 : parseInt(mW, 10), Xm(OW) || Xm(mW) || Xm(EW) ? 0 : parseInt(EW, 10), NW, PW),
-           major: OW,
-           minor: mW,
-           patch: EW
-         }
+       static open(CC) {
+         return new sC(CC)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4170-L4175` → after: `L5068-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5068-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5068-L5070) · [Before (L4170-L4175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4170-L4175)

```diff
-       function fm(WW, iW, OW) {
-         const mW = pm(WW);
-         if (!mW) return !1;
-         const EW = pm(iW);
-         return !!EW && (Xm(mW.major) || OW.push(Bm(">=", mW.version)), Xm(EW.major) || OW.push(Xm(EW.minor) ? Bm("<", EW.version.increment("major")) : Xm(EW.patch) ? Bm("<", EW.version.increment("minor")) : Bm("<=", EW.version)), !0)
-       }
+     function ZC(CC) {
+       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(CC)}</svg>')`
+     }
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4177-L4217` → after: `L5072-L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5072-L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5072-L5141) · [Before (L4177-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4177-L4217)

```diff
-       function Cm(WW, iW, OW) {
-         const mW = pm(iW);
-         if (!mW) return !1;
-         const {
-           version: EW,
-           major: NW,
-           minor: PW,
-           patch: LW
-         } = mW;
-         if (Xm(NW)) "<" !== WW && ">" !== WW || OW.push(Bm("<", Hm.zero));
-         else switch (WW) {
-           case "~":
-             OW.push(Bm(">=", EW)), OW.push(Bm("<", EW.increment(Xm(PW) ? "major" : "minor")));
-             break;
-           case "^":
-             OW.push(Bm(">=", EW)), OW.push(Bm("<", EW.increment(EW.major > 0 || Xm(PW) ? "major" : EW.minor > 0 || Xm(LW) ? "minor" : "patch")));
- ... (25 more removed lines; see GitHub link above)
+     function UC(CC) {
+       return ZC(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${CC}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
+     }
+     const TC = oC.j.baseTheme({
+       ".cm-diagnostic": {
+         padding: "3px 6px 3px 8px",
+         marginLeft: "-1px",
+         display: "block",
+         whiteSpace: "pre-wrap"
+       },
+       ".cm-diagnostic-error": {
+         borderLeft: "5px solid #d11"
+       },
+       ".cm-diagnostic-warning": {
+         borderLeft: "5px solid orange"
+       },
+ ... (54 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4219-L4229` → after: `L5143-L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5143-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5143-L5198) · [Before (L4219-L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4219-L4229)

```diff
-         return !0
-       }
- 
-       function Xm(WW) {
-         return "*" === WW || "x" === WW || "X" === WW
-       }
- 
-       function Bm(WW, iW) {
-         return {
-           operator: WW,
-           operand: iW
+       },
+       ".cm-lintPoint-warning": {
+         "&:after": {
+           borderBottomColor: "orange"
+         }
+       },
+       ".cm-lintPoint-info": {
+         "&:after": {
+           borderBottomColor: "#999"
+         }
+       },
+       ".cm-lintPoint-hint": {
+         "&:after": {
+           borderBottomColor: "#66d"
+         }
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4233-L4237` → after: `L5203-L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5203-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5203-L5205) · [Before (L4233-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4233-L4237)

```diff
-       function qm(WW, iW) {
-         for (const OW of iW)
-           if (!Rm(WW, OW.operator, OW.operand)) return !1;
-         return !0
-       }
+     function dC(CC) {
+       return "error" == CC ? 4 : "warning" == CC ? 3 : "info" == CC ? 2 : 1
+     }
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4239-L4253` → after: `L5207-L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5207-L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5207-L5251) · [Before (L4239-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4239-L4253)

```diff
-       function Rm(WW, iW, OW) {
-         const mW = WW.compareTo(OW);
-         switch (iW) {
-           case "<":
-             return mW < 0;
-           case "<=":
-             return mW <= 0;
-           case ">":
-             return mW > 0;
-           case ">=":
-             return mW >= 0;
-           case "=":
-             return 0 === mW;
-           default:
-             return sm.assertNever(iW)
+     function MC(CC) {
+       let DC = "hint",
+         lC = 1;
+       for (let oC of CC) {
+         let CC = dC(oC.severity);
+         CC > lC && (lC = CC, DC = oC.severity)
+       }
+       return DC
+     }
+     oC.m;
+     const IC = [QC, oC.j.Pl.compute([QC], (CC => {
+       let {
+         selected: DC,
+         panel: lC
+       } = CC.field(QC);
+       return DC && lC && DC.from != DC.to ? oC.d.set([rC.range(DC.from, DC.to)]) : oC.d.none
+ ... (29 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4256-L4258` → after: `L5255-L5257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5255-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5255-L5257) · [Before (L4256-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4256-L4258)

```diff
- 
-       function Gm(WW) {
-         return uW(WW, Im).join(" ")
+       next() {
+         for (; this.matches.length;) this.matches.pop();
+         return this.nextOverlapping()
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4260-L4272` → after: `L5259-L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5259-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5259-L5273) · [Before (L4260-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4260-L4272)

```diff
- 
-       function Im(WW) {
-         return `${WW.operator}${WW.operand}`
-       }
-       var am = function() {
-           const WW = function() {
-             if (km()) try {
-               const {
-                 performance: WW
-               } = OW(53601);
-               if (WW) return {
-                 shouldWriteNativeEvents: !1,
-                 performance: WW
+       nextOverlapping() {
+         for (;;) {
+           let CC = this.peek();
+           if (CC < 0) return this.done = !0, this;
+           let DC = (0, aC.ab)(CC),
+             lC = this.bufferStart + this.bufferPos;
+           this.bufferPos += (0, aC.Q)(CC);
+           let oC = this.normalize(DC);
+           if (oC.length)
+             for (let aC = 0, PC = lC;; aC++) {
+               let CC = oC.charCodeAt(aC),
+                 AC = this.match(CC, PC, this.bufferPos + this.bufferStart);
+               if (aC == oC.length - 1) {
+                 if (AC) return this.value = AC, this;
+                 break
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4274-L4277` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5275) · [Before (L4274-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4274-L4277)

```diff
-             } catch {}
-             if ("object" === typeof performance) return {
-               shouldWriteNativeEvents: !0,
-               performance: performance
+               PC == lC && aC < DC.length && DC.charCodeAt(aC) == CC && PC++
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4279-L4300` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5277) · [Before (L4279-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4279-L4300)

```diff
-           }();
-           if (!WW) return;
-           const {
-             shouldWriteNativeEvents: iW,
-             performance: mW
-           } = WW, EW = {
-             shouldWriteNativeEvents: iW,
-             performance: void 0,
-             performanceTime: void 0
-           };
-           return "number" === typeof mW.timeOrigin && "function" === typeof mW.now && (EW.performanceTime = mW), EW.performanceTime && "function" === typeof mW.mark && "function" === typeof mW.measure && "function" === typeof mW.clearMarks && "function" === typeof mW.clearMeasure … [truncated]
-         }(),
-         rm = null == am ? void 0 : am.performanceTime;
- 
-       function zm() {
-         return am
- ... (6 more removed lines; see GitHub link above)
+         }
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4302-L4310` → after: `L5279-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5279-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5279-L5334) · [Before (L4302-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4302-L4310)

```diff
- 
-       function mE(WW, iW, OW) {
-         let mW = 0;
-         return {
-           enter: function() {
-             1 === ++mW && xE(iW)
-           },
-           exit: function() {
-             0 === --mW ? (xE(OW), lE(WW, iW, OW)) : mW < 0 && sm.fail("enter/exit count does not match.")
+       match(CC, DC, lC) {
+         let oC = null;
+         for (let aC = 0; aC < this.matches.length; aC += 2) {
+           let DC = this.matches[aC],
+             PC = !1;
+           this.query.charCodeAt(DC) == CC && (DC == this.query.length - 1 ? oC = {
+             from: this.matches[aC + 1],
+             to: lC
+           } : (this.matches[aC]++, PC = !0)), PC || (this.matches.splice(aC, 2), aC -= 2)
+         }
+         return this.query.charCodeAt(0) == CC && (1 == this.query.length ? oC = {
+           from: DC,
+           to: lC
+         } : this.matches.push(1, DC)), oC && this.test && !this.test(oC.from, oC.to, this.buffer, this.bufferStart) && (oC = null), oC
+       }
+     }
+ ... (40 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4314-L4344` → after: `L5338-L5342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5338-L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5338-L5342) · [Before (L4314-L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4314-L4344)

```diff
-       EW(iE, {
-         clearMarks: () => sE,
-         clearMeasures: () => kE,
-         createTimer: () => mE,
-         createTimerIf: () => OE,
-         disable: () => SE,
-         enable: () => KE,
-         forEachMark: () => UE,
-         forEachMeasure: () => jE,
-         getCount: () => AE,
-         getDuration: () => bE,
-         isEnabled: () => ME,
-         mark: () => xE,
-         measure: () => lE,
-         nullTimer: () => PE
-       });
- ... (15 more removed lines; see GitHub link above)
+     }
+     const cC = new WeakMap;
+     class hC {
+       constructor(CC, DC) {
+         this.from = CC, this.text = DC
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4346-L4352` → after: `L5344-L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5344-L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5344-L5351) · [Before (L4346-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4346-L4352)

```diff
- 
-       function lE(WW, iW, OW) {
-         if (LE) {
-           const mW = (void 0 !== OW ? wE.get(OW) : void 0) ?? WE(),
-             EW = (void 0 !== iW ? wE.get(iW) : void 0) ?? cE,
-             NW = ZE.get(WW) || 0;
-           ZE.set(WW, NW + (mW - EW)), null == Qm || Qm.measure(WW, iW, OW)
+       get to() {
+         return this.from + this.text.length
+       }
+       static get(CC, DC, lC) {
+         let oC = cC.get(CC);
+         if (!oC || oC.from >= lC || oC.to <= DC) {
+           let oC = new hC(DC, CC.sliceString(DC, lC));
+           return cC.set(CC, oC), oC
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4355-L4357` → after: `L5360-L5363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5360-L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5360-L5363) · [Before (L4355-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4355-L4357)

```diff
- 
-       function AE(WW) {
-         return tE.get(WW) || 0
+     }
+     class kC {
+       constructor(CC, DC, lC, oC, aC) {
+         this.text = CC, this.to = aC, this.done = !1, this.value = LC, this.matchPos = QC(CC, oC), this.re = new RegExp(DC, vC + ((null === lC || void 0 === lC ? void 0 : lC.ignoreCase) ? "i" : "")), this.test = null === lC || void 0 === lC ? void 0 : lC.test, this.flat = hC.get( … [truncated]
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4359-L4387` → after: `L5365-L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5365-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5365-L5366) · [Before (L4359-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4359-L4387)

```diff
- 
-       function bE(WW) {
-         return ZE.get(WW) || 0
-       }
- 
-       function jE(WW) {
-         ZE.forEach(((iW, OW) => WW(OW, iW)))
-       }
- 
-       function UE(WW) {
-         wE.forEach(((iW, OW) => WW(OW)))
-       }
- 
-       function kE(WW) {
-         void 0 !== WW ? ZE.delete(WW) : ZE.clear(), null == Qm || Qm.clearMeasures(WW)
-       }
- ... (13 more removed lines; see GitHub link above)
+       chunkEnd(CC) {
+         return CC >= this.to ? this.to : this.text.lineAt(CC).to
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4390-L4561` → after: `L5410-L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5410-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5410-L5419) · [Before (L4390-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4390-L4561)

```diff
-       function SE() {
-         LE && (wE.clear(), tE.clear(), ZE.clear(), Qm = void 0, LE = !1)
-       }(WW => {
-         let iW, mW, EW = 0,
-           NW = 0;
-         const PW = [];
-         let LW;
-         const cW = [];
-         let wW;
-         var tW;
-         WW.startTracing = function(wW, tW, ZW) {
-           if (sm.assert(!EE, "Tracing already started"), void 0 === iW) try {
-             iW = OW(53603)
-           } catch (jW) {
-             throw new Error(`tracing requires having fs\n(original error: ${jW.message||jW})`)
-           }
- ... (156 more removed lines; see GitHub link above)
+     function iC(CC) {
+       let DC = [nC, xC];
+       return CC && DC.push(yC.of(CC)), DC
+     }
+     const XC = oC.d.mark({
+         class: "cm-selectionMatch"
+       }),
+       RC = oC.d.mark({
+         class: "cm-selectionMatch cm-selectionMatch-main"
+       });
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4563-L4574` → after: `L5421-L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5421-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5421-L5426) · [Before (L4563-L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4563-L4574)

```diff
-         function lW(WW, iW, OW) {
-           const {
-             phase: mW,
-             name: EW,
-             args: NW,
-             time: PW,
-             separateBeginAndEnd: LW
-           } = ZW[WW];
-           LW ? (sm.assert(!OW, "`results` are not supported for events with `separateBeginAndEnd`"), AW("E", mW, EW, NW, void 0, iW)) : xW - PW % xW <= iW - PW && AW("X", mW, EW, {
-             ...NW,
-             results: OW
-           }, '"dur":' + (iW - PW), PW)
+     function EC(CC, DC, lC, oC) {
+       return (0 == lC || CC(DC.sliceDoc(lC - 1, lC)) != aC.i.Word) && (oC == DC.doc.length || CC(DC.sliceDoc(oC, oC + 1)) != aC.i.Word)
+     }
+     const xC = oC.q.fromClass(class {
+         constructor(CC) {
+           this.Pl = this.getDeco(CC)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4576-L4579` → after: `L5428-L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5428-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5428-L5429) · [Before (L4576-L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4576-L4579)

```diff
- 
-         function AW(WW, OW, EW, PW, LW) {
-           let cW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1e3 * WE();
-           "server" === mW && "checkTypes" === OW || (xE("beginTracing"), iW.writeSync(NW, `,\n{"pid":1,"tid":1,"ph":"${WW}","cat":"${OW}","ts":${cW},"name":"${EW}"`), LW && iW.writeSync(NW, `,${LW}`), PW && iW.writeSync(NW, `,"args":${JSON.stringify(PW)}`), iW.writeSync(NW, "}"), … [truncated]
+         update(CC) {
+           (CC.selectionSet || CC.docChanged || CC.viewportChanged) && (this.Pl = this.getDeco(CC.view))
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4581-L4593` → after: `L5431-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5431-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5431-L5462) · [Before (L4581-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4581-L4593)

```diff
- 
-         function bW(WW) {
-           const iW = Ql(WW);
-           return iW ? {
-             path: iW.path,
-             start: OW(Lc(iW, WW.pos)),
-             end: OW(Lc(iW, WW.end))
-           } : void 0;
- 
-           function OW(WW) {
-             return {
-               line: WW.line + 1,
-               character: WW.character + 1
+         getDeco(CC) {
+           let DC = CC.state.facet(yC),
+             {
+               state: lC
+             } = CC,
+             PC = lC.selection;
+           if (PC.Ey.length > 1) return oC.d.none;
+           let AC, LC = PC.main,
+             vC = null;
+           if (LC.empty) {
+             if (!DC.highlightWordAroundCursor) return oC.d.none;
+             let CC = lC.wordAt(LC.head);
+             if (!CC) return oC.d.none;
+             vC = lC.charCategorizer(LC.head), AC = lC.sliceDoc(CC.from, CC.to)
+           } else {
+             let CC = LC.to - LC.from;
+ ... (16 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4597-L4710` → after: `L5467-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5467-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5467-L5472) · [Before (L4597-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4597-L4710)

```diff
-         WW.dumpLegend = function() {
-           LW && iW.writeFileSync(LW, JSON.stringify(cW))
-         }
-       })(NE || (NE = {}));
-       var YE = NE.startTracing,
-         yE = NE.dumpLegend,
-         TE = (WW => (WW[WW.Unknown = 0] = "Unknown", WW[WW.EndOfFileToken = 1] = "EndOfFileToken", WW[WW.SingleLineCommentTrivia = 2] = "SingleLineCommentTrivia", WW[WW.MultiLineCommentTrivia = 3] = "MultiLineCommentTrivia", WW[WW.NewLineTrivia = 4] = "NewLineTrivia", WW[WW.White … [truncated]
-         JE = (WW => (WW[WW.None = 0] = "None", WW[WW.Let = 1] = "Let", WW[WW.Const = 2] = "Const", WW[WW.Using = 4] = "Using", WW[WW.AwaitUsing = 6] = "AwaitUsing", WW[WW.NestedNamespace = 8] = "NestedNamespace", WW[WW.Synthesized = 16] = "Synthesized", WW[WW.Namespace = 32] = "N … [truncated]
-         hE = (WW => (WW[WW.None = 0] = "None", WW[WW.Public = 1] = "Public", WW[WW.Private = 2] = "Private", WW[WW.Protected = 4] = "Protected", WW[WW.Readonly = 8] = "Readonly", WW[WW.Override = 16] = "Override", WW[WW.Export = 32] = "Export", WW[WW.Abstract = 64] = "Abstract",  … [truncated]
-         HE = (WW => (WW[WW.None = 0] = "None", WW[WW.IntrinsicNamedElement = 1] = "IntrinsicNamedElement", WW[WW.IntrinsicIndexedElement = 2] = "IntrinsicIndexedElement", WW[WW.IntrinsicElement = 3] = "IntrinsicElement", WW))(HE || {}),
-         nE = (WW => (WW[WW.None = 0] = "None", WW[WW.Succeeded = 1] = "Succeeded", WW[WW.Failed = 2] = "Failed", WW[WW.ReportsUnmeasurable = 8] = "ReportsUnmeasurable", WW[WW.ReportsUnreliable = 16] = "ReportsUnreliable", WW[WW.ReportsMask = 24] = "ReportsMask", WW[WW.ComplexityO … [truncated]
-         uE = (WW => (WW[WW.None = 0] = "None", WW[WW.Always = 1] = "Always", WW[WW.Never = 2] = "Never", WW[WW.Sometimes = 3] = "Sometimes", WW))(uE || {}),
-         oE = (WW => (WW[WW.None = 0] = "None", WW[WW.Auto = 1] = "Auto", WW[WW.Loop = 2] = "Loop", WW[WW.Unique = 3] = "Unique", WW[WW.Node = 4] = "Node", WW[WW.KindMask = 7] = "KindMask", WW[WW.ReservedInNestedScopes = 8] = "ReservedInNestedScopes", WW[WW.Optimistic = 16] = "Opt … [truncated]
-         dE = (WW => (WW[WW.None = 0] = "None", WW[WW.HasIndices = 1] = "HasIndices", WW[WW.Global = 2] = "Global", WW[WW.IgnoreCase = 4] = "IgnoreCase", WW[WW.Multiline = 8] = "Multiline", WW[WW.DotAll = 16] = "DotAll", WW[WW.Unicode = 32] = "Unicode", WW[WW.UnicodeSets = 64] = " … [truncated]
-         eE = (WW => (WW[WW.None = 0] = "None", WW[WW.PrecedingLineBreak = 1] = "PrecedingLineBreak", WW[WW.PrecedingJSDocComment = 2] = "PrecedingJSDocComment", WW[WW.Unterminated = 4] = "Unterminated", WW[WW.ExtendedUnicodeEscape = 8] = "ExtendedUnicodeEscape", WW[WW.Scientific  … [truncated]
-         vE = (WW => (WW[WW.Unreachable = 1] = "Unreachable", WW[WW.Start = 2] = "Start", WW[WW.BranchLabel = 4] = "BranchLabel", WW[WW.LoopLabel = 8] = "LoopLabel", WW[WW.Assignment = 16] = "Assignment", WW[WW.TrueCondition = 32] = "TrueCondition", WW[WW.FalseCondition = 64] = "F … [truncated]
- ... (98 more removed lines; see GitHub link above)
+       }, {
+         Pl: CC => CC.Pl
+       }),
+       nC = oC.j.baseTheme({
+         ".cm-selectionMatch": {
+           backgroundColor: "#99ff7780"
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4712-L4787` → after: `L5474-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5474-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5474-L5495) · [Before (L4712-L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4712-L4787)

```diff
-         BN = (WW => (WW[WW.Extends = 1] = "Extends", WW[WW.Assign = 2] = "Assign", WW[WW.Rest = 4] = "Rest", WW[WW.Decorate = 8] = "Decorate", WW[WW.ESDecorateAndRunInitializers = 8] = "ESDecorateAndRunInitializers", WW[WW.Metadata = 16] = "Metadata", WW[WW.Param = 32] = "Param", … [truncated]
-         qN = (WW => (WW[WW.SourceFile = 0] = "SourceFile", WW[WW.Expression = 1] = "Expression", WW[WW.IdentifierName = 2] = "IdentifierName", WW[WW.MappedTypeParameter = 3] = "MappedTypeParameter", WW[WW.Unspecified = 4] = "Unspecified", WW[WW.EmbeddedStatement = 5] = "EmbeddedS … [truncated]
-         RN = (WW => (WW[WW.Parentheses = 1] = "Parentheses", WW[WW.TypeAssertions = 2] = "TypeAssertions", WW[WW.NonNullAssertions = 4] = "NonNullAssertions", WW[WW.PartiallyEmittedExpressions = 8] = "PartiallyEmittedExpressions", WW[WW.ExpressionsWithTypeArguments = 16] = "Expre … [truncated]
-         GN = (WW => (WW[WW.None = 0] = "None", WW[WW.InParameters = 1] = "InParameters", WW[WW.VariablesHoistedInParameters = 2] = "VariablesHoistedInParameters", WW))(GN || {}),
-         IN = (WW => (WW[WW.None = 0] = "None", WW[WW.SingleLine = 0] = "SingleLine", WW[WW.MultiLine = 1] = "MultiLine", WW[WW.PreserveLines = 2] = "PreserveLines", WW[WW.LinesMask = 3] = "LinesMask", WW[WW.NotDelimited = 0] = "NotDelimited", WW[WW.BarDelimited = 4] = "BarDelimit … [truncated]
-         aN = (WW => (WW[WW.None = 0] = "None", WW[WW.TripleSlashXML = 1] = "TripleSlashXML", WW[WW.SingleLine = 2] = "SingleLine", WW[WW.MultiLine = 4] = "MultiLine", WW[WW.All = 7] = "All", WW[WW.Default = 7] = "Default", WW))(aN || {}),
-         rN = {
-           reference: {
-             args: [{
-               name: "types",
-               optional: !0,
-               captureSpan: !0
-             }, {
-               name: "lib",
-               optional: !0,
-               captureSpan: !0
- ... (60 more removed lines; see GitHub link above)
+         ".cm-searchMatch .cm-selectionMatch": {
+           backgroundColor: "transparent"
+         }
+       });
+     const wC = aC.n.define({
+       combine: CC => (0, aC.T)(CC, {
+         top: !1,
+         caseSensitive: !1,
+         literal: !1,
+         regexp: !1,
+         wholeWord: !1,
+         createPanel: CC => new CD(CC),
+         scrollToMatch: CC => oC.j.scrollIntoView(CC)
+       })
+     });
+     class uC {
+ ... (6 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4789-L4795` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5497) · [Before (L4789-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4789-L4795)

```diff
-         },
-         zN = (WW => (WW[WW.ParseAll = 0] = "ParseAll", WW[WW.ParseNone = 1] = "ParseNone", WW[WW.ParseForTypeErrors = 2] = "ParseForTypeErrors", WW[WW.ParseForTypeInfo = 3] = "ParseForTypeInfo", WW))(zN || {});
- 
-       function FN(WW) {
-         let iW = 5381;
-         for (let OW = 0; OW < WW.length; OW++) iW = (iW << 5) + iW + WW.charCodeAt(OW);
-         return iW.toString()
+         }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!CC.wholeWord, this.test = CC.test
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4797-L4799` → after: `L5499-L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5499-L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5499-L5500) · [Before (L4797-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4797-L4799)

```diff
- 
-       function QN() {
-         Error.stackTraceLimit < 100 && (Error.stackTraceLimit = 100)
+       unquote(CC) {
+         return this.literal ? CC : CC.replace(/\\([nrt\\])/g, ((CC, DC) => "n" == DC ? "\n" : "r" == DC ? "\r" : "t" == DC ? "\t" : "\\"))
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4801-L4806` → after: `L5502-L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5502-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5502-L5503) · [Before (L4801-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4801-L4806)

```diff
-       var WP = (WW => (WW[WW.Created = 0] = "Created", WW[WW.Changed = 1] = "Changed", WW[WW.Deleted = 2] = "Deleted", WW))(WP || {}),
-         iP = (WW => (WW[WW.High = 2e3] = "High", WW[WW.Medium = 500] = "Medium", WW[WW.Low = 250] = "Low", WW))(iP || {}),
-         OP = new Date(0);
- 
-       function mP(WW, iW) {
-         return WW.getModifiedTime(iW) || OP
+       eq(CC) {
+         return this.search == CC.search && this.replace == CC.replace && this.caseSensitive == CC.caseSensitive && this.regexp == CC.regexp && this.wholeWord == CC.wholeWord && this.test == CC.test
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4808-L4814` → after: `L5505-L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5505-L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5505-L5506) · [Before (L4808-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4808-L4814)

```diff
- 
-       function EP(WW) {
-         return {
-           250: WW.Low,
-           500: WW.Medium,
-           2e3: WW.High
-         }
+       create() {
+         return this.regexp ? new TC(this) : new BC(this)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4816-L4822` → after: `L5508-L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5508-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5508-L5521) · [Before (L4816-L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4816-L4822)

```diff
-       var NP = {
-           Low: 32,
-           Medium: 64,
-           High: 256
-         },
-         PP = EP(NP),
-         LP = EP(NP);
+       getCursor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 ? arguments[2] : void 0,
+           oC = CC.doc ? CC : aC.k.create({
+             doc: CC
+           });
+         return null == lC && (lC = oC.doc.length), this.regexp ? sC(this, oC, DC, lC) : SC(this, oC, DC, lC)
+       }
+     }
+     class jC {
+       constructor(CC) {
+         this.spec = CC
+       }
+     }
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4824-L4835` → after: `L5523-L5530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5523-L5530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5523-L5530) · [Before (L4824-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4824-L4835)

```diff
-       function cP(WW, iW, OW, mW, EW) {
-         let NW = OW;
-         for (let LW = iW.length; mW && LW; PW(), LW--) {
-           const PW = iW[OW];
-           if (!PW) continue;
-           if (PW.isClosed) {
-             iW[OW] = void 0;
-             continue
-           }
-           mW--;
-           const LW = xP(PW, mP(WW, PW.fileName));
-           PW.isClosed ? iW[OW] = void 0 : (null == EW || EW(PW, OW, LW), iW[OW] && (NW < OW && (iW[NW] = PW, iW[OW] = void 0), NW++))
+     function SC(CC, DC, lC, oC) {
+       let PC;
+       var AC, LC;
+       return CC.wholeWord && (AC = DC.doc, LC = DC.charCategorizer(DC.selection.main.head), PC = (CC, DC, lC, oC) => ((oC > CC || oC + lC.length < DC) && (oC = Math.max(0, CC - 2), lC = AC.sliceString(oC, Math.min(AC.length, DC + 2))), (LC(ZC(lC, CC - oC)) != aC.i.Word || LC(UC(l … [truncated]
+         return (oC, aC, PC, AC) => {
+           if (lC && !lC(oC, aC, PC, AC)) return !1;
+           let KC = oC >= AC && aC <= AC + PC.length ? PC.slice(oC - AC, aC - AC) : DC.doc.sliceString(oC, aC);
+           return CC(KC, DC, oC, aC)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4837-L4840` → after: `L5532-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5532-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5532-L5554) · [Before (L4837-L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4837-L4840)

```diff
-         return OW;
- 
-         function PW() {
-           ++OW === iW.length && (NW < OW && (iW.length = NW), OW = 0, NW = 0)
+       }(CC.test, DC, PC)), new KC(DC.doc, CC.unquoted, lC, oC, CC.caseSensitive ? void 0 : CC => CC.toLowerCase(), PC)
+     }
+     class BC extends jC {
+       constructor(CC) {
+         super(CC)
+       }
+       nextMatch(CC, DC, lC) {
+         let oC = SC(this.spec, CC, lC, CC.doc.length).nextOverlapping();
+         if (oC.done) {
+           let lC = Math.min(CC.doc.length, DC + this.spec.unquoted.length);
+           oC = SC(this.spec, CC, 0, lC).nextOverlapping()
+         }
+         return oC.done || oC.value.from == DC && oC.value.to == lC ? null : oC.value
+       }
+       prevMatchInRange(CC, DC, lC) {
+         for (let oC = lC;;) {
+ ... (7 more added lines; see GitHub link above)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4843-L4866` → after: `L5557-L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5557-L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5557-L5569) · [Before (L4843-L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4843-L4866)

```diff
- 
-       function wP(WW) {
-         const iW = [],
-           OW = [],
-           mW = PW(250),
-           EW = PW(500),
-           NW = PW(2e3);
-         return function(OW, mW, EW) {
-           const NW = {
-             fileName: OW,
-             callback: mW,
-             unchangedPolls: 0,
-             mtime: mP(WW, OW)
-           };
-           return iW.push(NW), ZW(NW, EW), {
-             close: () => {
- ... (8 more removed lines; see GitHub link above)
+       prevMatch(CC, DC, lC) {
+         let oC = this.prevMatchInRange(CC, 0, DC);
+         return oC || (oC = this.prevMatchInRange(CC, Math.max(0, lC - this.spec.unquoted.length), CC.doc.length)), !oC || oC.from == DC && oC.to == lC ? null : oC
+       }
+       getReplacement(CC) {
+         return this.spec.unquote(this.spec.replace)
+       }
+       matchAll(CC, DC) {
+         let lC = SC(this.spec, CC, 0, CC.doc.length),
+           oC = [];
+         for (; !lC.next().done;) {
+           if (oC.length >= DC) return null;
+           oC.push(lC.value)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4868-L4870` → after: `L5571-L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5571-L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5571-L5631) · [Before (L4868-L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4868-L4870)

```diff
- 
-         function LW(WW, iW) {
-           iW.pollIndex = wW(iW, iW.pollingInterval, iW.pollIndex, PP[iW.pollingInterval]), iW.length ? lW(iW.pollingInterval) : (sm.assert(0 === iW.pollIndex), iW.pollScheduled = !1)
+         return oC
+       }
+       highlight(CC, DC, lC, oC) {
+         let aC = SC(this.spec, CC, Math.max(0, DC - this.spec.unquoted.length), Math.min(lC + this.spec.unquoted.length, CC.doc.length));
+         for (; !aC.next().done;) oC(aC.value.from, aC.value.to)
+       }
+     }
+ 
+     function sC(CC, DC, lC, oC) {
+       let PC;
+       var AC;
+       return CC.wholeWord && (AC = DC.charCategorizer(DC.selection.main.head), PC = (CC, DC, lC) => !lC[0].length || (AC(ZC(lC.input, lC.index)) != aC.i.Word || AC(UC(lC.input, lC.index)) != aC.i.Word) && (AC(UC(lC.input, lC.index + lC[0].length)) != aC.i.Word || AC(ZC(lC.input,  … [truncated]
+         return (oC, aC, PC) => (!lC || lC(oC, aC, PC)) && CC(PC[0], DC, oC, aC)
+       }(CC.test, DC, PC)), new bC(DC.doc, CC.search, {
+         ignoreCase: !CC.caseSensitive,
+         test: PC
+ ... (45 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4872-L4874` → after: `L5633-L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5633-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5633-L5663) · [Before (L4872-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4872-L4874)

```diff
- 
-         function cW(WW, iW) {
-           wW(OW, 250, 0, OW.length), LW(0, iW), !iW.pollScheduled && OW.length && lW(250)
+         return oC
+       }
+       highlight(CC, DC, lC, oC) {
+         let aC = sC(this.spec, CC, Math.max(0, DC - 250), Math.min(lC + 250, CC.doc.length));
+         for (; !aC.next().done;) oC(aC.value.from, aC.value.to)
+       }
+     }
+     const dC = aC.D.define(),
+       MC = aC.D.define(),
+       IC = aC.G.define({
+         create: CC => new eC(GC(CC).create(), null),
+         update(CC, DC) {
+           for (let lC of DC.effects) lC.is(dC) ? CC = new eC(lC.value.create(), CC.panel) : lC.is(MC) && (CC = new eC(CC.query, lC.value ? fC : null));
+           return CC
+         },
+         provide: CC => oC.hb.from(CC, (CC => CC.panel))
+ ... (15 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4876-L4881` → after: `L5665-L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5665-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5665-L5667) · [Before (L4876-L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4876-L4881)

```diff
- 
-         function wW(iW, mW, EW, NW) {
-           return cP(WW, iW, EW, NW, (function(WW, EW, NW) {
-             NW ? (WW.unchangedPolls = 0, iW !== OW && (iW[EW] = void 0, PW = WW, OW.push(PW), xW(250))) : WW.unchangedPolls !== LP[mW] ? WW.unchangedPolls++ : iW === OW ? (WW.unchangedPolls = 1, iW[EW] = void 0, ZW(WW, 250)) : 2e3 !== mW && (WW.unchangedPolls++, iW[EW] = void 0,  … [truncated]
-             var PW
-           }))
+         update(CC) {
+           let DC = CC.state.field(IC);
+           (DC != CC.startState.field(IC) || CC.docChanged || CC.selectionSet || CC.viewportChanged) && (this.Pl = this.highlight(DC))
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4883-L4891` → after: `L5669-L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5669-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5669-L5687) · [Before (L4883-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4883-L4891)

```diff
- 
-         function tW(WW) {
-           switch (WW) {
-             case 250:
-               return mW;
-             case 500:
-               return EW;
-             case 2e3:
-               return NW
+         highlight(CC) {
+           let {
+             query: DC,
+             panel: lC
+           } = CC;
+           if (!lC || !DC.spec.valid) return oC.d.none;
+           let {
+             view: PC
+           } = this, AC = new aC.w;
+           for (let oC = 0, aC = PC.xDC, KC = aC.length; oC < KC; oC++) {
+             let {
+               from: CC,
+               to: lC
+             } = aC[oC];
+             for (; oC < KC - 1 && lC > aC[oC + 1].from - 500;) lC = aC[++oC].to;
+             DC.highlight(PC.state, CC, lC, ((CC, DC) => {
+ ... (3 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4895-L4905` → after: `L5695-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5695-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5695-L5698) · [Before (L4895-L4905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4895-L4905)

```diff
-         function ZW(WW, iW) {
-           tW(iW).push(WW), xW(iW)
-         }
- 
-         function xW(WW) {
-           tW(WW).pollScheduled || lW(WW)
-         }
- 
-         function lW(iW) {
-           tW(iW).pollScheduled = WW.setTimeout(250 === iW ? cW : LW, iW, 250 === iW ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", tW(iW))
-         }
+     function JC(CC) {
+       return DC => {
+         let lC = DC.state.field(IC, !1);
+         return lC && lC.query.spec.valid ? CC(DC, lC) : YC(DC)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4908-L4922` → after: `L5795-L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5795-L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5795-L5960) · [Before (L4908-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4908-L4922)

```diff
-       function tP(WW, iW, OW, mW) {
-         const EW = Qi(),
-           NW = mW ? new Map : void 0,
-           PW = new Map,
-           LW = Wm(iW);
-         return function(iW, mW, cW, wW) {
-           const tW = LW(iW);
-           1 === EW.add(tW, mW).length && NW && NW.set(tW, OW(iW) || OP);
-           const ZW = RP(tW) || ".",
-             xW = PW.get(ZW) || function(iW, mW, cW) {
-               const wW = WW(iW, 1, ((WW, mW) => {
-                 if (!PO(mW)) return;
-                 const PW = mL(mW, iW),
-                   cW = LW(PW),
-                   wW = PW && EW.get(cW);
+     function fC(CC) {
+       return CC.state.facet(wC).createPanel(CC)
+     }
+ 
+     function GC(CC, DC) {
+       var lC, oC, aC, PC, AC;
+       let KC = CC.selection.main,
+         LC = KC.empty || KC.to > KC.from + 100 ? "" : CC.sliceDoc(KC.from, KC.to);
+       if (DC && !LC) return DC;
+       let vC = CC.facet(wC);
+       return new uC({
+         search: (null !== (lC = null === DC || void 0 === DC ? void 0 : DC.literal) && void 0 !== lC ? lC : vC.literal) ? LC : LC.replace(/\n/g, "\\n"),
+         caseSensitive: null !== (oC = null === DC || void 0 === DC ? void 0 : DC.caseSensitive) && void 0 !== oC ? oC : vC.caseSensitive,
+         literal: null !== (aC = null === DC || void 0 === DC ? void 0 : DC.literal) && void 0 !== aC ? aC : vC.literal,
+         regexp: null !== (PC = null === DC || void 0 === DC ? void 0 : DC.regexp) && void 0 !== PC ? PC : vC.regexp,
+         wholeWord: null !== (AC = null === DC || void 0 === DC ? void 0 : DC.wholeWord) && void 0 !== AC ? AC : vC.wholeWord
+ ... (150 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4924-L4930` → after: `L5962-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5962-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5962-L5963) · [Before (L4924-L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4924-L4930)

```diff
-                   let iW, mW = 1;
-                   if (NW) {
-                     const EW = NW.get(cW);
-                     if ("change" === WW && (iW = OW(PW) || OP, iW.getTime() === EW.getTime())) return;
-                     iW || (iW = OW(PW) || OP), NW.set(cW, iW), EW === OP ? mW = 0 : iW === OP && (mW = 2)
-                   }
-                   for (const WW of wW) WW(PW, mW, iW)
+                   let DC = CC.wordAt(LC.value.from);
+                   if (!DC || DC.from != LC.value.from || DC.to != LC.value.to) continue
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4932-L4937` → after: `L5965-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5965-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5965-L5968) · [Before (L4932-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4932-L4937)

```diff
-               }), !1, 500, cW);
-               return wW.referenceCount = 0, PW.set(mW, wW), wW
-             }(RP(iW) || ".", ZW, wW);
-           return xW.referenceCount++, {
-             close: () => {
-               1 === xW.referenceCount ? (xW.close(), PW.delete(ZW)) : xW.referenceCount--, EW.remove(tW, mW)
+                 return LC.value
+               }
+               if (AC) return null;
+               LC = new KC(CC.doc, DC, 0, Math.max(0, oC[oC.length - 1].from - 1)), AC = !0
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4939-L4941` → after: `L5970-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5970-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5970-L5981) · [Before (L4939-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4939-L4941)

```diff
-           }
-         }
-       }
+           }(DC, AC);
+           return !!LC && (lC(DC.update({
+             selection: DC.selection.addRange(aC.j.range(LC.from, LC.to), !1),
+             effects: oC.j.scrollIntoView(LC.to)
+           })), !0)
+         },
+         preventDefault: !0
+       }];
+     class CD {
+       constructor(CC) {
+         this.view = CC;
+         let DC = this.query = CC.state.field(IC).query.spec;
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4943-L4956` → after: `L5983-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L5983-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L5983-L5989) · [Before (L4943-L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4943-L4956)

```diff
-       function ZP(WW, iW, OW, mW, EW) {
-         const NW = Wm(iW)(OW),
-           PW = WW.get(NW);
-         return PW ? PW.callbacks.push(mW) : WW.set(NW, {
-           watcher: EW(((iW, OW, mW) => {
-             var EW;
-             return null == (EW = WW.get(NW)) ? void 0 : EW.callbacks.slice().forEach((WW => WW(iW, OW, mW)))
-           })),
-           callbacks: [mW]
-         }), {
-           close: () => {
-             const iW = WW.get(NW);
-             iW && rO(iW.callbacks, mW) && !iW.callbacks.length && (WW.delete(NW), GI(iW))
-           }
+         function lC(CC, DC, lC) {
+           return (0, PC.b)("button", {
+             class: "cm-button",
+             name: CC,
+             onclick: DC,
+             type: "button"
+           }, lC)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4959-L4963` → after: `L6050-L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6050-L6051) · [Before (L4959-L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4959-L4963)

```diff
- 
-       function xP(WW, iW) {
-         const OW = WW.mtime.getTime(),
-           mW = iW.getTime();
-         return OW !== mW && (WW.mtime = iW, WW.callback(WW.fileName, lP(OW, mW), iW), !0)
+       keydown(CC) {
+         (0, oC.eb)(this.view, CC, "search-panel") ? CC.preventDefault(): 13 == CC.keyCode && CC.target == this.searchField ? (CC.preventDefault(), (CC.shiftKey ? VC : OC)(this.view)) : 13 == CC.keyCode && CC.target == this.replaceField && (CC.preventDefault(), WC(this.view))
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4965-L4967` → after: `L6053-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6053-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6053-L6055) · [Before (L4965-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4965-L4967)

```diff
- 
-       function lP(WW, iW) {
-         return 0 === WW ? 0 : 0 === iW ? 2 : 1
+       update(CC) {
+         for (let DC of CC.transactions)
+           for (let CC of DC.effects) CC.is(dC) && !CC.value.eq(this.query) && this.setQuery(CC.value)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4969-L4973` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6057-L6058) · [Before (L4969-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4969-L4973)

```diff
-       var AP = ["/node_modules/.", "/.git", "/.#"],
-         bP = tO;
- 
-       function jP(WW) {
-         return bP(WW)
+       setQuery(CC) {
+         this.query = CC, this.searchField.value = CC.search, this.replaceField.value = CC.replace, this.caseField.checked = CC.caseSensitive, this.reField.checked = CC.regexp, this.wordField.checked = CC.wholeWord
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4975-L4977` → after: `L6060-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6060-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6060-L6067) · [Before (L4975-L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4975-L4977)

```diff
- 
-       function UP(WW) {
-         bP = WW
+       mount() {
+         this.searchField.select()
+       }
+       get pos() {
+         return 80
+       }
+       get top() {
+         return this.view.state.facet(wC).top
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4980-L4997` → after: `L6071-L6075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6071-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6071-L6075) · [Before (L4980-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4980-L4997)

```diff
-       function kP(WW) {
-         let {
-           watchDirectory: iW,
-           useCaseSensitiveFileNames: OW,
-           getCurrentDirectory: mW,
-           getAccessibleSortedChildDirectories: EW,
-           fileSystemEntryExists: NW,
-           realpath: PW,
-           setTimeout: LW,
-           clearTimeout: cW
-         } = WW;
-         const tW = new Map,
-           ZW = Qi(),
-           xW = new Map;
-         let lW;
-         const AW = eO(!OW),
- ... (2 more removed lines; see GitHub link above)
+     function DD(CC, DC) {
+       return CC.state.phrase(DC)
+     }
+     const lD = 30,
+       oD = /[\s\.,:;?!]/;
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L4999-L5037` → after: `L6077-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6077-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6077-L6252) · [Before (L4999-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L4999-L5037)

```diff
-         function jW(WW, OW, mW, EW) {
-           const PW = bW(WW);
-           let AW = tW.get(PW);
-           AW ? AW.refCount++ : (AW = {
-             watcher: iW(WW, (iW => {
-               var mW;
-               SW(iW, OW) || ((null == OW ? void 0 : OW.synchronousWatchDirectory) ? ((null == (mW = tW.get(PW)) ? void 0 : mW.targetWatcher) || UW(WW, PW, iW), KW(WW, PW, OW)) : function(WW, iW, OW, mW) {
-                 const EW = tW.get(iW);
-                 if (EW && NW(WW, 1)) return void
-                 function(WW, iW, OW, mW) {
-                   const EW = xW.get(iW);
-                   EW ? EW.fileNames.push(OW) : xW.set(iW, {
-                     dirName: WW,
-                     options: mW,
-                     fileNames: [OW]
-                   });
- ... (23 more removed lines; see GitHub link above)
+     function aD(CC, DC) {
+       let {
+         from: lC,
+         to: aC
+       } = DC, PC = CC.state.doc.lineAt(lC), AC = CC.state.doc.lineAt(aC).to, KC = Math.max(PC.from, lC - lD), LC = Math.min(AC, aC + lD), vC = CC.state.sliceDoc(KC, LC);
+       if (KC != PC.from)
+         for (let oC = 0; oC < lD; oC++)
+           if (!oD.test(vC[oC + 1]) && oD.test(vC[oC])) {
+             vC = vC.slice(oC);
+             break
+           } if (LC != AC)
+         for (let oC = vC.length - 1; oC > vC.length - lD; oC--)
+           if (!oD.test(vC[oC - 1]) && oD.test(vC[oC])) {
+             vC = vC.slice(0, oC);
+             break
+           } return oC.j.announce.of(`${CC.state.phrase("current match")}. ${vC} ${CC.state.phrase("on line")} ${PC.number}.`)
+ ... (160 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5039-L5059` → after: `L6254-L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6254-L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6254-L6373) · [Before (L5039-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5039-L5059)

```diff
- 
-         function UW(WW, iW, OW, mW) {
-           var EW, NW;
-           let PW, LW;
-           PO(OW) ? PW = OW : LW = OW, ZW.forEach(((WW, OW) => {
-             if ((!LW || !0 !== LW.get(OW)) && (OW === iW || Em(iW, OW) && iW[OW.length] === JP))
-               if (LW)
-                 if (mW) {
-                   const WW = LW.get(OW);
-                   WW ? WW.push(...mW) : LW.set(OW, mW.slice())
-                 } else LW.set(OW, !0);
-             else WW.forEach((WW => {
-               let {
-                 callback: iW
-               } = WW;
-               return iW(PW)
- ... (5 more removed lines; see GitHub link above)
+       };
+     const QC = /Edge\/(\d+)/.exec(hC.userAgent),
+       rC = /MSIE \d/.test(hC.userAgent),
+       yC = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(hC.userAgent),
+       iC = !!(rC || yC || QC),
+       XC = !iC && /gecko\/(\d+)/i.test(hC.userAgent),
+       RC = !iC && /Chrome\/(\d+)/.exec(hC.userAgent),
+       EC = "webkitFontSmoothing" in kC.documentElement.style,
+       xC = !iC && /Apple Computer/.test(hC.vendor),
+       nC = xC && (/Mobile\/\w+/.test(hC.userAgent) || hC.maxTouchPoints > 2);
+     var wC = {
+       mac: nC || /Mac/.test(hC.platform),
+       windows: /Win/.test(hC.platform),
+       linux: /Linux|X11/.test(hC.platform),
+       ie: iC,
+       ie_version: rC ? kC.documentMode || 6 : yC ? +yC[1] : QC ? +QC[1] : 0,
+ ... (104 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5062-L5092` → after: `L6447-L6457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6447-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6447-L6457) · [Before (L5062-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5062-L5092)

```diff
-         function kW() {
-           var WW;
-           lW = void 0, jP(`sysLog:: onTimerToUpdateChildWatches:: ${xW.size}`);
-           const iW = WE(),
-             OW = new Map;
-           for (; !lW && xW.size;) {
-             const iW = xW.entries().next();
-             sm.assert(!iW.done);
-             const {
-               value: [mW, {
-                 dirName: EW,
-                 options: NW,
-                 fileNames: PW
-               }]
-             } = iW;
-             xW.delete(mW);
- ... (15 more removed lines; see GitHub link above)
+     function eC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         {
+           inclusiveStart: lC,
+           inclusiveEnd: oC
+         } = CC;
+       return null == lC && (lC = CC.inclusive), null == oC && (oC = CC.inclusive), {
+         start: null !== lC && void 0 !== lC ? lC : DC,
+         end: null !== oC && void 0 !== oC ? oC : DC
+       }
+     }
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5094-L5099` → after: `L6459-L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6459-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6459-L6479) · [Before (L5094-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5094-L5099)

```diff
-         function sW(WW) {
-           if (!WW) return;
-           const iW = WW.childWatches;
-           WW.childWatches = wW;
-           for (const OW of iW) OW.close(), sW(tW.get(bW(OW.dirName)))
-         }
+     function qC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         aC = lC.length - 1;
+       aC >= 0 && lC[aC] + oC >= CC ? lC[aC] = Math.max(lC[aC], DC) : lC.push(CC, DC)
+     }
+     IC.prototype.point = !0;
+     class tC extends oC.A {
+       constructor(CC, DC) {
+         super(), this.tagName = CC, this.attributes = DC
+       }
+       eq(CC) {
+         return CC == this || CC instanceof tC && this.tagName == CC.tagName && SC(this.attributes, CC.attributes)
+       }
+       static create(CC) {
+         return new tC(CC.tagName, CC.attributes || jC)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5101-L5103` → after: `L6481-L6484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6481-L6484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6481-L6484) · [Before (L5101-L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5101-L5103)

```diff
-         function MW(WW) {
-           (null == WW ? void 0 : WW.targetWatcher) && (WW.targetWatcher.close(), WW.targetWatcher = void 0)
-         }
+     function FC(CC) {
+       let DC;
+       return DC = 11 == CC.nodeType ? CC.getSelection ? CC : CC.ownerDocument : CC, DC.getSelection()
+     }
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5105-L5115` → after: `L6486-L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6486-L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6486-L6488) · [Before (L5105-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5105-L5115)

```diff
-         function KW(WW, iW, OW) {
-           const mW = tW.get(iW);
-           if (!mW) return !1;
-           const LW = EL(PW(WW));
-           let cW, ZW;
-           return 0 === AW(LW, WW) ? cW = lm(NW(WW, 1) ? fW(EW(WW), (iW => {
-             const mW = mL(iW, WW);
-             return SW(mW, OW) || 0 !== AW(mW, EL(PW(mW))) ? void 0 : mW
-           })) : wW, mW.childWatches, ((WW, iW) => AW(WW, iW.dirName)), (function(WW) {
-             xW(jW(WW, OW))
-           }), mY, xW) : mW.targetWatcher && 0 === AW(LW, mW.targetWatcher.dirName) ? (cW = !1, sm.assert(mW.childWatches === wW)) : (MW(mW), mW.targetWatcher = jW(LW, OW, void 0, WW), mW.childWatches.forEach(mY), cW = !0), mW.childWatches = ZW || wW, cW;
+     function JC(CC, DC) {
+       return !!DC && (CC == DC || CC.contains(1 != DC.nodeType ? DC.parentNode : DC))
+     }
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5117-L5120` → after: `L6490-L6604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6490-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6490-L6604) · [Before (L5117-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5117-L5120)

```diff
-           function xW(WW) {
-             (ZW || (ZW = [])).push(WW)
-           }
-         }
+     function OC(CC, DC) {
+       if (!DC.anchorNode) return !1;
+       try {
+         return JC(CC, DC.anchorNode)
+       } catch (lC) {
+         return !1
+       }
+     }
+ 
+     function VC(CC) {
+       return 3 == CC.nodeType ? oD(CC, 0, CC.nodeValue.length).getClientRects() : 1 == CC.nodeType ? CC.getClientRects() : []
+     }
+ 
+     function HC(CC, DC, lC, oC) {
+       return !!lC && (fC(CC, DC, lC, oC, -1) || fC(CC, DC, lC, oC, 1))
+     }
+ ... (99 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5122-L5125` → after: `L6606-L6669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6606-L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6606-L6669) · [Before (L5122-L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5122-L5125)

```diff
-         function SW(WW, iW) {
-           return IW(AP, (iW => function(WW, iW) {
-             return !!WW.includes(iW) || !OW && bW(WW).includes(iW)
-           }(WW, iW))) || MP(WW, iW, OW, mW)
+     function lD(CC) {
+       if (CC.setActive) return CC.setActive();
+       if (DD) return CC.focus(DD);
+       let DC = [];
+       for (let lC = CC; lC && (DC.push(lC, lC.scrollTop, lC.scrollLeft), lC != lC.ownerDocument); lC = lC.parentNode);
+       if (CC.focus(null == DD ? {
+           get preventScroll() {
+             return DD = {
+               preventScroll: !0
+             }, !0
+           }
+         } : void 0), !DD) {
+         DD = !1;
+         for (let CC = 0; CC < DC.length;) {
+           let lC = DC[CC++],
+             oC = DC[CC++],
+ ... (48 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5128` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6672) · [Before (L5128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5128)

```diff
-       var sP = (WW => (WW[WW.File = 0] = "File", WW[WW.Directory = 1] = "Directory", WW))(sP || {});
+     }
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5130-L5131` → after: `L6674-L6686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6674-L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6674-L6686) · [Before (L5130-L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5130-L5131)

```diff
-       function MP(WW, iW, OW, mW) {
-         return ((null == iW ? void 0 : iW.excludeDirectories) || (null == iW ? void 0 : iW.excludeFiles)) && (of(WW, null == iW ? void 0 : iW.excludeFiles, OW, mW()) || of(WW, null == iW ? void 0 : iW.excludeDirectories, OW, mW()))
+     function KD(CC, DC) {
+       for (let lC = CC, oC = DC;;) {
+         if (3 == lC.nodeType && oC < lC.nodeValue.length) return {
+           node: lC,
+           offset: oC
+         };
+         if (1 == lC.nodeType && oC < lC.childNodes.length) {
+           if ("false" == lC.contentEditable) return null;
+           lC = lC.childNodes[oC], oC = 0
+         } else {
+           if (!lC.parentNode || mC(lC)) return null;
+           oC = WC(lC) + 1, lC = lC.parentNode
+         }
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5133-L5138` → after: `L6688-L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6688-L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6688-L6746) · [Before (L5133-L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5133-L5138)

```diff
- 
-       function KP(WW, iW, OW, mW, EW) {
-         return (NW, PW) => {
-           if ("rename" === NW) {
-             const NW = PW ? EL(WL(WW, PW)) : WW;
-             PW && MP(NW, OW, mW, EW) || iW(NW)
+     }
+     wC.safari && wC.safari_version >= 26 && (DD = !1);
+     class LD {
+       constructor(CC, DC) {
+         let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this.node = CC, this.offset = DC, this.precise = lC
+       }
+       static before(CC, DC) {
+         return new LD(CC.parentNode, WC(CC), DC)
+       }
+       static after(CC, DC) {
+         return new LD(CC.parentNode, WC(CC) + 1, DC)
+       }
+     }
+     var vD = function(CC) {
+       return CC[CC.LTR = 0] = "LTR", CC[CC.RTL = 1] = "RTL", CC
+ ... (43 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5143-L5183` → after: `L6754-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6754-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6754-L6763) · [Before (L5143-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5143-L5183)

```diff
-       function SP(WW) {
-         let {
-           pollingWatchFileWorker: iW,
-           getModifiedTime: OW,
-           setTimeout: mW,
-           clearTimeout: EW,
-           fsWatchWorker: NW,
-           fileSystemEntryExists: PW,
-           useCaseSensitiveFileNames: LW,
-           getCurrentDirectory: cW,
-           fsSupportsRecursiveFsWatch: wW,
-           getAccessibleSortedChildDirectories: tW,
-           realpath: ZW,
-           tscWatchFile: xW,
-           useNonPollingWatchers: lW,
-           tscWatchDirectory: AW,
- ... (25 more removed lines; see GitHub link above)
+     function ED(CC, DC) {
+       if (CC.length != DC.length) return !1;
+       for (let lC = 0; lC < CC.length; lC++) {
+         let oC = CC[lC],
+           aC = DC[lC];
+         if (oC.from != aC.from || oC.to != aC.to || oC.direction != aC.direction || !ED(oC.inner, aC.inner)) return !1
+       }
+       return !0
+     }
+     const xD = [];
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5185-L5205` → after: `L6765-L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6765-L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6765-L6789) · [Before (L5185-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5185-L5205)

```diff
-         function JW(WW, iW, mW, EW) {
-           EW = function(WW, iW) {
-             if (WW && void 0 !== WW.watchFile) return WW;
-             switch (xW) {
-               case "PriorityPollingInterval":
-                 return {
-                   watchFile: 1
-                 };
-               case "DynamicPriorityPolling":
-                 return {
-                   watchFile: 2
-                 };
-               case "UseFsEvents":
-                 return nW(4, 1, WW);
-               case "UseFsEventsWithFallbackDynamicPolling":
-                 return nW(4, 2, WW);
- ... (5 more removed lines; see GitHub link above)
+     function nD(CC, DC, lC, oC, aC, PC, AC) {
+       let KC = oC % 2 ? 2 : 1;
+       if (oC % 2 == aC % 2)
+         for (let LC = DC, vC = 0; LC < lC;) {
+           let DC = !0,
+             bC = !1;
+           if (vC == PC.length || LC < PC[vC].from) {
+             let CC = xD[LC];
+             CC != KC && (DC = !1, bC = 16 == CC)
+           }
+           let cC = DC || 1 != KC ? null : [],
+             hC = DC ? oC : oC + 1,
+             kC = LC;
+           CC: for (;;)
+             if (vC < PC.length && kC == PC[vC].from) {
+               if (bC) break CC;
+ ... (9 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5208-L5222` → after: `L6808-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6808-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6808-L6826) · [Before (L5208-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5208-L5222)

```diff
-           }(EW, lW);
-           const NW = sm.checkDefined(EW.watchFile);
-           switch (NW) {
-             case 0:
-               return oW(WW, iW, 250, void 0);
-             case 1:
-               return oW(WW, iW, mW, void 0);
-             case 2:
-               return hW()(WW, iW, mW, void 0);
-             case 3:
-               return HW()(WW, iW, void 0, void 0);
-             case 4:
-               return dW(WW, 0, function(WW, iW, OW) {
-                 return (mW, EW, NW) => {
-                   "rename" === mW ? (NW || (NW = OW(WW) || OP), iW(WW, NW !== OP ? 0 : 2, NW)) : iW(WW, 1, NW)
+             let cC = lC || 1 != KC ? null : [],
+               hC = lC ? oC : oC + 1,
+               kC = LC;
+             CC: for (;;)
+               if (vC && kC == PC[vC - 1].to) {
+                 if (bC) break CC;
+                 let QC = PC[--vC];
+                 if (!lC)
+                   for (let CC = QC.from, lC = vC;;) {
+                     if (CC == DC) break CC;
+                     if (!lC || PC[lC - 1].to != CC) {
+                       if (xD[CC - 1] == KC) break CC;
+                       break
+                     }
+                     CC = PC[--lC].from
+                   }
+ ... (3 more added lines; see GitHub link above)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5224-L5228` → after: `L6828-L6891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6828-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6828-L6891) · [Before (L5224-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5224-L5228)

```diff
-               }(WW, iW, OW), !1, mW, RI(EW));
-             case 5:
-               return YW || (YW = tP(dW, LW, OW, jW)), YW(WW, iW, mW, RI(EW));
-             default:
-               sm.assertNever(NW)
+                 kC = QC.from
+               } else {
+                 if (kC == DC || (lC ? xD[kC - 1] != KC : xD[kC - 1] == KC)) break;
+                 kC--
+               } cC ? nD(CC, kC, LC, oC + 1, aC, cC, AC) : kC < LC && AC.push(new RD(kC, LC, hC)), LC = kC
+           }
+     }
+ 
+     function wD(CC, DC, lC, oC, aC, PC, AC) {
+       let KC = DC % 2 ? 2 : 1;
+       ! function(CC, DC, lC, oC, aC) {
+         for (let PC = 0; PC <= oC.length; PC++) {
+           let AC = PC ? oC[PC - 1].to : DC,
+             KC = PC < oC.length ? oC[PC].from : lC,
+             LC = PC ? 256 : aC;
+           for (let DC = AC, lC = LC, oC = LC; DC < KC; DC++) {
+ ... (48 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5231-L5236` → after: `L6894-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R6894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L6894-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L6894-L7072) · [Before (L5231-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5231-L5236)

```diff
- 
-         function hW() {
-           return KW || (KW = wP({
-             getModifiedTime: OW,
-             setTimeout: mW
-           }))
+       }(CC, aC, PC, oC, KC),
+       function(CC, DC, lC, oC) {
+         for (let aC = 0, PC = oC; aC <= lC.length; aC++) {
+           let AC = aC ? lC[aC - 1].to : CC,
+             KC = aC < lC.length ? lC[aC].from : DC;
+           for (let LC = AC; LC < KC;) {
+             let AC = xD[LC];
+             if (256 == AC) {
+               let AC = LC + 1;
+               for (;;)
+                 if (AC == KC) {
+                   if (aC == lC.length) break;
+                   AC = lC[aC++].to, KC = aC < lC.length ? lC[aC].from : DC
+                 } else {
+                   if (256 != xD[AC]) break;
+                   AC++
+ ... (163 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5239-L5247` → after: `L7087-L7106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7087-L7106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7087-L7106) · [Before (L5239-L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5239-L5247)

```diff
-         function HW() {
-           return SW || (SW = function(WW) {
-             const iW = [];
-             let OW, mW = 0;
-             return function(OW, mW) {
-               const EW = {
-                 fileName: OW,
-                 callback: mW,
-                 mtime: mP(WW, OW)
+     function Pl(CC, DC) {
+       let lC = CC.state.facet(al);
+       if (!lC.length) return lC;
+       let aC = lC.map((DC => DC instanceof Function ? DC(CC) : DC)),
+         PC = [];
+       return oC.z.spans(aC, DC.from, DC.to, {
+         point() {},
+         span(CC, lC, oC, aC) {
+           let AC = CC - DC.from,
+             KC = lC - DC.from,
+             LC = PC;
+           for (let PC = oC.length - 1; PC >= 0; PC--, aC--) {
+             let CC, lC = oC[PC].spec.bidiIsolate;
+             if (null == lC && (lC = sD(DC.text, AC, KC)), aC > 0 && LC.length && (CC = LC[LC.length - 1]).to == AC && CC.direction == lC) CC.to = KC, LC = CC.inner;
+             else {
+               let CC = {
+ ... (4 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5249-L5261` → after: `L7108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7108) · [Before (L5249-L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5249-L5261)

```diff
-               return iW.push(EW), NW(), {
-                 close: () => {
-                   EW.isClosed = !0, QO(iW, EW)
-                 }
-               }
-             };
- 
-             function EW() {
-               OW = void 0, mW = cP(WW, iW, mW, PP[250]), NW()
-             }
- 
-             function NW() {
-               iW.length && !OW && (OW = WW.setTimeout(EW, 2e3, "pollQueue"))
+               LC.push(CC), LC = CC.inner
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5277-L5308` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7116-L7147) · [Before (L5277-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5277-L5308)

```diff
-         function uW(WW, iW, OW, mW) {
-           sm.assert(!OW);
-           const EW = function(WW) {
-               if (WW && void 0 !== WW.watchDirectory) return WW;
-               switch (AW) {
-                 case "RecursiveDirectoryUsingFsWatchFile":
-                   return {
-                     watchDirectory: 1
-                   };
-                 case "RecursiveDirectoryUsingDynamicPriorityPolling":
-                   return {
-                     watchDirectory: 2
-                   };
-                 default:
-                   const iW = null == WW ? void 0 : WW.fallbackPolling;
-                   return {
- ... (16 more removed lines; see GitHub link above)
+     function Kl(CC) {
+       let DC = 0,
+         lC = 0,
+         oC = 0,
+         aC = 0;
+       for (let PC of CC.state.facet(Al)) {
+         let AC = PC(CC);
+         AC && (null != AC.left && (DC = Math.max(DC, AC.left)), null != AC.right && (lC = Math.max(lC, AC.right)), null != AC.top && (oC = Math.max(oC, AC.top)), null != AC.bottom && (aC = Math.max(aC, AC.bottom)))
+       }
+       return {
+         left: DC,
+         right: lC,
+         top: oC,
+         bottom: aC
+       }
+     }
+ ... (16 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5311-L5339` → after: `L7150-L7173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7150-L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7150-L7173) · [Before (L5311-L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5311-L5339)

```diff
- 
-         function oW(WW, OW, mW, EW) {
-           return ZP(kW, LW, WW, OW, (OW => iW(WW, OW, mW, EW)))
-         }
- 
-         function dW(WW, iW, mW, EW, cW, wW) {
-           return ZP(EW ? MW : sW, LW, WW, mW, (mW => function(WW, iW, mW, EW, LW, cW) {
-             let wW, tW;
-             bW && (wW = WW.substring(WW.lastIndexOf(JP)), tW = wW.slice(JP.length));
-             let ZW = PW(WW, iW) ? lW() : sW();
-             return {
-               close: () => {
-                 ZW && (ZW.close(), ZW = void 0)
-               }
-             };
- 
- ... (13 more removed lines; see GitHub link above)
+         return CC.splice(DC, 0, lC), CC
+       }
+       static extendWithRanges(CC, DC) {
+         if (0 == DC.length) return CC;
+         let lC = [];
+         for (let oC = 0, aC = 0, PC = 0;;) {
+           let AC = oC < CC.length ? CC[oC].fromB : 1e9,
+             KC = aC < DC.length ? DC[aC] : 1e9,
+             LC = Math.min(AC, KC);
+           if (1e9 == LC) break;
+           let vC = LC + PC,
+             bC = LC,
+             cC = vC;
+           for (;;)
+             if (aC < DC.length && DC[aC] <= bC) {
+               let lC = DC[aC + 1];
+ ... (8 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5341-L5370` → after: `L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7175) · [Before (L5341-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5341-L5370)

```diff
-             }
- 
-             function AW(iW, EW) {
-               let NW;
-               if (EW && RO(EW, "~") && (NW = EW, EW = EW.slice(0, EW.length - 1)), "rename" !== iW || EW && EW !== tW && !RO(EW, wW)) NW && mW(iW, NW), mW(iW, EW);
-               else {
-                 const PW = OW(WW) || OP;
-                 NW && mW(iW, NW, PW), mW(iW, EW, PW), bW ? xW(PW === OP ? sW : lW) : PW === OP && xW(sW)
-               }
-             }
- 
-             function kW() {
-               return JW(WW, function(WW) {
-                 return (iW, OW, mW) => WW(1 === OW ? "change" : "rename", "", mW)
-               }(mW), LW, cW)
-             }
- ... (14 more removed lines; see GitHub link above)
+             } lC.push(new vl(vC, cC, LC, bC))
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5373-L5376` → after: `L7179-L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7179-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7179-L7185) · [Before (L5373-L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5373-L5376)

```diff
- 
-       function YP(WW) {
-         const iW = WW.writeFile;
-         WW.writeFile = (OW, mW, EW) => zM(OW, mW, !!EW, ((OW, mW, EW) => iW.call(WW, OW, mW, EW)), (iW => WW.createDirectory(iW)), (iW => WW.directoryExists(iW)))
+     }
+     class bl {
+       constructor(CC, DC, lC) {
+         this.view = CC, this.state = DC, this.transactions = lC, this.flags = 0, this.startState = CC.state, this.changes = oC.ChangeSet.empty(this.startState.doc.length);
+         for (let oC of lC) this.changes = this.changes.compose(oC.changes);
+         let aC = [];
+         this.changes.iterChangedRanges(((CC, DC, lC, oC) => aC.push(new vl(CC, DC, lC, oC)))), this.changedRanges = aC
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5378-L5750` → after: `L7187-L7188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7187-L7188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7187-L7188) · [Before (L5378-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5378-L5750)

```diff
-       var yP = (() => {
-         let WW;
-         return km() && (WW = function() {
-           const WW = /^native |^\([^)]+\)$|^(?:internal[\\/]|[\w\s]+(?:\.js)?$)/,
-             iW = OW(53603),
-             EW = OW(53605),
-             NW = OW(53609);
-           let PW, LW;
-           try {
-             PW = OW(53613)
-           } catch {
-             PW = void 0
-           }
-           let cW = "./profile.cpuprofile";
-           const wW = "darwin" === process.platform,
-             tW = "linux" === process.platform || wW,
- ... (357 more removed lines; see GitHub link above)
+       static create(CC, DC, lC) {
+         return new bl(CC, DC, lC)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5752-L5790` → after: `L7190-L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7190-L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7190-L7191) · [Before (L5752-L5790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5752-L5790)

```diff
-       yP && yP.getEnvironmentVariable && (! function(WW) {
-         if (!WW.getEnvironmentVariable) return;
-         const iW = function(WW, iW) {
-           const mW = OW("TSC_WATCH_POLLINGINTERVAL");
-           return !!mW && (EW("Low"), EW("Medium"), EW("High"), !0);
- 
-           function EW(WW) {
-             iW[WW] = mW[WW] || iW[WW]
-           }
-         }(0, iP);
- 
-         function OW(iW) {
-           let OW;
-           return mW("Low"), mW("Medium"), mW("High"), OW;
- 
-           function mW(mW) {
- ... (23 more removed lines; see GitHub link above)
+       get viewportChanged() {
+         return (4 & this.flags) > 0
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5792-L5794` → after: `L7193-L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7193-L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7193-L7194) · [Before (L5792-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5792-L5794)

```diff
- 
-       function oP(WW) {
-         return BP(WW) < 0
+       get viewportMoved() {
+         return (8 & this.flags) > 0
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5796-L5798` → after: `L7196-L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7196-L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7196-L7197) · [Before (L5796-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5796-L5798)

```diff
- 
-       function dP(WW) {
-         return BP(WW) > 0
+       get heightChanged() {
+         return (2 & this.flags) > 0
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5800-L5803` → after: `L7199-L7200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7199-L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7199-L7200) · [Before (L5800-L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5800-L5803)

```diff
- 
-       function eP(WW) {
-         const iW = BP(WW);
-         return iW > 0 && iW === WW.length
+       get geometryChanged() {
+         return this.docChanged || (18 & this.flags) > 0
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5805-L5807` → after: `L7202-L7203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7202-L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7202-L7203) · [Before (L5805-L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5805-L5807)

```diff
- 
-       function vP(WW) {
-         return 0 !== BP(WW)
+       get focusChanged() {
+         return (1 & this.flags) > 0
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5809-L5811` → after: `L7205-L7206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7205-L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7205-L7206) · [Before (L5809-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5809-L5811)

```diff
- 
-       function gP(WW) {
-         return /^\.\.?(?:$|[\\/])/.test(WW)
+       get docChanged() {
+         return !this.changes.empty
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5813-L5815` → after: `L7208-L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7208-L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7208-L7209) · [Before (L5813-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5813-L5815)

```diff
- 
-       function DP(WW) {
-         return !vP(WW) && !gP(WW)
+       get selectionSet() {
+         return this.transactions.some((CC => CC.selection))
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5817-L5819` → after: `L7211-L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7211-L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7211-L7212) · [Before (L5817-L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5817-L5819)

```diff
- 
-       function VP(WW) {
-         return GP(WW).includes(".")
+       get empty() {
+         return 0 == this.flags && 0 == this.transactions.length
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5821-L5823` → after: `L7214-L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7214-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7214-L7219) · [Before (L5821-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5821-L5823)

```diff
- 
-       function pP(WW, iW) {
-         return WW.length > iW.length && RO(WW, iW)
+     }
+     const cl = [];
+     class hl {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.dom = CC, this.length = DC, this.flags = lC, this.parent = null, CC.cmTile = this
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5825-L5828` → after: `L7221-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7221-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7221-L7227) · [Before (L5825-L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5825-L5828)

```diff
- 
-       function fP(WW, iW) {
-         for (const OW of iW)
-           if (pP(WW, OW)) return !0;
+       get breakAfter() {
+         return 1 & this.flags
+       }
+       get children() {
+         return cl
+       }
+       isWidget() {
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5831-L5833` → after: `L7230-L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7230-L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7230-L7231) · [Before (L5831-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5831-L5833)

```diff
- 
-       function CP(WW) {
-         return WW.length > 0 && uP(WW.charCodeAt(WW.length - 1))
+       get isHidden() {
+         return !1
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5835-L5837` → after: `L7233-L7234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7233-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7233-L7234) · [Before (L5835-L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5835-L5837)

```diff
- 
-       function XP(WW) {
-         return WW >= 97 && WW <= 122 || WW >= 65 && WW <= 90
+       isComposite() {
+         return !1
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5839-L5879` → after: `L7236-L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7236-L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7236-L7237) · [Before (L5839-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5839-L5879)

```diff
- 
-       function BP(WW) {
-         if (!WW) return 0;
-         const iW = WW.charCodeAt(0);
-         if (47 === iW || 92 === iW) {
-           if (WW.charCodeAt(1) !== iW) return 1;
-           const OW = WW.indexOf(47 === iW ? JP : hP, 2);
-           return OW < 0 ? WW.length : OW + 1
-         }
-         if (XP(iW) && 58 === WW.charCodeAt(1)) {
-           const iW = WW.charCodeAt(2);
-           if (47 === iW || 92 === iW) return 3;
-           if (2 === WW.length) return 2
-         }
-         const OW = WW.indexOf(HP);
-         if (-1 !== OW) {
- ... (25 more removed lines; see GitHub link above)
+       isLine() {
+         return !1
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5881-L5884` → after: `L7239-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7239-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7239-L7240) · [Before (L5881-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5881-L5884)

```diff
- 
-       function qP(WW) {
-         const iW = BP(WW);
-         return iW < 0 ? ~iW : iW
+       isText() {
+         return !1
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5886-L5889` → after: `L7242-L7243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7242-L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7242-L7243) · [Before (L5886-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5886-L5889)

```diff
- 
-       function RP(WW) {
-         const iW = qP(WW = FP(WW));
-         return iW === WW.length ? WW : (WW = cL(WW)).slice(0, Math.max(iW, WW.lastIndexOf(JP)))
+       isBlock() {
+         return !1
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5891-L5896` → after: `L7245-L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7245-L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7245-L7246) · [Before (L5891-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5891-L5896)

```diff
- 
-       function GP(WW, iW, OW) {
-         if (qP(WW = FP(WW)) === WW.length) return "";
-         const mW = (WW = cL(WW)).slice(Math.max(qP(WW), WW.lastIndexOf(JP) + 1)),
-           EW = void 0 !== iW && void 0 !== OW ? aP(mW, iW, OW) : void 0;
-         return EW ? mW.slice(0, mW.length - EW.length) : mW
+       get domAttrs() {
+         return null
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5898-L5902` → after: `L7248-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7248-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7248-L7261) · [Before (L5898-L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5898-L5902)

```diff
- 
-       function IP(WW, iW, OW) {
-         if (Em(iW, ".") || (iW = "." + iW), WW.length >= iW.length && 46 === WW.charCodeAt(WW.length - iW.length)) {
-           const mW = WW.slice(WW.length - iW.length);
-           if (OW(mW, iW)) return mW
+       sync(CC) {
+         if (this.flags |= 2, 4 & this.flags) {
+           this.flags &= -5;
+           let CC = this.domAttrs;
+           CC && function(CC, DC) {
+             for (let lC = CC.attributes.length - 1; lC >= 0; lC--) {
+               let oC = CC.attributes[lC].name;
+               null == DC[oC] && CC.removeAttribute(oC)
+             }
+             for (let lC in DC) {
+               let oC = DC[lC];
+               "style" == lC ? CC.style.cssText = oC : CC.getAttribute(lC) != oC && CC.setAttribute(lC, oC)
+             }
+           }(this.dom, CC)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5905-L5925` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7264-L7265) · [Before (L5905-L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5905-L5925)

```diff
- 
-       function aP(WW, iW, OW) {
-         if (iW) return function(WW, iW, OW) {
-           if ("string" === typeof iW) return IP(WW, iW, OW) || "";
-           for (const mW of iW) {
-             const iW = IP(WW, mW, OW);
-             if (iW) return iW
-           }
-           return ""
-         }(cL(WW), iW, OW ? YO : yO);
-         const mW = GP(WW),
-           EW = mW.lastIndexOf(".");
-         return EW >= 0 ? mW.substring(EW) : ""
-       }
- 
-       function rP(WW) {
- ... (5 more removed lines; see GitHub link above)
+       toString() {
+         return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5927-L5930` → after: `L7267-L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7267-L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7267-L7268) · [Before (L5927-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5927-L5930)

```diff
- 
-       function zP(WW, iW) {
-         if (0 === WW.length) return "";
-         return (WW[0] && wL(WW[0])) + WW.slice(1, iW).join(JP)
+       destroy() {
+         this.parent = null
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5932-L5934` → after: `L7270-L7271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7270-L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7270-L7271) · [Before (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5932-L5934)

```diff
- 
-       function FP(WW) {
-         return WW.includes("\\") ? WW.replace(nP, JP) : WW
+       setDOM(CC) {
+         this.dom = CC, CC.cmTile = this
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5936-L5953` → after: `L7273-L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7273-L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7273-L7274) · [Before (L5936-L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5936-L5953)

```diff
- 
-       function QP(WW) {
-         if (!IW(WW)) return [];
-         const iW = [WW[0]];
-         for (let OW = 1; OW < WW.length; OW++) {
-           const mW = WW[OW];
-           if (mW && "." !== mW) {
-             if (".." === mW)
-               if (iW.length > 1) {
-                 if (".." !== iW[iW.length - 1]) {
-                   iW.pop();
-                   continue
-                 }
-               } else if (iW[0]) continue;
-             iW.push(mW)
-           }
- ... (2 more removed lines; see GitHub link above)
+       get posAtStart() {
+         return this.parent ? this.parent.posBefore(this) : 0
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5955-L5960` → after: `L7276-L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7276-L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7276-L7277) · [Before (L5955-L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5955-L5960)

```diff
- 
-       function WL(WW) {
-         WW && (WW = FP(WW));
-         for (var iW = arguments.length, OW = new Array(iW > 1 ? iW - 1 : 0), mW = 1; mW < iW; mW++) OW[mW - 1] = arguments[mW];
-         for (let EW of OW) EW && (EW = FP(EW), WW = WW && 0 === qP(EW) ? wL(WW) + EW : EW);
-         return WW
+       get posAtEnd() {
+         return this.posAtStart + this.length
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5962-L5965` → after: `L7279-L7285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7279-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7279-L7285) · [Before (L5962-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5962-L5965)

```diff
- 
-       function iL(WW) {
-         for (var iW = arguments.length, OW = new Array(iW > 1 ? iW - 1 : 0), mW = 1; mW < iW; mW++) OW[mW - 1] = arguments[mW];
-         return EL(IW(OW) ? WL(WW, ...OW) : FP(WW))
+       posBefore(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
+         for (let lC of this.children) {
+           if (lC == CC) return DC;
+           DC += lC.length + lC.breakAfter
+         }
+         throw new RangeError("Invalid child in posBefore")
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5967-L5969` → after: `L7287-L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7287-L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7287-L7288) · [Before (L5967-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5967-L5969)

```diff
- 
-       function OL(WW, iW) {
-         return QP(rP(WW, iW))
+       posAfter(CC) {
+         return this.posBefore(CC) + CC.length
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L5971-L6002` → after: `L7290-L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7290-L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7290-L7291) · [Before (L5971-L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L5971-L6002)

```diff
- 
-       function mL(WW, iW) {
-         let OW = qP(WW);
-         0 === OW && iW ? OW = qP(WW = WL(iW, WW)) : WW = FP(WW);
-         const mW = NL(WW);
-         if (void 0 !== mW) return mW.length > OW ? cL(mW) : mW;
-         const EW = WW.length,
-           NW = WW.substring(0, OW);
-         let PW, LW = OW,
-           cW = LW,
-           wW = LW,
-           tW = 0 !== OW;
-         for (; LW < EW;) {
-           cW = LW;
-           let iW = WW.charCodeAt(LW);
-           for (; 47 === iW && LW + 1 < EW;) LW++, iW = WW.charCodeAt(LW);
- ... (16 more removed lines; see GitHub link above)
+       covers(CC) {
+         return !0
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6004-L6007` → after: `L7293-L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7293-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7293-L7294) · [Before (L6004-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6004-L6007)

```diff
- 
-       function EL(WW) {
-         let iW = NL(WW = FP(WW));
-         return void 0 !== iW ? iW : (iW = mL(WW, ""), iW && CP(WW) ? wL(iW) : iW)
+       coordsIn(CC, DC) {
+         return null
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6009-L6013` → after: `L7296-L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7296-L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7296-L7299) · [Before (L6009-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6009-L6013)

```diff
- 
-       function NL(WW) {
-         if (!lL.test(WW)) return WW;
-         let iW = WW.replace(/\/\.\//g, "/");
-         return iW.startsWith("./") && (iW = iW.slice(2)), iW === WW || (WW = iW, lL.test(WW)) ? void 0 : WW
+       domPosFor(CC, DC) {
+         let lC = WC(this.dom),
+           oC = this.length ? CC > 0 : DC > 0;
+         return new LD(this.parent.dom, lC + (oC ? 1 : 0), 0 == CC || CC == this.length)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6015-L6018` → after: `L7301-L7302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7301-L7302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7301-L7302) · [Before (L6015-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6015-L6018)

```diff
- 
-       function PL(WW, iW) {
-         return 0 === (OW = OL(WW, iW)).length ? "" : OW.slice(1).join(JP);
-         var OW
+       markDirty(CC) {
+         this.flags &= -3, CC && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6020-L6022` → after: `L7304-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7304-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7304-L7305) · [Before (L6020-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6020-L6022)

```diff
- 
-       function LL(WW, iW, OW) {
-         return OW(dP(WW) ? EL(WW) : mL(WW, iW))
+       get overrideDOMText() {
+         return null
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6024-L6026` → after: `L7307-L7310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7307-L7310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7307-L7310) · [Before (L6024-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6024-L6026)

```diff
- 
-       function cL(WW) {
-         return CP(WW) ? WW.substr(0, WW.length - 1) : WW
+       get root() {
+         for (let CC = this; CC; CC = CC.parent)
+           if (CC instanceof rl) return CC;
+         return null
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6028-L6030` → after: `L7312-L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7312-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7312-L7313) · [Before (L6028-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6028-L6030)

```diff
- 
-       function wL(WW) {
-         return CP(WW) ? WW : WW + JP
+       static get(CC) {
+         return CC.cmTile
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6032-L6034` → after: `L7315-L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7315-L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7315-L7318) · [Before (L6032-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6032-L6034)

```diff
- 
-       function tL(WW) {
-         return vP(WW) || gP(WW) ? WW : "./" + WW
+     }
+     class kl extends hl {
+       constructor(CC) {
+         super(CC, 0), this._children = []
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6036-L6039` → after: `L7320-L7321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7320-L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7320-L7321) · [Before (L6036-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6036-L6039)

```diff
- 
-       function ZL(WW, iW, OW, mW) {
-         const EW = void 0 !== OW && void 0 !== mW ? aP(WW, OW, mW) : aP(WW);
-         return EW ? WW.slice(0, WW.length - EW.length) + (Em(iW, ".") ? iW : "." + iW) : WW
+       isComposite() {
+         return !0
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6041-L6044` → after: `L7323-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7323-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7323-L7324) · [Before (L6041-L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6041-L6044)

```diff
- 
-       function xL(WW, iW) {
-         const OW = zD(WW);
-         return OW ? WW.slice(0, WW.length - OW.length) + (Em(iW, ".") ? iW : "." + iW) : ZL(WW, iW)
+       get children() {
+         return this._children
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6046-L6066` → after: `L7326-L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7326-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7326-L7327) · [Before (L6046-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6046-L6066)

```diff
-       var lL = /\/\/|(?:^|\/)\.\.?(?:$|\/)/;
- 
-       function AL(WW, iW, OW) {
-         if (WW === iW) return 0;
-         if (void 0 === WW) return -1;
-         if (void 0 === iW) return 1;
-         const mW = WW.substring(0, qP(WW)),
-           EW = iW.substring(0, qP(iW)),
-           NW = uO(mW, EW);
-         if (0 !== NW) return NW;
-         const PW = WW.substring(mW.length),
-           LW = iW.substring(EW.length);
-         if (!lL.test(PW) && !lL.test(LW)) return OW(PW, LW);
-         const cW = QP(rP(WW)),
-           wW = QP(rP(iW)),
-           tW = Math.min(cW.length, wW.length);
- ... (5 more removed lines; see GitHub link above)
+       get lastChild() {
+         return this.children.length ? this.children[this.children.length - 1] : null
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6068-L6070` → after: `L7329-L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7329-L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7329-L7330) · [Before (L6068-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6068-L6070)

```diff
- 
-       function bL(WW, iW) {
-         return AL(WW, iW, dO)
+       append(CC) {
+         this.children.push(CC), CC.parent = this
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6072-L6074` → after: `L7332-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7332-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7332-L7361) · [Before (L6072-L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6072-L6074)

```diff
- 
-       function jL(WW, iW) {
-         return AL(WW, iW, uO)
+       sync(CC) {
+         if (2 & this.flags) return;
+         super.sync(CC);
+         let DC, lC = this.dom,
+           oC = null,
+           aC = (null === CC || void 0 === CC ? void 0 : CC.node) == lC ? CC : null,
+           PC = 0;
+         for (let AC of this.children) {
+           if (AC.sync(CC), PC += AC.length + AC.breakAfter, DC = oC ? oC.nextSibling : lC.firstChild, aC && DC != AC.dom && (aC.written = !0), AC.dom.parentNode == lC)
+             for (; DC && DC != AC.dom;) DC = Ql(DC);
+           else lC.insertBefore(AC.dom, DC);
+           oC = AC.dom
+         }
+         for (DC = oC ? oC.nextSibling : lC.firstChild, aC && DC && (aC.written = !0); DC;) DC = Ql(DC);
+         this.length = PC
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6076-L6078` → after: `L7363-L7364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7363-L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7363-L7364) · [Before (L6076-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6076-L6078)

```diff
- 
-       function UL(WW, iW, OW, mW) {
-         return "string" === typeof OW ? (WW = WL(OW, WW), iW = WL(OW, iW)) : "boolean" === typeof OW && (mW = OW), AL(WW, iW, eO(mW))
+       isBlock() {
+         return !0
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6080-L6089` → after: `L7366-L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7366-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7366-L7371) · [Before (L6080-L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6080-L6089)

```diff
- 
-       function kL(WW, iW, OW, mW) {
-         if ("string" === typeof OW ? (WW = WL(OW, WW), iW = WL(OW, iW)) : "boolean" === typeof OW && (mW = OW), void 0 === WW || void 0 === iW) return !1;
-         if (WW === iW) return !0;
-         const EW = QP(rP(WW)),
-           NW = QP(rP(iW));
-         if (NW.length < EW.length) return !1;
-         const PW = mW ? YO : yO;
-         for (let LW = 0; LW < EW.length; LW++) {
-           if (!(0 === LW ? YO : PW)(EW[LW], NW[LW])) return !1
+       nearest(CC) {
+         for (;;) {
+           if (!CC) return null;
+           let DC = hl.get(CC);
+           if (DC && this.owns(DC)) return DC;
+           CC = CC.parentNode
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6093-L6097` → after: `L7374-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7374-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7374-L7388) · [Before (L6093-L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6093-L6097)

```diff
- 
-       function sL(WW, iW, OW) {
-         const mW = OW(WW),
-           EW = OW(iW);
-         return Em(mW, EW + "/") || Em(mW, EW + "\\")
+       blockTiles(CC) {
+         for (let DC = [], lC = this, oC = 0, aC = 0;;)
+           if (oC == lC.children.length) {
+             if (!DC.length) return;
+             lC = lC.parent, lC.breakAfter && aC++, oC = DC.pop()
+           } else {
+             let PC = lC.children[oC++];
+             if (PC instanceof yl) DC.push(oC), lC = PC, oC = 0;
+             else {
+               let DC = aC + PC.length,
+                 lC = CC(PC, aC);
+               if (void 0 !== lC) return lC;
+               aC = DC + PC.breakAfter
+             }
+           }
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6099-L6105` → after: `L7390-L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7390-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7390-L7407) · [Before (L6099-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6099-L6105)

```diff
- 
-       function ML(WW, iW, OW, mW) {
-         const EW = QP(rP(WW)),
-           NW = QP(rP(iW));
-         let PW;
-         for (PW = 0; PW < EW.length && PW < NW.length; PW++) {
-           if (!(0 === PW ? YO : OW)(mW(EW[PW]), mW(NW[PW]))) break
+       resolveBlock(CC, DC) {
+         let lC, oC, aC = -1,
+           PC = -1;
+         if (this.blockTiles(((AC, KC) => {
+             let LC = KC + AC.length;
+             if (CC >= KC && CC <= LC) {
+               if (AC.isWidget() && DC >= -1 && DC <= 1) {
+                 if (32 & AC.flags) return !0;
+                 16 & AC.flags && (lC = void 0)
+               }(KC < CC || CC == LC && (DC < -1 ? AC.length : AC.covers(1))) && (!lC || !AC.isWidget() && lC.isWidget()) && (lC = AC, aC = CC - KC), (LC > CC || CC == KC && (DC > 1 ? AC.length : AC.covers(-1))) && (!oC || !AC.isWidget() && oC.isWidget()) && (oC = AC, PC = CC - KC … [truncated]
+             }
+           })), !lC && !oC) throw new Error("No tile at position " + CC);
+         return lC && DC < 0 || !oC ? {
+           tile: lC,
+           offset: aC
+         } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6113-L6116` → after: `L7410-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7410-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7410-L7413) · [Before (L6113-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6113-L6116)

```diff
- 
-       function KL(WW, iW, OW) {
-         sm.assert(qP(WW) > 0 === qP(iW) > 0, "Paths must either both be absolute or both be relative");
-         return zP(ML(WW, iW, "boolean" === typeof OW && OW ? YO : yO, "function" === typeof OW ? OW : AO))
+     }
+     class yl extends kl {
+       constructor(CC, DC) {
+         super(CC), this.wrapper = DC
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6118-L6120` → after: `L7415-L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7415-L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7415-L7416) · [Before (L6118-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6118-L6120)

```diff
- 
-       function SL(WW, iW, OW) {
-         return dP(WW) ? yL(iW, WW, iW, OW, !1) : WW
+       isBlock() {
+         return !0
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6122-L6124` → after: `L7418-L7419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7418-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7418-L7419) · [Before (L6122-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6122-L6124)

```diff
- 
-       function YL(WW, iW, OW) {
-         return tL(KL(RP(WW), iW, OW))
+       covers(CC) {
+         return !!this.children.length && (CC < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6126-L6134` → after: `L7421-L7422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7421-L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7421-L7422) · [Before (L6126-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6126-L6134)

```diff
- 
-       function yL(WW, iW, OW, mW, EW) {
-         const NW = ML(iL(OW, WW), iL(OW, iW), yO, mW),
-           PW = NW[0];
-         if (EW && dP(PW)) {
-           const WW = PW.charAt(0) === JP ? "file://" : "file:///";
-           NW[0] = WW + PW
-         }
-         return zP(NW)
+       get domAttrs() {
+         return this.wrapper.attributes
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6136-L6144` → after: `L7424-L7426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7424-L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7424-L7426) · [Before (L6136-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6136-L6144)

```diff
- 
-       function TL(WW, iW) {
-         for (;;) {
-           const OW = iW(WW);
-           if (void 0 !== OW) return OW;
-           const mW = RP(WW);
-           if (mW === WW) return;
-           WW = mW
-         }
+       static of (CC, DC) {
+         let lC = new yl(DC || document.createElement(CC.tagName), CC);
+         return DC || (lC.flags |= 4), lC
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6146-L6148` → after: `L7428-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7428-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7428-L7431) · [Before (L6146-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6146-L6148)

```diff
- 
-       function JL(WW) {
-         return RO(WW, "/node_modules")
+     }
+     class il extends kl {
+       constructor(CC, DC) {
+         super(CC), this.attrs = DC
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6150-L6160` → after: `L7433-L7434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7433-L7434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7433-L7434) · [Before (L6150-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6150-L6160)

```diff
- 
-       function hL(WW, iW, OW, mW, EW, NW, PW) {
-         return {
-           code: WW,
-           category: iW,
-           key: OW,
-           message: mW,
-           reportsUnnecessary: EW,
-           elidedInCompatabilityPyramid: NW,
-           reportsDeprecated: PW
-         }
+       isLine() {
+         return !0
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L6162-L8287` → after: `L7436-L7438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7436-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7436-L7438) · [Before (L6162-L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L6162-L8287)

```diff
-       var HL = {
-         Unterminated_string_literal: hL(1002, 1, "Unterminated_string_literal_1002", "Unterminated string literal."),
-         Identifier_expected: hL(1003, 1, "Identifier_expected_1003", "Identifier expected."),
-         _0_expected: hL(1005, 1, "_0_expected_1005", "'{0}' expected."),
-         A_file_cannot_have_a_reference_to_itself: hL(1006, 1, "A_file_cannot_have_a_reference_to_itself_1006", "A file cannot have a reference to itself."),
-         The_parser_expected_to_find_a_1_to_match_the_0_token_here: hL(1007, 1, "The_parser_expected_to_find_a_1_to_match_the_0_token_here_1007", "The parser expected to find a '{1}' to match the '{0}' token here."),
-         Trailing_comma_not_allowed: hL(1009, 1, "Trailing_comma_not_allowed_1009", "Trailing comma not allowed."),
-         Asterisk_Slash_expected: hL(1010, 1, "Asterisk_Slash_expected_1010", "'*/' expected."),
-         An_element_access_expression_should_take_an_argument: hL(1011, 1, "An_element_access_expression_should_take_an_argument_1011", "An element access expression should take an argument."),
-         Unexpected_token: hL(1012, 1, "Unexpected_token_1012", "Unexpected token."),
-         A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma: hL(1013, 1, "A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma_1013", "A rest parameter or binding pattern may not have a trailing comma."),
-         A_rest_parameter_must_be_last_in_a_parameter_list: hL(1014, 1, "A_rest_parameter_must_be_last_in_a_parameter_list_1014", "A rest parameter must be last in a parameter list."),
-         Parameter_cannot_have_question_mark_and_initializer: hL(1015, 1, "Parameter_cannot_have_question_mark_and_initializer_1015", "Parameter cannot have question mark and initializer."),
-         A_required_parameter_cannot_follow_an_optional_parameter: hL(1016, 1, "A_required_parameter_cannot_follow_an_optional_parameter_1016", "A required parameter cannot follow an optional parameter."),
-         An_index_signature_cannot_have_a_rest_parameter: hL(1017, 1, "An_index_signature_cannot_have_a_rest_parameter_1017", "An index signature cannot have a rest parameter."),
-         An_index_signature_parameter_cannot_have_an_accessibility_modifier: hL(1018, 1, "An_index_signature_parameter_cannot_have_an_accessibility_modifier_1018", "An index signature parameter cannot have an accessibility modifier."),
- ... (2110 more removed lines; see GitHub link above)
+       static start(CC, DC, lC) {
+         let oC = new il(DC || document.createElement("div"), CC);
+         return DC && lC || (oC.flags |= 4), oC
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8289-L8475` → after: `L7440-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7440-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7440-L7483) · [Before (L8289-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8289-L8475)

```diff
- 
-       function uL(WW) {
-         return 32 === WW || nL(WW)
-       }
-       var oL = {
-           abstract: 128,
-           accessor: 129,
-           any: 133,
-           as: 130,
-           asserts: 131,
-           assert: 132,
-           bigint: 163,
-           boolean: 136,
-           break: 83,
-           case: 84,
-           catch: 85,
- ... (171 more removed lines; see GitHub link above)
+       get domAttrs() {
+         return this.attrs
+       }
+       resolveInline(CC, DC, lC) {
+         let oC = null,
+           aC = -1,
+           PC = null,
+           AC = -1;
+         ! function CC(KC, LC) {
+           for (let vC = 0, bC = 0; vC < KC.children.length && bC <= LC; vC++) {
+             let cC = KC.children[vC],
+               hC = bC + cC.length;
+             hC >= LC && (cC.isComposite() ? CC(cC, LC - bC) : (!PC || PC.isHidden && (DC > 0 || lC && Xl(PC, cC))) && (hC > LC || 32 & cC.flags) ? (PC = cC, AC = LC - bC) : (bC < LC || 16 & cC.flags && !cC.isHidden) && (oC = cC, aC = LC - bC)), bC = hC
+           }
+         }(this, CC);
+         let KC = (DC < 0 ? oC : PC) || oC || PC;
+ ... (28 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8477` → after: `L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7485) · [Before (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8477)

```diff
-         return !1
+         return new LD(this.dom, 0)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8480-L8481` → after: `L7489-L7496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7489-L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7489-L7496) · [Before (L8480-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8480-L8481)

```diff
-       function RL(WW, iW) {
-         return qL(WW, iW >= 2 ? pL : DL)
+     function Xl(CC, DC) {
+       let lC = CC.coordsIn(0, 1),
+         oC = DC.coordsIn(0, 1);
+       return lC && oC && oC.top < lC.bottom
+     }
+     class Rl extends kl {
+       constructor(CC, DC) {
+         super(CC), this.mark = DC
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8483-L8488` → after: `L7498-L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7498-L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7498-L7499) · [Before (L8483-L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8483-L8488)

```diff
- 
-       function GL(WW) {
-         const iW = [];
-         return WW.forEach(((WW, OW) => {
-           iW[WW] = OW
-         })), iW
+       get domAttrs() {
+         return this.mark.attrs
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8490-L8493` → after: `L7501-L7503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7501-L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7501-L7503) · [Before (L8490-L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8490-L8493)

```diff
-       var IL = GL(eL);
- 
-       function aL(WW) {
-         return IL[WW]
+       static of (CC, DC) {
+         let lC = new Rl(DC || document.createElement(CC.tagName), CC);
+         return DC || (lC.flags |= 4), lC
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8495-L8497` → after: `L7505-L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7505-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7505-L7508) · [Before (L8495-L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8495-L8497)

```diff
- 
-       function rL(WW) {
-         return eL.get(WW)
+     }
+     class El extends hl {
+       constructor(CC, DC) {
+         super(CC, DC.length), this.text = DC
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8499-L8502` → after: `L7510-L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7510-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7510-L7511) · [Before (L8499-L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8499-L8502)

```diff
-       var zL = GL(vL);
- 
-       function FL(WW) {
-         return zL[WW]
+       sync(CC) {
+         2 & this.flags || (super.sync(CC), this.dom.nodeValue != this.text && (CC && CC.node == this.dom && (CC.written = !0), this.dom.nodeValue = this.text))
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8504-L8506` → after: `L7513-L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7513-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7513-L7514) · [Before (L8504-L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8504-L8506)

```diff
- 
-       function QL(WW) {
-         return vL.get(WW)
+       isText() {
+         return !0
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8508-L8511` → after: `L7516-L7523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7516-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7516-L7523) · [Before (L8508-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8508-L8511)

```diff
- 
-       function Wc(WW) {
-         const iW = [];
-         let OW = 0,
+       toString() {
+         return JSON.stringify(this.text)
+       }
+       coordsIn(CC, DC) {
+         let lC = this.dom.nodeValue.length;
+         CC > lC && (CC = lC);
+         let oC = CC,
+           aC = CC,
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8513-L8525` → after: `L7525-L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7525-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7525-L7541) · [Before (L8513-L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8513-L8525)

```diff
-         for (; OW < WW.length;) {
-           const EW = WW.charCodeAt(OW);
-           switch (OW++, EW) {
-             case 13:
-               10 === WW.charCodeAt(OW) && OW++;
-             case 10:
-               iW.push(mW), mW = OW;
-               break;
-             default:
-               EW > 127 && tc(EW) && (iW.push(mW), mW = OW)
-           }
-         }
-         return iW.push(mW), iW
+         0 == CC && DC < 0 || CC == lC && DC >= 0 ? wC.chrome || wC.gecko || (CC ? (oC--, PC = 1) : aC < lC && (aC++, PC = -1)) : DC < 0 ? oC-- : aC < lC && aC++;
+         let AC = oD(this.dom, oC, aC).getClientRects();
+         if (!AC.length) return null;
+         let KC = AC[(PC ? PC < 0 : DC >= 0) ? 0 : AC.length - 1];
+         return wC.safari && !PC && 0 == KC.width && (KC = Array.prototype.find.call(AC, (CC => CC.width)) || KC), PC ? gC(KC, PC < 0) : KC || null
+       }
+       static of (CC, DC) {
+         let lC = new El(DC || document.createTextNode(CC), CC);
+         return DC || (lC.flags |= 2), lC
+       }
+     }
+     class xl extends hl {
+       constructor(CC, DC, lC, oC) {
+         super(CC, DC, oC), this.widget = lC
+       }
+       isWidget() {
+ ... (1 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8527-L8529` → after: `L7543-L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7543-L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7543-L7544) · [Before (L8527-L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8527-L8529)

```diff
- 
-       function ic(WW, iW, OW, mW) {
-         return WW.getPositionOfLineAndCharacter ? WW.getPositionOfLineAndCharacter(iW, OW, mW) : Oc(mc(WW), iW, OW, WW.text, mW)
+       get isHidden() {
+         return this.widget.isHidden
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8531-L8535` → after: `L7546-L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7546-L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7546-L7547) · [Before (L8531-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8531-L8535)

```diff
- 
-       function Oc(WW, iW, OW, mW, EW) {
-         (iW < 0 || iW >= WW.length) && (EW ? iW = iW < 0 ? 0 : iW >= WW.length ? WW.length - 1 : iW : sm.fail(`Bad line number. Line: ${iW}, lineStarts.length: ${WW.length} , line map is correct? ${void 0!==mW?Ei(WW,Wc(mW)):"unknown"}`));
-         const NW = WW[iW] + OW;
-         return EW ? NW > WW[iW + 1] ? WW[iW + 1] : "string" === typeof mW && NW > mW.length ? mW.length : NW : (iW < WW.length - 1 ? sm.assert(NW < WW[iW + 1]) : void 0 !== mW && sm.assert(NW <= mW.length), NW)
+       covers(CC) {
+         return !(48 & this.flags) && (this.flags & (CC < 0 ? 64 : 128)) > 0
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8537-L8539` → after: `L7549-L7550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7549-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7549-L7550) · [Before (L8537-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8537-L8539)

```diff
- 
-       function mc(WW) {
-         return WW.lineMap || (WW.lineMap = Wc(WW.text))
+       coordsIn(CC, DC) {
+         return this.coordsInWidget(CC, DC, !1)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8541-L8546` → after: `L7552-L7562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7552-L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7552-L7562) · [Before (L8541-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8541-L8546)

```diff
- 
-       function Ec(WW, iW) {
-         const OW = Nc(WW, iW);
-         return {
-           line: OW,
-           character: iW - WW[OW]
+       coordsInWidget(CC, DC, lC) {
+         let oC = this.widget.coordsAt(this.dom, CC, DC);
+         if (oC) return oC;
+         if (lC) return gC(this.dom.getBoundingClientRect(), this.length ? 0 == CC : DC <= 0);
+         {
+           let DC = this.dom.getClientRects(),
+             lC = null;
+           if (!DC.length) return null;
+           let oC = !!(16 & this.flags) || !(32 & this.flags) && CC > 0;
+           for (let aC = oC ? DC.length - 1 : 0; lC = DC[aC], !(CC > 0 ? 0 == aC : aC == DC.length - 1 || lC.top < lC.bottom); aC += oC ? -1 : 1);
+           return gC(lC, !oC)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8549-L8552` → after: `L7565-L7572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7565-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7565-L7572) · [Before (L8549-L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8549-L8552)

```diff
- 
-       function Nc(WW, iW, OW) {
-         let mW = Hi(WW, iW, AO, JO, OW);
-         return mW < 0 && (mW = ~mW - 1, sm.assert(-1 !== mW, "position cannot precede the beginning of the file")), mW
+       get overrideDOMText() {
+         if (!this.length) return oC.J.empty;
+         let {
+           root: CC
+         } = this;
+         if (!CC) return oC.J.empty;
+         let DC = this.posAtStart;
+         return CC.view.state.doc.slice(DC, DC + this.length)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8554-L8563` → after: `L7574-L7575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7574-L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7574-L7575) · [Before (L8554-L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8554-L8563)

```diff
- 
-       function Pc(WW, iW, OW) {
-         if (iW === OW) return 0;
-         const mW = mc(WW),
-           EW = Math.min(iW, OW),
-           NW = EW === OW,
-           PW = NW ? iW : OW,
-           LW = Nc(mW, EW),
-           cW = Nc(mW, PW, LW);
-         return NW ? LW - cW : cW - LW
+       destroy() {
+         super.destroy(), this.widget.destroy(this.dom)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8565-L8567` → after: `L7577-L7578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7577-L7578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7577-L7578) · [Before (L8565-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8565-L8567)

```diff
- 
-       function Lc(WW, iW) {
-         return Ec(mc(WW), iW)
+       static of (CC, DC, lC, oC, aC) {
+         return aC || (aC = CC.toDOM(DC), CC.editable || (aC.contentEditable = "false")), new xl(aC, lC, CC, oC)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8569-L8571` → after: `L7580-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7580-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7580-L7584) · [Before (L8569-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8569-L8571)

```diff
- 
-       function cc(WW) {
-         return wc(WW) || tc(WW)
+     }
+     class nl extends hl {
+       constructor(CC) {
+         let DC = document.createElement("img");
+         DC.className = "cm-widgetBuffer", DC.setAttribute("aria-hidden", "true"), super(DC, 0, CC)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8573-L8575` → after: `L7586-L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7586-L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7586-L7587) · [Before (L8573-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8573-L8575)

```diff
- 
-       function wc(WW) {
-         return 32 === WW || 9 === WW || 11 === WW || 12 === WW || 160 === WW || 133 === WW || 5760 === WW || WW >= 8192 && WW <= 8203 || 8239 === WW || 8287 === WW || 12288 === WW || 65279 === WW
+       get isHidden() {
+         return !0
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8577-L8579` → after: `L7589-L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7589-L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7589-L7590) · [Before (L8577-L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8577-L8579)

```diff
- 
-       function tc(WW) {
-         return 10 === WW || 13 === WW || 8232 === WW || 8233 === WW
+       get overrideDOMText() {
+         return oC.J.empty
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8581-L8583` → after: `L7592-L7593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7592-L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7592-L7593) · [Before (L8581-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8581-L8583)

```diff
- 
-       function Zc(WW) {
-         return WW >= 48 && WW <= 57
+       coordsIn(CC) {
+         return this.dom.getBoundingClientRect()
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8585-L8587` → after: `L7595-L7598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7595-L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7595-L7598) · [Before (L8585-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8585-L8587)

```diff
- 
-       function xc(WW) {
-         return Zc(WW) || WW >= 65 && WW <= 70 || WW >= 97 && WW <= 102
+     }
+     class wl {
+       constructor(CC) {
+         this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = CC
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8589-L8591` → after: `L7600-L7636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7600-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7600-L7636) · [Before (L8589-L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8589-L8591)

```diff
- 
-       function lc(WW) {
-         return WW >= 65 && WW <= 90 || WW >= 97 && WW <= 122
+       advance(CC, DC, lC) {
+         let {
+           tile: oC,
+           index: aC,
+           beforeBreak: PC,
+           parents: AC
+         } = this;
+         for (; CC || DC > 0;)
+           if (oC.isComposite())
+             if (PC) {
+               if (!CC) break;
+               lC && lC.break(), CC--, PC = !1
+             } else if (aC == oC.children.length) {
+           if (!CC && !AC.length) break;
+           lC && lC.leave(oC), PC = !!oC.breakAfter, ({
+             tile: oC,
+ ... (21 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8593-L8595` → after: `L7638-L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7638-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7638-L7639) · [Before (L8593-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8593-L8595)

```diff
- 
-       function Ac(WW) {
-         return lc(WW) || Zc(WW) || 95 === WW
+       get root() {
+         return this.parents.length ? this.parents[0].tile : this.tile
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8597-L8599` → after: `L7641-L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7641-L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7641-L7644) · [Before (L8597-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8597-L8599)

```diff
- 
-       function bc(WW) {
-         return WW >= 48 && WW <= 55
+     }
+     class ul {
+       constructor(CC, DC, lC, oC) {
+         this.from = CC, this.to = DC, this.wrapper = lC, this.rank = oC
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8601-L8621` → after: `L7646-L7649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7646-L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7646-L7649) · [Before (L8601-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8601-L8621)

```diff
- 
-       function jc(WW, iW) {
-         const OW = WW.charCodeAt(iW);
-         switch (OW) {
-           case 13:
-           case 10:
-           case 9:
-           case 11:
-           case 12:
-           case 32:
-           case 47:
-           case 60:
-           case 124:
-           case 61:
-           case 62:
-             return !0;
- ... (5 more removed lines; see GitHub link above)
+     }
+     class jl {
+       constructor(CC, DC, lC) {
+         this.cache = CC, this.root = DC, this.blockWrappers = lC, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8623-L8686` → after: `L7651-L7675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7651-L7675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7651-L7675) · [Before (L8623-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8623-L8686)

```diff
- 
-       function Uc(WW, iW, OW, mW, EW) {
-         if (mJ(iW)) return iW;
-         let NW = !1;
-         for (;;) {
-           const PW = WW.charCodeAt(iW);
-           switch (PW) {
-             case 13:
-               10 === WW.charCodeAt(iW + 1) && iW++;
-             case 10:
-               if (iW++, OW) return iW;
-               NW = !!EW;
-               continue;
-             case 9:
-             case 11:
-             case 12:
- ... (48 more removed lines; see GitHub link above)
+       addText(CC, DC, lC, oC) {
+         var aC;
+         this.flushBuffer();
+         let PC = this.ensureMarks(DC, lC),
+           AC = PC.lastChild;
+         if (AC && AC.isText() && !(8 & AC.flags) && AC.length + CC.length < 512) {
+           this.cache.reused.set(AC, 2), (PC.children[PC.children.length - 1] = new El(AC.dom, AC.text + CC)).parent = PC
+         } else PC.append(oC || El.of(CC, null === (aC = this.cache.find(El)) || void 0 === aC ? void 0 : aC.dom));
+         this.pos += CC.length, this.afterWidget = null
+       }
+       addComposition(CC, DC) {
+         let lC = this.curLine;
+         lC.dom != DC.line.dom && (lC.setDOM(this.cache.reused.has(DC.line) ? dl(DC.line.dom) : DC.line.dom), this.cache.reused.set(DC.line, 2));
+         let oC = lC;
+         for (let AC = DC.marks.length - 1; AC >= 0; AC--) {
+           let CC = DC.marks[AC],
+ ... (9 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8688` → after: `L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7677) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8688)

```diff
-           return iW
+           this.cache.reused.set(CC, 2)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8691-L8702` → after: `L7684-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7684-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7684-L7688) · [Before (L8691-L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8691-L8702)

```diff
-       var kc = 7;
- 
-       function sc(WW, iW) {
-         if (sm.assert(iW >= 0), 0 === iW || tc(WW.charCodeAt(iW - 1))) {
-           const OW = WW.charCodeAt(iW);
-           if (iW + kc < WW.length) {
-             for (let mW = 0; mW < kc; mW++)
-               if (WW.charCodeAt(iW + mW) !== OW) return !1;
-             return 61 === OW || 32 === WW.charCodeAt(iW + kc)
-           }
-         }
-         return !1
+       addInlineWidget(CC, DC, lC) {
+         let oC = this.afterWidget && 48 & CC.flags && (48 & this.afterWidget.flags) == (48 & CC.flags);
+         oC || this.flushBuffer();
+         let aC = this.ensureMarks(DC, lC);
+         oC || 16 & CC.flags || aC.append(this.getBuffer(1)), aC.append(CC), this.pos += CC.length, this.afterWidget = CC
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8704-L8717` → after: `L7690-L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7690-L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7690-L7691) · [Before (L8704-L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8704-L8717)

```diff
- 
-       function Mc(WW, iW, OW) {
-         OW && OW(HL.Merge_conflict_marker_encountered, iW, kc);
-         const mW = WW.charCodeAt(iW),
-           EW = WW.length;
-         if (60 === mW || 62 === mW)
-           for (; iW < EW && !tc(WW.charCodeAt(iW));) iW++;
-         else
-           for (sm.assert(124 === mW || 61 === mW); iW < EW;) {
-             const OW = WW.charCodeAt(iW);
-             if ((61 === OW || 62 === OW) && OW !== mW && sc(WW, iW)) break;
-             iW++
-           }
-         return iW
+       addMark(CC, DC, lC) {
+         this.flushBuffer(), this.ensureMarks(DC, lC).append(CC), this.pos += CC.length, this.afterWidget = null
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8719-L8722` → after: `L7693-L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7693-L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7693-L7694) · [Before (L8719-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8719-L8722)

```diff
-       var Kc = /^#!.*/;
- 
-       function Sc(WW, iW) {
-         return sm.assert(0 === iW), Kc.test(WW)
+       addBlockWidget(CC) {
+         this.getBlockPos().append(CC), this.pos += CC.length, this.lastBlock = CC, this.endLine()
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8724-L8726` → after: `L7696-L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7696-L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7696-L7697) · [Before (L8724-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8724-L8726)

```diff
- 
-       function Yc(WW, iW) {
-         return iW += Kc.exec(WW)[0].length
+       continueWidget(CC) {
+         (this.afterWidget || this.lastBlock).length += CC, this.pos += CC
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8728-L8736` → after: `L7699-L7726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7699-L7726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7699-L7726) · [Before (L8728-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8728-L8736)

```diff
- 
-       function yc(WW, iW, OW, mW, EW, NW, PW) {
-         let LW, cW, wW, tW, ZW = !1,
-           xW = mW,
-           lW = PW;
-         if (0 === OW) {
-           xW = !0;
-           const WW = dc(iW);
-           WW && (OW = WW.length)
+       addLineStart(CC, DC) {
+         var lC;
+         CC || (CC = Tl);
+         let oC = il.start(CC, DC || (null === (lC = this.cache.find(il)) || void 0 === lC ? void 0 : lC.dom), !!DC);
+         this.getBlockPos().append(this.lastBlock = this.curLine = oC)
+       }
+       addLine(CC) {
+         this.getBlockPos().append(CC), this.pos += CC.length, this.lastBlock = CC, this.endLine()
+       }
+       addBreak() {
+         this.lastBlock.flags |= 1, this.endLine(), this.pos++
+       }
+       addLineStartIfNotCovered(CC) {
+         this.blockPosCovered() || this.addLineStart(CC)
+       }
+       ensureLine(CC) {
+ ... (12 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8738-L8786` → after: `L7728-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7728-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7728-L7757) · [Before (L8738-L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8738-L8786)

```diff
-         WW: for (; OW >= 0 && OW < iW.length;) {
-           const PW = iW.charCodeAt(OW);
-           switch (PW) {
-             case 13:
-               10 === iW.charCodeAt(OW + 1) && OW++;
-             case 10:
-               if (OW++, mW) break WW;
-               xW = !0, ZW && (tW = !0);
-               continue;
-             case 9:
-             case 11:
-             case 12:
-             case 32:
-               OW++;
-               continue;
-             case 47:
- ... (33 more removed lines; see GitHub link above)
+         return oC
+       }
+       endLine() {
+         if (this.curLine) {
+           this.flushBuffer();
+           let CC = this.curLine.lastChild;
+           CC && Ul(this.curLine, !1) && ("BR" == CC.dom.nodeName || !CC.isWidget() || wC.ios && Ul(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(Il, 0, 32) || new xl(Il.toDOM(), 0, Il, 32)), this.curLine = this.afterWidget = null
+         }
+       }
+       updateBlockWrappers() {
+         this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
+         for (let CC = this.wrappers.length - 1; CC >= 0; CC--) this.wrappers[CC].to < this.pos && this.wrappers.splice(CC, 1);
+         for (let CC = this.blockWrappers; CC.value && CC.from <= this.pos; CC.next())
+           if (CC.to >= this.pos) {
+             let DC = new ul(CC.from, CC.to, CC.value, CC.rank),
+               lC = this.wrappers.length;
+ ... (14 more added lines; see GitHub link above)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8789` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7760) · [Before (L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8789)

```diff
-         return ZW && (lW = EW(LW, cW, wW, tW, NW, lW)), lW
+         return DC
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8791-L8793` → after: `L7762-L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7762-L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7762-L7764) · [Before (L8791-L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8791-L8793)

```diff
- 
-       function Tc(WW, iW, OW, mW) {
-         return yc(!1, WW, iW, !1, OW, mW)
+       blockPosCovered() {
+         let CC = this.lastBlock;
+         return null != CC && !CC.breakAfter && (!CC.isWidget() || (160 & CC.flags) > 0)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8795-L8797` → after: `L7766-L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7766-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7766-L7769) · [Before (L8795-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8795-L8797)

```diff
- 
-       function Jc(WW, iW, OW, mW) {
-         return yc(!1, WW, iW, !0, OW, mW)
+       getBuffer(CC) {
+         let DC = 2 | (CC < 0 ? 16 : 32),
+           lC = this.cache.find(nl, void 0, 1);
+         return lC && (lC.flags = DC), lC || new nl(DC)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8799-L8801` → after: `L7771-L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7771-L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7771-L7772) · [Before (L8799-L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8799-L8801)

```diff
- 
-       function hc(WW, iW, OW, mW, EW) {
-         return yc(!0, WW, iW, !1, OW, mW, EW)
+       flushBuffer() {
+         !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8803-L8805` → after: `L7774-L7777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7774-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7774-L7777) · [Before (L8803-L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8803-L8805)

```diff
- 
-       function Hc(WW, iW, OW, mW, EW) {
-         return yc(!0, WW, iW, !0, OW, mW, EW)
+     }
+     class Sl {
+       constructor(CC) {
+         this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = CC.iter()
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8807-L8815` → after: `L7779-L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7779-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7779-L7780) · [Before (L8807-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8807-L8815)

```diff
- 
-       function nc(WW, iW, OW, mW, EW) {
-         let NW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : [];
-         return NW.push({
-           kind: OW,
-           pos: WW,
-           end: iW,
-           hasTrailingNewLine: mW
-         }), NW
+       skip(CC) {
+         this.textOff + CC <= this.text.length ? this.textOff += CC : (this.skipCount += CC - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8817-L8819` → after: `L7782-L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7782-L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7782-L7820) · [Before (L8817-L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8817-L8819)

```diff
- 
-       function uc(WW, iW) {
-         return hc(WW, iW, nc, void 0, void 0)
+       next(CC) {
+         if (this.textOff == this.text.length) {
+           let {
+             value: DC,
+             lineBreak: lC,
+             done: oC
+           } = this.cursor.next(this.skipCount);
+           if (this.skipCount = 0, oC) throw new Error("Ran out of text content when drawing inline views");
+           this.text = DC;
+           let aC = this.textOff = Math.min(CC, DC.length);
+           return lC ? null : DC.slice(0, aC)
+         }
+         let DC = Math.min(this.text.length, this.textOff + CC),
+           lC = this.text.slice(this.textOff, DC);
+         return this.textOff = DC, lC
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8821-L8823` → after: `L7822-L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7822-L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7822-L7832) · [Before (L8821-L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8821-L8823)

```diff
- 
-       function oc(WW, iW) {
-         return Hc(WW, iW, nc, void 0, void 0)
+       findWidget(CC, DC, lC) {
+         let oC = this.buckets[0];
+         if (oC.length)
+           for (let aC = 0, PC = 0;; aC++) {
+             if (aC == oC.length) {
+               if (PC) return null;
+               PC = 1, aC = 0
+             }
+             let AC = oC[aC];
+             if (!this.reused.has(AC) && (0 == PC ? AC.widget.compare(CC) : AC.widget.constructor == CC.constructor && CC.updateDOM(AC.dom, this.view, AC.widget))) return oC.splice(aC, 1), aC < this.index[0] && this.index[0]--, AC.widget == CC && AC.length == DC && (497 & AC.flags … [truncated]
+           }
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8825-L8828` → after: `L7834-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7834-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7834-L7835) · [Before (L8825-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8825-L8828)

```diff
- 
-       function dc(WW) {
-         const iW = Kc.exec(WW);
-         if (iW) return iW[0]
+       reuse(CC) {
+         return this.reused.set(CC, 1), CC
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8830-L8832` → after: `L7837-L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7837-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7837-L7839) · [Before (L8830-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8830-L8832)

```diff
- 
-       function ec(WW, iW) {
-         return lc(WW) || 36 === WW || 95 === WW || WW > 127 && RL(WW, iW)
+       maybeReuse(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         if (!this.reused.has(CC)) return this.reused.set(CC, DC), CC.dom
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8834-L8838` → after: `L7841-L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7841-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7841-L7842) · [Before (L8834-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8834-L8838)

```diff
- 
-       function vc(WW, iW, OW) {
-         return Ac(WW) || 36 === WW || 1 === OW && (45 === WW || 58 === WW) || WW > 127 && function(WW, iW) {
-           return qL(WW, iW >= 2 ? fL : VL)
-         }(WW, iW)
+       clear() {
+         for (let CC = 0; CC < this.buckets.length; CC++) this.buckets[CC].length = this.index[CC] = 0
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8840-L8846` → after: `L7844-L7854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7844-L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7844-L7854) · [Before (L8840-L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8840-L8846)

```diff
- 
-       function gc(WW, iW, OW) {
-         let mW = Vc(WW, 0);
-         if (!ec(mW, iW)) return !1;
-         for (let EW = pc(mW); EW < WW.length; EW += pc(mW))
-           if (!vc(mW = Vc(WW, EW), iW, OW)) return !1;
-         return !0
+     }
+     class Zl {
+       constructor(CC, DC, lC, aC, PC) {
+         this.view = CC, this.Pl = aC, this.disallowBlockEffectsFor = PC, this.openWidget = !1, this.openMarks = 0, this.cache = new sl(CC), this.text = new Sl(CC.state.doc), this.builder = new jl(this.cache, new rl(CC, CC.contentDOM), oC.z.iter(lC)), this.cache.reused.set(DC, 2), … [truncated]
+           skip: (CC, DC, lC) => {
+             if (this.cache.add(CC), CC.isComposite()) return !1
+           },
+           enter: CC => this.cache.add(CC),
+           leave: () => {},
+           break: () => {}
+         }
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8848-L8882` → after: `L7856-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7856-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7856-L7875) · [Before (L8848-L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8848-L8882)

```diff
- 
-       function Dc(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           mW = arguments.length > 4 ? arguments[4] : void 0,
-           EW = arguments.length > 5 ? arguments[5] : void 0;
-         var NW, PW, LW, cW, wW, tW, ZW, lW, AW = arguments.length > 3 ? arguments[3] : void 0,
-           bW = 0,
-           jW = 0,
-           UW = 0;
-         FW(AW, EW, arguments.length > 6 ? arguments[6] : void 0);
-         var kW = {
-           getTokenFullStart: () => LW,
-           getStartPos: () => LW,
-           getTokenEnd: () => NW,
-           getTextPos: () => NW,
-           getToken: () => wW,
- ... (19 more removed lines; see GitHub link above)
+       run(CC, DC) {
+         let lC = DC && this.getCompositionContext(DC.text);
+         for (let oC = 0, aC = 0, PC = 0;;) {
+           let AC = PC < CC.length ? CC[PC++] : null,
+             KC = AC ? AC.fromA : this.old.root.length;
+           if (KC > oC) {
+             let CC = KC - oC;
+             this.preserve(CC, !PC, !AC), oC = KC, aC += CC
+           }
+           if (!AC) break;
+           DC && AC.fromA <= DC.range.fromA && AC.toA >= DC.range.toA ? (this.forward(AC.fromA, DC.range.fromA, DC.range.fromA < DC.range.toA ? 1 : -1), this.emit(aC, DC.range.fromB), this.cache.clear(), this.builder.addComposition(DC, lC), this.text.skip(DC.range.toB - DC.range.f … [truncated]
+         }
+         return this.builder.curLine && this.builder.endLine(), this.builder.root
+       }
+       preserve(CC, DC, lC) {
+         let oC = function(CC) {
+ ... (4 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8886-L8887` → after: `L7897-L7898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7897-L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7897-L7898) · [Before (L8886-L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8886-L8887)

```diff
-           reScanAsteriskEqualsToken: function() {
-             return sm.assert(67 === wW, "'reScanAsteriskEqualsToken' should only be called on a '*='"), NW = cW + 1, wW = 64
+           enter: CC => {
+             CC.isLine() ? this.builder.addLineStart(CC.attrs, this.cache.maybeReuse(CC)) : (this.cache.add(CC), CC instanceof Rl && oC.unshift(CC.mark)), this.openWidget = !1
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8889-L8902` → after: `L7900-L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7900-L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7900-L7919) · [Before (L8889-L8902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8889-L8902)

```diff
-           reScanSlashToken: function(iW) {
-             if (44 === wW || 69 === wW) {
-               const OW = cW + 1;
-               NW = OW;
-               let mW = !1,
-                 LW = !1,
-                 lW = !1;
-               for (;;) {
-                 const WW = SW(NW);
-                 if (-1 === WW || tc(WW)) {
-                   ZW |= 4;
-                   break
-                 }
-                 if (mW) mW = !1;
+           leave: CC => {
+             CC.isLine() ? oC.length && (oC.length = aC = 0) : CC instanceof Rl && (oC.shift(), aC = Math.min(aC, oC.length))
+           },
+           break: () => {
+             this.builder.addBreak(), this.openWidget = !1
+           }
+         }), this.text.skip(CC)
+       }
+       emit(CC, DC) {
+         let lC = null,
+           aC = this.builder,
+           PC = 0,
+           AC = oC.z.spans(this.Pl, CC, DC, {
+             point: (CC, DC, oC, AC, KC, LC) => {
+               if (oC instanceof IC) {
+                 if (this.disallowBlockEffectsFor[LC]) {
+ ... (4 more added lines; see GitHub link above)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L8904-L8907` → after: `L7921-L7947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7921-L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7921-L7947) · [Before (L8904-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L8904-L8907)

```diff
-                   if (47 === WW && !lW) break;
-                   91 === WW ? lW = !0 : 92 === WW ? mW = !0 : 93 === WW ? lW = !1 : lW || 40 !== WW || 63 !== SW(NW + 1) || 60 !== SW(NW + 2) || 61 === SW(NW + 3) || 33 === SW(NW + 3) || (LW = !0)
-                 }
-                 NW++
+                   let PC = oC.widget || (oC.block ? Ml.block : Ml.inline),
+                     LC = function(CC) {
+                       let DC = CC.isReplace ? (CC.startSide < 0 ? 64 : 0) | (CC.endSide > 0 ? 128 : 0) : CC.startSide > 0 ? 32 : 16;
+                       CC.block && (DC |= 256);
+                       return DC
+                     }(oC),
+                     vC = this.cache.findWidget(PC, DC - CC, LC) || xl.of(PC, this.view, DC - CC, LC);
+                   oC.block ? (oC.startSide > 0 && aC.addLineStartIfNotCovered(lC), aC.addBlockWidget(vC)) : (aC.ensureLine(lC), aC.addInlineWidget(vC, AC, KC))
+                 }
+                 lC = null
+               } else lC = function(CC, DC) {
+                 let lC = DC.spec.attributes,
+                   oC = DC.spec.class;
+                 if (!lC && !oC) return CC;
+                 CC || (CC = {
+                   class: "cm-line"
+ ... (11 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9456-L9571` → after: `L7950-L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7950-L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7950-L7966) · [Before (L9456-L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9456-L9571)

```diff
-             return wW
-           },
-           reScanTemplateToken: function(WW) {
-             return NW = cW, wW = oW(!WW)
-           },
-           reScanTemplateHeadOrNoSubstitutionTemplate: function() {
-             return NW = cW, wW = oW(!0)
-           },
-           scanJsxIdentifier: function() {
-             if (nL(wW)) {
-               for (; NW < PW;) {
-                 if (45 === KW(NW)) {
-                   tW += "-", NW++;
-                   continue
-                 }
-                 const WW = NW;
- ... (100 more removed lines; see GitHub link above)
+           });
+         aC.addLineStartIfNotCovered(lC), this.openWidget = AC > PC, this.openMarks = AC
+       }
+       forward(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         DC - CC <= 10 ? this.old.advance(DC - CC, lC, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(DC - CC - 10, -1), this.old.advance(5, lC, this.reuseWalker))
+       }
+       getCompositionContext(CC) {
+         let DC = [],
+           lC = null;
+         for (let oC = CC.parentNode;; oC = oC.parentNode) {
+           let CC = hl.get(oC);
+           if (oC == this.view.contentDOM) break;
+           CC instanceof Rl ? DC.push(CC) : (null === CC || void 0 === CC ? void 0 : CC.isLine()) ? lC = CC : CC instanceof yl || ("DIV" != oC.nodeName || lC || oC == this.view.contentDOM ? lC || DC.push(Rl.of(new dC({
+             tagName: oC.nodeName.toLowerCase(),
+             attributes: sC(oC)
+ ... (1 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9573-L9578` → after: `L7968-L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7968-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7968-L7970) · [Before (L9573-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9573-L9578)

```diff
- 
-         function YW(WW) {
-           if (mW) {
-             const iW = NW;
-             NW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NW, mW(WW, (arguments.length > 2 ? arguments[2] : void 0) || 0, arguments.length > 3 ? arguments[3] : void 0), NW = iW
-           }
+         return {
+           line: lC,
+           marks: DC
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9581-L9591` → after: `L7975-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L7975-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L7975-L8055) · [Before (L9581-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9581-L9591)

```diff
-         function yW() {
-           let WW = NW,
-             iW = !1,
-             OW = !1,
-             mW = "";
-           for (;;) {
-             const EW = KW(NW);
-             if (95 !== EW) {
-               if (!Zc(EW)) break;
-               iW = !0, OW = !1, NW++
-             } else ZW |= 512, iW ? (iW = !1, OW = !0, mW += AW.substring(WW, NW)) : (ZW |= 16384, YW(OW ? HL.Multiple_consecutive_numeric_separators_are_not_permitted : HL.Numeric_separators_are_not_allowed_here, NW, 1)), WW = ++NW
+     function Ul(CC, DC) {
+       let lC = CC => {
+         for (let oC of CC.children)
+           if ((DC ? oC.isText() : oC.length) || lC(oC)) return !0;
+         return !1
+       };
+       return lC(CC)
+     }
+     const Tl = {
+       class: "cm-line"
+     };
+ 
+     function dl(CC) {
+       let DC = hl.get(CC);
+       return DC && DC.setDOM(CC.cloneNode()), CC
+     }
+ ... (65 more added lines; see GitHub link above)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9593` → after: `L8057-L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8057-L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8057-L8123) · [Before (L9593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9593)

```diff
-           return 95 === KW(NW - 1) && (ZW |= 16384, YW(HL.Numeric_separators_are_not_allowed_here, NW - 1, 1)), mW + AW.substring(WW, NW)
+         }(this.view, CC.changes, aC) : null;
+         if (this.domChanged = null, this.hasComposition) {
+           let {
+             from: DC,
+             to: oC
+           } = this.hasComposition;
+           lC = new vl(DC, oC, CC.changes.mapPos(DC, -1), CC.changes.mapPos(oC, 1)).addToSet(lC.slice())
+         }
+         this.hasComposition = PC ? {
+           from: PC.range.fromB,
+           to: PC.range.toB
+         } : null, (wC.ie || wC.chrome) && !PC && CC && CC.state.doc.lines != CC.startState.doc.lines && (this.forceSelection = !0);
+         let AC = this.Pl,
+           KC = this.blockWrappers;
+         this.updateDeco();
+         let LC = function(CC, DC, lC) {
+ ... (51 more added lines; see GitHub link above)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9595-L9605` → after: `L8125-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8125-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8125-L8196) · [Before (L9595-L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9595-L9605)

```diff
- 
-         function TW() {
-           let WW, iW, OW, mW = NW;
-           if (48 === KW(NW))
-             if (95 === KW(++NW)) ZW |= 16896, YW(HL.Numeric_separators_are_not_allowed_here, NW, 1), NW--, WW = yW();
-             else if (hW()) {
-             if (tW) {
-               tW = "" + parseInt(tW, 8), ZW |= 32;
-               const WW = 41 === wW,
-                 iW = (WW ? "-" : "") + "0o" + (+tW).toString(8);
-               return WW && mW--, YW(HL.Octal_literals_are_not_allowed_Use_the_syntax_0, mW, NW - mW, iW), 9
+         var vC;
+         let bC = this.view.observer.selectionRange;
+         !PC && bC.focusNode && (HC(AC.node, AC.offset, bC.anchorNode, bC.anchorOffset) && HC(KC.node, KC.offset, bC.focusNode, bC.focusOffset) || this.suppressWidgetCursorChange(bC, LC)) || (this.view.observer.ignore((() => {
+           wC.android && wC.chrome && DC.contains(bC.focusNode) && function(CC, DC) {
+             for (let lC = CC; lC && lC != DC; lC = lC.assignedSlot || lC.parentNode)
+               if (1 == lC.nodeType && "false" == lC.contentEditable) return !0;
+             return !1
+           }(bC.focusNode, DC) && (DC.blur(), DC.focus({
+             preventScroll: !0
+           }));
+           let CC = FC(this.view.root);
+           if (CC)
+             if (LC.empty) {
+               if (wC.gecko) {
+                 let CC = (oC = AC.node, PC = AC.offset, 1 != oC.nodeType ? 0 : (PC && "false" == oC.childNodes[PC - 1].contentEditable ? 1 : 0) | (PC < oC.childNodes.length && "false" == oC.childNodes[PC].contentEditable ? 2 : 0));
+                 if (CC && 3 != CC) {
+ ... (56 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9607-L9616` → after: `L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8198) · [Before (L9607-L9616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9607-L9616)

```diff
-             WW = "0"
-           } else ZW |= 8192, WW = "" + +tW;
-           else WW = yW();
-           46 === KW(NW) && (NW++, iW = yW());
-           let EW, PW = NW;
-           if (69 === KW(NW) || 101 === KW(NW)) {
-             NW++, ZW |= 16, 43 !== KW(NW) && 45 !== KW(NW) || NW++;
-             const WW = NW,
-               iW = yW();
-             iW ? (OW = AW.substring(PW, WW) + iW, PW = NW) : YW(HL.Digit_expected)
+             aC = oC < 0 ? CC : CC.nextSibling
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9618-L9623` → after: `L8200-L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8200-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8200-L8206) · [Before (L9618-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9618-L9623)

```diff
-           if (512 & ZW ? (EW = WW, iW && (EW += "." + iW), OW && (EW += OW)) : EW = AW.substring(mW, PW), 8192 & ZW) return YW(HL.Decimals_with_leading_zeros_are_not_allowed, mW, PW - mW), tW = "" + +EW, 9;
-           if (void 0 !== iW || 16 & ZW) return JW(mW, void 0 === iW && !!(16 & ZW)), tW = "" + +EW, 9;
-           {
-             tW = EW;
-             const WW = fW();
-             return JW(mW), WW
+           if (aC == lC.dom.firstChild) return oC;
+           for (; aC && !hl.get(aC);) aC = aC.nextSibling;
+           if (!aC) return oC + lC.length;
+           for (let CC = 0, DC = oC;; CC++) {
+             let oC = lC.children[CC];
+             if (oC.dom == aC) return DC;
+             DC += oC.length + oC.breakAfter
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9626-L9658` → after: `L8209-L8228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8209-L8228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8209-L8228) · [Before (L9626-L9658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9626-L9658)

```diff
- 
-         function JW(iW, OW) {
-           if (!ec(sW(NW), WW)) return;
-           const mW = NW,
-             {
-               length: EW
-             } = DW();
-           1 === EW && "n" === AW[mW] ? YW(OW ? HL.A_bigint_literal_cannot_use_exponential_notation : HL.A_bigint_literal_must_be_an_integer, iW, mW - iW + 1) : (YW(HL.An_identifier_or_keyword_cannot_immediately_follow_a_numeric_literal, mW, EW), NW = mW)
-         }
- 
-         function hW() {
-           const WW = NW;
-           let iW = !0;
-           for (; Zc(SW(NW));) bc(KW(NW)) || (iW = !1), NW++;
-           return tW = AW.substring(WW, NW), iW
-         }
- ... (17 more removed lines; see GitHub link above)
+       }
+       domAtPos(CC, DC) {
+         let {
+           tile: lC,
+           offset: oC
+         } = this.tile.resolveBlock(CC, DC);
+         return lC.isWidget() ? lC.domPosFor(CC, DC) : lC.domIn(oC, DC)
+       }
+       inlineDOMNearPos(CC, DC) {
+         let lC, oC, aC = -1,
+           PC = !1,
+           AC = -1,
+           KC = !1;
+         return this.tile.blockTiles(((DC, LC) => {
+           if (DC.isWidget()) {
+             if (32 & DC.flags && LC >= CC) return !0;
+ ... (4 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9660-L9681` → after: `L8230-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8230-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8230-L8256) · [Before (L9660-L9681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9660-L9681)

```diff
-           return mW.length < WW && (mW = []), 95 === KW(NW - 1) && YW(HL.Numeric_separators_are_not_allowed_here, NW - 1, 1), String.fromCharCode(...mW)
-         }
- 
-         function uW() {
-           let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const iW = KW(NW);
-           let OW = "",
-             mW = ++NW;
-           for (;;) {
-             if (NW >= PW) {
-               OW += AW.substring(mW, NW), ZW |= 4, YW(HL.Unterminated_string_literal);
-               break
-             }
-             const EW = KW(NW);
-             if (EW === iW) {
-               OW += AW.substring(mW, NW), NW++;
- ... (6 more removed lines; see GitHub link above)
+         })), lC || oC ? (PC && oC ? lC = null : KC && lC && (oC = null), lC && DC < 0 || !oC ? lC.domIn(aC, DC) : oC.domIn(AC, DC)) : this.domAtPos(CC, DC)
+       }
+       coordsAt(CC, DC) {
+         let {
+           tile: lC,
+           offset: oC
+         } = this.tile.resolveBlock(CC, DC);
+         return lC.isWidget() ? lC.widget instanceof Ol ? null : lC.coordsInWidget(oC, DC, !0) : lC.coordsIn(oC, DC)
+       }
+       lineAt(CC, DC) {
+         let {
+           tile: lC
+         } = this.tile.resolveBlock(CC, DC);
+         return lC.isLine() ? lC : null
+       }
+       coordsForChar(CC) {
+ ... (11 more added lines; see GitHub link above)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9683-L9696` → after: `L8258-L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8258-L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8258-L8299) · [Before (L9683-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9683-L9696)

```diff
-               NW++
-             } else OW += AW.substring(mW, NW), OW += dW(3), mW = NW
-           }
-           return OW
-         }
- 
-         function oW(WW) {
-           const iW = 96 === KW(NW);
-           let OW, mW = ++NW,
-             EW = "";
-           for (;;) {
-             if (NW >= PW) {
-               EW += AW.substring(mW, NW), ZW |= 4, YW(HL.Unterminated_template_literal), OW = iW ? 15 : 18;
-               break
+               if ((lC -= oC.length) < 0) break
+             } else if (DC.isText() && lC < DC.length) {
+               let CC = (0, oC.V)(DC.text, lC);
+               if (CC == lC) return null;
+               let aC = oD(DC.dom, lC, CC).getClientRects();
+               for (let DC = 0; DC < aC.length; DC++) {
+                 let CC = aC[DC];
+                 if (DC == aC.length - 1 || CC.top < CC.bottom && CC.left < CC.right) return CC
+               }
+             } return null
+         }(DC, lC)
+       }
+       measureVisibleLineHeights(CC) {
+         let DC = [],
+           {
+             from: lC,
+ ... (26 more added lines; see GitHub link above)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9698-L9701` → after: `L8301-L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8301-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8301-L8318) · [Before (L9698-L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9698-L9701)

```diff
-             const LW = KW(NW);
-             if (96 === LW) {
-               EW += AW.substring(mW, NW), NW++, OW = iW ? 15 : 18;
-               break
+           };
+         return vC(this.tile, 0, null), DC
+       }
+       textDirectionAt(CC) {
+         let {
+           tile: DC
+         } = this.tile.resolveBlock(CC, 1);
+         return "rtl" == getComputedStyle(DC.dom).direction ? vD.RTL : vD.LTR
+       }
+       measureTextSize() {
+         let CC = this.tile.blockTiles((CC => {
+           if (CC.isLine() && CC.children.length && CC.length <= 20) {
+             let DC, lC = 0;
+             for (let oC of CC.children) {
+               if (!oC.isText() || /[^ -~]/.test(oC.text)) return;
+               let CC = VC(oC.dom);
+ ... (2 more added lines; see GitHub link above)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9703-L9705` → after: `L8320-L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8320-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8320-L8323) · [Before (L9703-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9703-L9705)

```diff
-             if (36 === LW && NW + 1 < PW && 123 === KW(NW + 1)) {
-               EW += AW.substring(mW, NW), NW += 2, OW = iW ? 16 : 17;
-               break
+             if (lC) return {
+               lineHeight: CC.dom.getBoundingClientRect().height,
+               charWidth: lC / CC.length,
+               textHeight: DC
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9709` → after: `L8326-L8336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8326-L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8326-L8336) · [Before (L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9709)

```diff
-           return sm.assert(void 0 !== OW), tW = EW, OW
+         }));
+         if (CC) return CC;
+         let DC, lC, oC, aC = document.createElement("div");
+         return aC.className = "cm-line", aC.style.width = "99999px", aC.style.position = "absolute", aC.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
+           this.tile.dom.appendChild(aC);
+           let CC = VC(aC.firstChild)[0];
+           DC = aC.getBoundingClientRect().height, lC = CC && CC.width ? CC.width / 27 : 7, oC = CC && CC.height ? CC.height : DC, aC.remove()
+         })), {
+           lineHeight: DC,
+           charWidth: lC,
+           textHeight: oC
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9711-L9782` → after: `L8338-L8352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8338-L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8338-L8352) · [Before (L9711-L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9711-L9782)

```diff
- 
-         function dW(iW) {
-           const OW = NW;
-           if (++NW >= PW) return YW(HL.Unexpected_end_of_text), "";
-           const mW = KW(NW);
-           switch (NW++, mW) {
-             case 48:
-               if (NW >= PW || !Zc(KW(NW))) return "\0";
-             case 49:
-             case 50:
-             case 51:
-               NW < PW && bc(KW(NW)) && NW++;
-             case 52:
-             case 53:
-             case 54:
-             case 55:
- ... (56 more removed lines; see GitHub link above)
+       }
+       computeBlockGapDeco() {
+         let CC = [],
+           DC = this.view.viewState;
+         for (let lC = 0, oC = 0;; oC++) {
+           let aC = oC == DC.viewports.length ? null : DC.viewports[oC],
+             PC = aC ? aC.from - 1 : this.view.state.doc.length;
+           if (PC > lC) {
+             let oC = (DC.lineBlockAt(PC).bottom - DC.lineBlockAt(lC).top) / this.view.scaleY;
+             CC.push(TC.replace({
+               widget: new Ol(oC),
+               block: !0,
+               inclusive: !0,
+               isBlockGap: !0
+             }).range(lC, PC))
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9785-L9792` → after: `L8357-L8374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8357-L8374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8357-L8374) · [Before (L9785-L9792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9785-L9792)

```diff
- 
-         function eW(WW) {
-           const iW = NW,
-             OW = NW += 3,
-             mW = HW(1, !1),
-             EW = mW ? parseInt(mW, 16) : -1;
-           let LW = !1;
-           return EW < 0 ? (WW && YW(HL.Hexadecimal_digit_expected), LW = !0) : EW > 1114111 && (WW && YW(HL.An_extended_Unicode_escape_value_must_be_between_0x0_and_0x10FFFF_inclusive, OW, NW - OW), LW = !0), NW >= PW ? (WW && YW(HL.Unexpected_end_of_text), LW = !0) : 125 === KW( … [truncated]
+         return TC.set(CC)
+       }
+       updateDeco() {
+         let CC = 1,
+           DC = this.view.state.facet(Cl).map((DC => (this.dynamicDecorationMap[CC++] = "function" == typeof DC) ? DC(this.view) : DC)),
+           lC = !1,
+           aC = this.view.state.facet(ll).map(((CC, DC) => {
+             let oC = "function" == typeof CC;
+             return oC && (lC = !0), oC ? CC(this.view) : CC
+           }));
+         for (aC.length && (this.dynamicDecorationMap[CC++] = lC, DC.push(oC.z.join(aC))), this.Pl = [this.editContextFormatting, ...DC, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; CC < this.Pl.length;) this.dynamicDecorationMap[CC++] = !1;
+         this.blockWrappers = this.view.state.facet(Dl).map((CC => "function" == typeof CC ? CC(this.view) : CC))
+       }
+       scrollIntoView(CC) {
+         var DC;
+         if (CC.isSnapshot) {
+ ... (2 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9794-L9861` → after: `L8376-L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8376-L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8376-L8379) · [Before (L9794-L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9794-L9861)

```diff
- 
-         function vW() {
-           if (NW + 5 < PW && 117 === KW(NW + 1)) {
-             const WW = NW;
-             NW += 2;
-             const iW = function(WW, iW) {
-               const OW = nW(WW, !1, iW);
-               return OW ? parseInt(OW, 16) : -1
-             }(4, !1);
-             return NW = WW, iW
-           }
-           return -1
-         }
- 
-         function gW() {
-           if (117 === sW(NW + 1) && 123 === sW(NW + 2)) {
- ... (52 more removed lines; see GitHub link above)
+         for (let bC of this.view.state.facet(OD)) try {
+           if (bC(this.view, CC.range, CC)) return !0
+         } catch (vC) {
+           mD(this.view.state, vC, "scroll handler")
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9863-L9865` → after: `L8381-L8398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8381-L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8381-L8398) · [Before (L9863-L9865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9863-L9865)

```diff
- 
-         function fW() {
-           if (110 === KW(NW)) return tW += "n", 384 & ZW && (tW = SJ(tW) + "n"), NW++, 10;
+         let lC, {
+             range: oC
+           } = CC,
+           aC = this.coordsAt(oC.head, null !== (DC = oC.assoc) && void 0 !== DC ? DC : oC.empty ? 0 : oC.head > oC.anchor ? -1 : 1);
+         if (!aC) return;
+         !oC.empty && (lC = this.coordsAt(oC.anchor, oC.anchor > oC.head ? -1 : 1)) && (aC = {
+           left: Math.min(aC.left, lC.left),
+           top: Math.min(aC.top, lC.top),
+           right: Math.max(aC.right, lC.right),
+           bottom: Math.max(aC.bottom, lC.bottom)
+         });
+         let PC = Kl(this.view),
+           AC = {
+             left: aC.left - PC.left,
+             top: aC.top - PC.top,
+             right: aC.right + PC.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L9867-L9963` → after: `L8400-L8425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8400-L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8400-L8425) · [Before (L9867-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L9867-L9963)

```diff
-             const WW = 128 & ZW ? parseInt(tW.slice(2), 2) : 256 & ZW ? parseInt(tW.slice(2), 8) : +tW;
-             return tW = "" + WW, 9
-           }
-         }
- 
-         function CW() {
-           for (LW = NW, ZW = 0;;) {
-             if (cW = NW, NW >= PW) return wW = 1;
-             const mW = sW(NW);
-             if (0 === NW && 35 === mW && Sc(AW, NW)) {
-               if (NW = Yc(AW, NW), iW) continue;
-               return wW = 6
-             }
-             switch (mW) {
-               case 10:
-               case 13:
- ... (81 more removed lines; see GitHub link above)
+             offsetWidth: KC,
+             offsetHeight: LC
+           } = this.view.scrollDOM;
+         if (function(CC, DC, lC, oC, aC, PC, AC, KC) {
+             let LC = CC.ownerDocument,
+               vC = LC.defaultView || window;
+             for (let bC = CC, cC = !1; bC && !cC;)
+               if (1 == bC.nodeType) {
+                 let CC, hC = bC == LC.body,
+                   kC = 1,
+                   QC = 1;
+                 if (hC) CC = zC(vC);
+                 else {
+                   if (/^(fixed|sticky)$/.test(getComputedStyle(bC).position) && (cC = !0), bC.scrollHeight <= bC.clientHeight && bC.scrollWidth <= bC.clientWidth) {
+                     bC = bC.assignedSlot || bC.parentNode;
+                     continue
+ ... (10 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10053-L10055` → after: `L8428-L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8428-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8428-L8434) · [Before (L10053-L10055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10053-L10055)

```diff
-                 if (tc(mW)) {
-                   ZW |= 1, NW += pc(mW);
-                   continue
+                 let rC = 0,
+                   yC = 0;
+                 if ("nearest" == aC) DC.top < CC.top + AC ? (yC = DC.top - (CC.top + AC), lC > 0 && DC.bottom > CC.bottom + yC && (yC = DC.bottom - CC.bottom + AC)) : DC.bottom > CC.bottom - AC && (yC = DC.bottom - CC.bottom + AC, lC < 0 && DC.top - yC < CC.top && (yC = DC.top -  … [truncated]
+                 else {
+                   let oC = DC.bottom - DC.top,
+                     PC = CC.bottom - CC.top;
+                   yC = ("center" == aC && oC <= PC ? DC.top + oC / 2 - PC / 2 : "start" == aC || "center" == aC && lC < 0 ? DC.top - AC : DC.bottom - PC + AC) - CC.top
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10057-L10103` → after: `L8436-L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8436-L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8436-L8469) · [Before (L10057-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10057-L10103)

```diff
-                 const UW = pc(mW);
-                 return YW(HL.Invalid_character, NW, UW), NW += UW, wW = 0
-             }
-           }
-         }
- 
-         function XW() {
-           switch (UW) {
-             case 0:
-               return !0;
-             case 1:
-               return !1
-           }
-           return 3 !== jW && 4 !== jW || 3 !== UW && BL.test(AW.slice(LW, NW))
-         }
- 
- ... (31 more removed lines; see GitHub link above)
+                 if ("nearest" == oC ? DC.left < CC.left + PC ? (rC = DC.left - (CC.left + PC), lC > 0 && DC.right > CC.right + rC && (rC = DC.right - CC.right + PC)) : DC.right > CC.right - PC && (rC = DC.right - CC.right + PC, lC < 0 && DC.left < CC.left + rC && (rC = DC.left -  … [truncated]
+                   if (hC) vC.scrollBy(rC, yC);
+                   else {
+                     let CC = 0,
+                       lC = 0;
+                     if (yC) {
+                       let CC = bC.scrollTop;
+                       bC.scrollTop += yC / QC, lC = (bC.scrollTop - CC) * QC
+                     }
+                     if (rC) {
+                       let DC = bC.scrollLeft;
+                       bC.scrollLeft += rC / kC, CC = (bC.scrollLeft - DC) * kC
+                     }
+                     DC = {
+                       left: DC.left - CC,
+                       top: DC.top - lC,
+ ... (18 more added lines; see GitHub link above)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10231-L10247` → after: `L8473-L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8473-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8473-L8475) · [Before (L10231-L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10231-L10247)

```diff
- 
-       function Vc(WW, iW) {
-         return WW.codePointAt(iW)
-       }
- 
-       function pc(WW) {
-         return WW >= 65536 ? 2 : -1 === WW ? 0 : 1
-       }
-       var fc = String.fromCodePoint ? WW => String.fromCodePoint(WW) : function(WW) {
-         if (sm.assert(0 <= WW && WW <= 1114111), WW <= 65535) return String.fromCharCode(WW);
-         const iW = Math.floor((WW - 65536) / 1024) + 55296,
-           OW = (WW - 65536) % 1024 + 56320;
-         return String.fromCharCode(iW, OW)
-       };
- 
-       function Cc(WW) {
- ... (1 more removed lines; see GitHub link above)
+       lineHasWidget(CC) {
+         let DC = CC => CC.isWidget() || CC.children.some(DC);
+         return DC(this.tile.resolveBlock(CC, 1).tile)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10249-L10266` → after: `L8477-L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8477-L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8477-L8478) · [Before (L10249-L10266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10249-L10266)

```diff
-       var Xc = new Map(Object.entries({
-           General_Category: "General_Category",
-           gc: "General_Category",
-           Script: "Script",
-           sc: "Script",
-           Script_Extensions: "Script_Extensions",
-           scx: "Script_Extensions"
-         })),
-         Bc = new Set(["ASCII", "ASCII_Hex_Digit", "AHex", "Alphabetic", "Alpha", "Any", "Assigned", "Bidi_Control", "Bidi_C", "Bidi_Mirrored", "Bidi_M", "Case_Ignorable", "CI", "Cased", "Changes_When_Casefolded", "CWCF", "Changes_When_Casemapped", "CWCM", "Changes_When_Lowercased … [truncated]
-         qc = new Set(["Basic_Emoji", "Emoji_Keycap_Sequence", "RGI_Emoji_Modifier_Sequence", "RGI_Emoji_Flag_Sequence", "RGI_Emoji_Tag_Sequence", "RGI_Emoji_ZWJ_Sequence", "RGI_Emoji"]),
-         Rc = {
-           General_Category: new Set(["C", "Other", "Cc", "Control", "cntrl", "Cf", "Format", "Cn", "Unassigned", "Co", "Private_Use", "Cs", "Surrogate", "L", "Letter", "LC", "Cased_Letter", "Ll", "Lowercase_Letter", "Lm", "Modifier_Letter", "Lo", "Other_Letter", "Lt", "Titlecase_ … [truncated]
-           Script: new Set(["Adlm", "Adlam", "Aghb", "Caucasian_Albanian", "Ahom", "Arab", "Arabic", "Armi", "Imperial_Aramaic", "Armn", "Armenian", "Avst", "Avestan", "Bali", "Balinese", "Bamu", "Bamum", "Bass", "Bassa_Vah", "Batk", "Batak", "Beng", "Bengali", "Bhks", "Bhaiksuki" … [truncated]
-           Script_Extensions: void 0
-         };
- 
- ... (2 more removed lines; see GitHub link above)
+       destroy() {
+         ql(this.tile)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10269-L10270` → after: `L8482-L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8482-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8482-L8486) · [Before (L10269-L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10269-L10270)

```diff
-       function Ic(WW) {
-         return mi(WW, Ny, wy)
+     function ql(CC, DC) {
+       let lC = null === DC || void 0 === DC ? void 0 : DC.get(CC);
+       if (1 != lC) {
+         null == lC && CC.destroy();
+         for (let lC of CC.children) ql(lC, DC)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10272-L10285` → after: `L8488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8488) · [Before (L10272-L10285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10272-L10285)

```diff
-       Rc.Script_Extensions = Rc.Script;
-       var ac = new Map([
-         [99, "lib.esnext.full.d.ts"],
-         [11, "lib.es2024.full.d.ts"],
-         [10, "lib.es2023.full.d.ts"],
-         [9, "lib.es2022.full.d.ts"],
-         [8, "lib.es2021.full.d.ts"],
-         [7, "lib.es2020.full.d.ts"],
-         [6, "lib.es2019.full.d.ts"],
-         [5, "lib.es2018.full.d.ts"],
-         [4, "lib.es2017.full.d.ts"],
-         [3, "lib.es2016.full.d.ts"],
-         [2, "lib.es6.d.ts"]
-       ]);
+     }
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10287-L10303` → after: `L8490-L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8490-L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8490-L8501) · [Before (L10287-L10303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10287-L10303)

```diff
-       function rc(WW) {
-         const iW = Ky(WW);
-         switch (iW) {
-           case 99:
-           case 11:
-           case 10:
-           case 9:
-           case 8:
-           case 7:
-           case 6:
-           case 5:
-           case 4:
-           case 3:
-           case 2:
-             return ac.get(iW);
-           default:
- ... (1 more removed lines; see GitHub link above)
+     function tl(CC, DC) {
+       let lC = CC.observer.selectionRange;
+       if (!lC.focusNode) return null;
+       let oC = AD(lC.focusNode, lC.focusOffset),
+         aC = KD(lC.focusNode, lC.focusOffset),
+         PC = oC || aC;
+       if (aC && oC && aC.node != oC.node) {
+         let DC = hl.get(aC.node);
+         if (!DC || DC.isText() && DC.text != aC.node.nodeValue) PC = aC;
+         else if (CC.docView.lastCompositionAfterCursor) {
+           let CC = hl.get(oC.node);
+           !CC || CC.isText() && CC.text != oC.node.nodeValue || (PC = aC)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10306-L10308` → after: `L8504-L8509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8504-L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8504-L8509) · [Before (L10306-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10306-L10308)

```diff
- 
-       function zc(WW) {
-         return WW.start + WW.length
+       if (CC.docView.lastCompositionAfterCursor = PC != oC, !PC) return null;
+       let AC = DC - PC.offset;
+       return {
+         from: AC,
+         to: AC + PC.node.nodeValue.length,
+         node: PC.node
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10310-L10312` → after: `L8511-L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8511-L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8511-L8514) · [Before (L10310-L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10310-L10312)

```diff
- 
-       function Fc(WW) {
-         return 0 === WW.length
+     }
+     let Fl = class {
+       constructor() {
+         this.changes = []
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10314-L10316` → after: `L8516-L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8516-L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8516-L8517) · [Before (L10314-L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10314-L10316)

```diff
- 
-       function Qc(WW, iW) {
-         return iW >= WW.start && iW < zc(WW)
+       compareRange(CC, DC) {
+         qC(CC, DC, this.changes)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10318-L10320` → after: `L8519-L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8519-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8519-L8520) · [Before (L10318-L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10318-L10320)

```diff
- 
-       function Ww(WW, iW) {
-         return iW >= WW.pos && iW <= WW.end
+       comparePoint(CC, DC) {
+         qC(CC, DC, this.changes)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10322-L10324` → after: `L8522-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8522-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8522-L8523) · [Before (L10322-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10322-L10324)

```diff
- 
-       function iw(WW, iW) {
-         return iW.start >= WW.start && zc(iW) <= zc(WW)
+       boundChange(CC) {
+         qC(CC, CC, this.changes)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10326-L10328` → after: `L8525-L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8525-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8525-L8528) · [Before (L10326-L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10326-L10328)

```diff
- 
-       function Ow(WW, iW) {
-         return iW.pos >= WW.start && iW.end <= zc(WW)
+     };
+     class Jl {
+       constructor() {
+         this.changes = []
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10330-L10332` → after: `L8530-L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8530-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8530-L8531) · [Before (L10330-L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10330-L10332)

```diff
- 
-       function mw(WW, iW) {
-         return iW.start >= WW.pos && zc(iW) <= WW.end
+       compareRange(CC, DC) {
+         qC(CC, DC, this.changes)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10334-L10336` → after: `L8533-L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8533-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8533-L8535) · [Before (L10334-L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10334-L10336)

```diff
- 
-       function Ew(WW, iW) {
-         return void 0 !== Nw(WW, iW)
+       comparePoint() {}
+       boundChange(CC) {
+         qC(CC, CC, this.changes)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10338-L10341` → after: `L8537-L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8537-L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8537-L8540) · [Before (L10338-L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10338-L10341)

```diff
- 
-       function Nw(WW, iW) {
-         const OW = xw(WW, iW);
-         return OW && 0 === OW.length ? void 0 : OW
+     }
+     class Ol extends ZC {
+       constructor(CC) {
+         super(), this.height = CC
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10343-L10345` → after: `L8542-L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8542-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8542-L8544) · [Before (L10343-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10343-L10345)

```diff
- 
-       function Pw(WW, iW) {
-         return ww(WW.start, WW.length, iW.start, iW.length)
+       toDOM() {
+         let CC = document.createElement("div");
+         return CC.className = "cm-gap", this.updateDOM(CC), CC
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10347-L10349` → after: `L8546-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8546-L8547) · [Before (L10347-L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10347-L10349)

```diff
- 
-       function Lw(WW, iW, OW) {
-         return ww(WW.start, WW.length, iW, OW)
+       eq(CC) {
+         return CC.height == this.height
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10351-L10353` → after: `L8549-L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8549-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8549-L8550) · [Before (L10351-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10351-L10353)

```diff
- 
-       function ww(WW, iW, OW, mW) {
-         return OW <= WW + iW && OW + mW >= WW
+       updateDOM(CC) {
+         return CC.style.height = this.height + "px", !0
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10355-L10357` → after: `L8552-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8552-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8552-L8553) · [Before (L10355-L10357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10355-L10357)

```diff
- 
-       function tw(WW, iW) {
-         return iW <= zc(WW) && iW >= WW.start
+       get editable() {
+         return !0
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10359-L10361` → after: `L8555-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8555-L8556) · [Before (L10359-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10359-L10361)

```diff
- 
-       function Zw(WW, iW) {
-         return Lw(iW, WW.pos, WW.end - WW.pos)
+       get estimatedHeight() {
+         return this.height
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10363-L10367` → after: `L8558-L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8558-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8558-L8559) · [Before (L10363-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10363-L10367)

```diff
- 
-       function xw(WW, iW) {
-         const OW = Math.max(WW.start, iW.start),
-           mW = Math.min(zc(WW), zc(iW));
-         return OW <= mW ? bw(OW, mW) : void 0
+       ignoreEvent() {
+         return !1
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10370-L10378` → after: `L8563-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8563-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8563-L8571) · [Before (L10370-L10378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10370-L10378)

```diff
-       function lw(WW) {
-         WW = WW.filter((WW => WW.length > 0)).sort(((WW, iW) => WW.start !== iW.start ? WW.start - iW.start : WW.length - iW.length));
-         const iW = [];
-         let OW = 0;
-         for (; OW < WW.length;) {
-           let mW = WW[OW],
-             EW = OW + 1;
-           for (; EW < WW.length && Pw(mW, WW[EW]);) {
-             mW = bw(Math.min(mW.start, WW[EW].start), Math.max(zc(mW), zc(WW[EW]))), EW++
+     function Vl(CC, DC, lC) {
+       let oC = CC.lineBlockAt(DC);
+       if (Array.isArray(oC.type)) {
+         let CC;
+         for (let aC of oC.type) {
+           if (aC.from > DC) break;
+           if (!(aC.to < DC)) {
+             if (aC.from < DC && aC.to > DC) return aC;
+             CC && (aC.type != UC.Text || CC.type == aC.type && !(lC < 0 ? aC.from < DC : aC.to > DC)) || (CC = aC)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10382` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8574) · [Before (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10382)

```diff
-         return iW
+         return CC || oC
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10385-L10390` → after: `L8579-L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8579-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8579-L8588) · [Before (L10385-L10390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10385-L10390)

```diff
-       function Aw(WW, iW) {
-         if (WW < 0) throw new Error("start < 0");
-         if (iW < 0) throw new Error("length < 0");
-         return {
-           start: WW,
-           length: iW
+     function Hl(CC, DC, lC, oC) {
+       let aC = CC.state.doc.lineAt(DC.head),
+         PC = CC.bidiSpans(aC),
+         AC = CC.textDirectionAt(aC.from);
+       for (let KC = DC, LC = null;;) {
+         let DC = BD(aC, PC, AC, KC, lC),
+           vC = SD;
+         if (!DC) {
+           if (aC.number == (lC ? CC.state.doc.lines : 1)) return KC;
+           vC = "\n", aC = CC.state.doc.line(aC.number + (lC ? 1 : -1)), PC = CC.bidiSpans(aC), DC = CC.visualLineSide(aC, !lC)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10392-L10410` → after: `L8590-L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8590-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8590-L8594) · [Before (L10392-L10410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10392-L10410)

```diff
-       }
- 
-       function bw(WW, iW) {
-         return Aw(WW, iW - WW)
-       }
- 
-       function jw(WW) {
-         return Aw(WW.span.start, WW.newLength)
-       }
- 
-       function Uw(WW) {
-         return Fc(WW.span) && 0 === WW.newLength
-       }
- 
-       function kw(WW, iW) {
-         if (iW < 0) throw new Error("newLength < 0");
- ... (3 more removed lines; see GitHub link above)
+         if (LC) {
+           if (!LC(vC)) return KC
+         } else {
+           if (!oC) return DC;
+           LC = oC(vC)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10413` → after: `L8598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8598) · [Before (L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10413)

```diff
-       var sw = kw(Aw(0, 0), 0);
+     }
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10415-L10430` → after: `L8600-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8600-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8600-L8624) · [Before (L10415-L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10415-L10430)

```diff
-       function Mw(WW) {
-         if (0 === WW.length) return sw;
-         if (1 === WW.length) return WW[0];
-         const iW = WW[0];
-         let OW = iW.span.start,
-           mW = zc(iW.span),
-           EW = OW + iW.newLength;
-         for (let NW = 1; NW < WW.length; NW++) {
-           const iW = WW[NW],
-             PW = OW,
-             LW = mW,
-             cW = EW,
-             wW = iW.span.start,
-             tW = zc(iW.span),
-             ZW = wW + iW.newLength;
-           OW = Math.min(PW, wW), mW = Math.max(LW, LW + (tW - cW)), EW = Math.max(ZW, ZW + (cW - tW))
+     function Wl(CC, DC, lC) {
+       for (;;) {
+         let oC = 0;
+         for (let aC of CC) aC.between(DC - 1, DC + 1, ((CC, aC, PC) => {
+           if (DC > CC && DC < aC) {
+             let PC = oC || lC || (DC - CC < aC - DC ? -1 : 1);
+             DC = PC < 0 ? CC : aC, oC = PC
+           }
+         }));
+         if (!oC) return DC
+       }
+     }
+ 
+     function ml(CC, DC) {
+       let lC = null;
+       for (let aC = 0; aC < DC.Ey.length; aC++) {
+ ... (9 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10432-L10438` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8626) · [Before (L10432-L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10432-L10438)

```diff
-         return kw(bw(OW, mW), EW - OW)
-       }
- 
-       function Kw(WW) {
-         if (WW && 169 === WW.kind)
-           for (let iW = WW; iW; iW = iW.parent)
-             if (oZ(iW) || fZ(iW) || 265 === iW.kind) return iW
+         AC && (lC || (lC = DC.Ey.slice()), lC[aC] = AC)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10441-L10446` → after: `L8631-L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8631-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8631-L8637) · [Before (L10441-L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10441-L10446)

```diff
-       function Sw(WW, iW) {
-         return Bu(WW) && yK(WW, 31) && 177 === iW.kind
-       }
- 
-       function Yw(WW) {
-         return !!FZ(WW) && sW(WW.elements, yw)
+     function fl(CC, DC, lC) {
+       let aC = Wl(CC.state.facet(ol).map((DC => DC(CC))), lC.from, DC.head > lC.from ? -1 : 1);
+       return aC == lC.from ? lC : oC.j.cursor(aC, aC < lC.from ? 1 : -1)
+     }
+     class Gl {
+       constructor(CC, DC) {
+         this.pos = CC, this.assoc = DC
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10449-L10450` → after: `L8641-L8674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8641-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8641-L8674) · [Before (L10449-L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10449-L10450)

```diff
-       function yw(WW) {
-         return !!Ed(WW) || Yw(WW.name)
+     function gl(CC, DC, lC, aC) {
+       let PC, AC = CC.contentDOM.getBoundingClientRect(),
+         KC = AC.top + CC.viewState.paddingTop,
+         {
+           x: LC,
+           y: vC
+         } = DC,
+         bC = vC - KC;
+       for (;;) {
+         if (bC < 0) return new Gl(0, 1);
+         if (bC > CC.viewState.docHeight) return new Gl(CC.state.doc.length, -1);
+         if (PC = CC.elementAtHeight(bC), null == aC) break;
+         if (PC.type == UC.Text) {
+           if (aC < 0 ? PC.to < CC.viewport.from : PC.from > CC.viewport.to) break;
+           let DC = CC.docView.coordsAt(aC < 0 ? PC.from : PC.to, aC > 0 ? -1 : 1);
+           if (DC && (aC < 0 ? DC.top <= bC + KC : DC.bottom >= bC + KC)) break
+ ... (18 more added lines; see GitHub link above)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10452-L10456` → after: `L8676-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8676-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8676-L8682) · [Before (L10452-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10452-L10456)

```diff
- 
-       function Tw(WW) {
-         let iW = WW.parent;
-         for (; uo(iW.parent);) iW = iW.parent.parent;
-         return iW.parent
+       if (PC.type != UC.Text) return bC < (PC.top + PC.bottom) / 2 ? new Gl(PC.from, 1) : new Gl(PC.to, -1);
+       let cC = CC.docView.lineAt(PC.from, 2);
+       return cC && cC.length == PC.length || (cC = CC.docView.lineAt(PC.from, -2)), new zl(CC, LC, vC, CC.textDirectionAt(PC.from)).scanTile(cC, PC.from)
+     }
+     class zl {
+       constructor(CC, DC, lC, oC) {
+         this.view = CC, this.x = DC, this.y = lC, this.baseDir = oC, this.line = null, this.spans = null
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10458-L10462` → after: `L8684-L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8684-L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8684-L8685) · [Before (L10458-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10458-L10462)

```diff
- 
-       function Jw(WW, iW) {
-         uo(WW) && (WW = Tw(WW));
-         let OW = iW(WW);
-         return 261 === WW.kind && (WW = WW.parent), WW && 262 === WW.kind && (OW |= iW(WW), WW = WW.parent), WW && 244 === WW.kind && (OW |= iW(WW)), OW
+       bidiSpansAt(CC) {
+         return (!this.line || this.line.from > CC || this.line.to < CC) && (this.line = this.view.state.doc.lineAt(CC), this.spans = this.view.bidiSpans(this.line)), this
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10464-L10466` → after: `L8687-L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8687-L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8687-L8692) · [Before (L10464-L10466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10464-L10466)

```diff
- 
-       function hw(WW) {
-         return Jw(WW, DK)
+       baseDirAt(CC, DC) {
+         let {
+           line: lC,
+           spans: oC
+         } = this.bidiSpansAt(CC);
+         return oC[RD.find(oC, CC - lC.from, -1, DC)].level == this.baseDir
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10468-L10470` → after: `L8694-L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8694-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8694-L8699) · [Before (L10468-L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10468-L10470)

```diff
- 
-       function Hw(WW) {
-         return Jw(WW, VK)
+       dirAt(CC, DC) {
+         let {
+           line: lC,
+           spans: oC
+         } = this.bidiSpansAt(CC);
+         return oC[RD.find(oC, CC - lC.from, -1, DC)].dir
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10472-L10474` → after: `L8701-L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8701-L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8701-L8706) · [Before (L10472-L10474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10472-L10474)

```diff
- 
-       function nw(WW) {
-         return Jw(WW, uw)
+       bidiIn(CC, DC) {
+         let {
+           spans: lC,
+           line: oC
+         } = this.bidiSpansAt(CC);
+         return lC.length > 1 || lC.length && (lC[0].level != this.baseDir || lC[0].to + oC.from < DC)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10476-L10478` → after: `L8708-L8757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8708-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8708-L8757) · [Before (L10476-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10476-L10478)

```diff
- 
-       function uw(WW) {
-         return WW.flags
+       scan(CC, DC) {
+         let lC, oC, aC, PC = 0,
+           AC = CC.length - 1,
+           KC = new Set,
+           LC = this.bidiIn(CC[0], CC[AC]),
+           vC = -1,
+           bC = 1e9;
+         CC: for (; PC < AC;) {
+           let cC = AC - PC,
+             hC = PC + AC >> 1;
+           DC: if (KC.has(hC)) {
+             let CC = PC + Math.floor(Math.random() * cC);
+             for (let DC = 0; DC < cC; DC++) {
+               if (!KC.has(CC)) {
+                 hC = CC;
+                 break DC
+ ... (34 more added lines; see GitHub link above)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10480-L10501` → after: `L8759-L8810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8759-L8810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8759-L8810) · [Before (L10480-L10501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10480-L10501)

```diff
-       var ow = ["cs", "de", "es", "fr", "it", "ja", "ko", "pl", "pt-br", "ru", "tr", "zh-cn", "zh-tw"];
- 
-       function dw(WW, iW, OW) {
-         const mW = WW.toLowerCase(),
-           EW = /^([a-z]+)(?:[_-]([a-z]+))?$/.exec(mW);
-         if (!EW) return void(OW && OW.push(Wy(HL.Locale_must_be_of_the_form_language_or_language_territory_For_example_0_or_1, "en", "ja-jp")));
-         const NW = EW[1],
-           PW = EW[2];
- 
-         function LW(WW, OW, mW) {
-           let EW = WL(RP(EL(iW.getExecutingFilePath())), WW);
-           if (OW && (EW = EW + "-" + OW), EW = iW.resolvePath(WL(EW, "diagnosticMessages.generated.json")), !iW.fileExists(EW)) return !1;
-           let NW = "";
-           try {
-             NW = iW.readFile(EW)
-           } catch {
- ... (6 more removed lines; see GitHub link above)
+       scanText(CC, DC) {
+         let lC = [];
+         for (let PC = 0; PC < CC.length; PC = (0, oC.V)(CC.text, PC)) lC.push(DC + PC);
+         lC.push(DC + CC.length);
+         let aC = this.scan(lC, (oC => {
+           let aC = lC[oC] - DC,
+             PC = lC[oC + 1] - DC;
+           return oD(CC.dom, aC, PC).getClientRects()
+         }));
+         return aC.after ? new Gl(lC[aC.i + 1], -1) : new Gl(lC[aC.i], 1)
+       }
+       scanTile(CC, DC) {
+         if (!CC.length) return new Gl(DC, 1);
+         if (1 == CC.children.length) {
+           let lC = CC.children[0];
+           if (lC.isText()) return this.scanText(lC, DC);
+ ... (36 more added lines; see GitHub link above)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10503` → after: `L8812-L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8812-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8812-L8813) · [Before (L10503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10503)

```diff
-           return !0
+           let AC = hl.get(PC);
+           (aC && AC ? aC.breakAfter : (aC ? aC.breakAfter : mC(oC)) || mC(PC) && ("BR" != oC.nodeName || (null === aC || void 0 === aC ? void 0 : aC.isWidget())) && this.text.length > CC) && !Co(PC, DC) && this.lineBreak(), oC = PC
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10505-L10511` → after: `L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8815) · [Before (L10505-L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10505-L10511)

```diff
-         yW(ow, mW) && !LW(NW, PW, OW) && LW(NW, void 0, OW), pO(WW)
-       }
- 
-       function ew(WW, iW) {
-         if (WW)
-           for (; void 0 !== WW.original;) WW = WW.original;
-         return WW && iW ? iW(WW) ? WW : void 0 : WW
+         return this.findPointBefore(lC, DC), this
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10513-L10519` → after: `L8817-L8826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8817-L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8817-L8826) · [Before (L10513-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10513-L10519)

```diff
- 
-       function vw(WW, iW) {
-         for (; WW;) {
-           const OW = iW(WW);
-           if ("quit" === OW) return;
-           if (OW) return WW;
-           WW = WW.parent
+       readTextNode(CC) {
+         let DC = CC.nodeValue;
+         for (let lC of this.points) lC.node == CC && (lC.pos = this.text.length + Math.min(lC.offset, DC.length));
+         for (let lC = 0, oC = this.lineSeparator ? null : /\r\n?|\n/g;;) {
+           let aC, PC = -1,
+             AC = 1;
+           if (this.lineSeparator ? (PC = DC.indexOf(this.lineSeparator, lC), AC = this.lineSeparator.length) : (aC = oC.exec(DC)) && (PC = aC.index, AC = aC[0].length), this.append(DC.slice(lC, PC < 0 ? DC.length : PC)), PC < 0) break;
+           if (this.lineBreak(), AC > 1)
+             for (let DC of this.points) DC.node == CC && DC.pos > this.text.length && (DC.pos -= AC - 1);
+           lC = PC + AC
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10522-L10524` → after: `L8829-L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8829-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8829-L8835) · [Before (L10522-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10522-L10524)

```diff
- 
-       function gw(WW) {
-         return 0 === (16 & WW.flags)
+       readNode(CC) {
+         let DC = hl.get(CC),
+           lC = DC && DC.overrideDOMText;
+         if (null != lC) {
+           this.findPointInside(CC, lC.length);
+           for (let CC = lC.iter(); !CC.next().done;) CC.lineBreak ? this.lineBreak() : this.append(CC.value)
+         } else 3 == CC.nodeType ? this.readTextNode(CC) : "BR" == CC.nodeName ? CC.nextSibling && this.lineBreak() : 1 == CC.nodeType && this.readRange(CC.firstChild, null)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10526-L10532` → after: `L8837-L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8837-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8837-L8838) · [Before (L10526-L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10526-L10532)

```diff
- 
-       function Dw(WW, iW) {
-         if (void 0 === WW || gw(WW)) return WW;
-         for (WW = WW.original; WW;) {
-           if (gw(WW)) return !iW || iW(WW) ? WW : void 0;
-           WW = WW.original
-         }
+       findPointBefore(CC, DC) {
+         for (let lC of this.points) lC.node == CC && CC.childNodes[lC.offset] == DC && (lC.pos = this.text.length)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10534-L10536` → after: `L8840-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8840-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8840-L8841) · [Before (L10534-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10534-L10536)

```diff
- 
-       function Vw(WW) {
-         return WW.length >= 2 && 95 === WW.charCodeAt(0) && 95 === WW.charCodeAt(1) ? "_" + WW : WW
+       findPointInside(CC, DC) {
+         for (let lC of this.points)(3 == CC.nodeType ? lC.node == CC : CC.contains(lC.node)) && (lC.pos = this.text.length + (pl(CC, lC.node, lC.offset) ? DC : 0))
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10539-L10541` → after: `L8845-L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8845-L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8845-L8849) · [Before (L10539-L10541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10539-L10541)

```diff
-       function pw(WW) {
-         const iW = WW;
-         return iW.length >= 3 && 95 === iW.charCodeAt(0) && 95 === iW.charCodeAt(1) && 95 === iW.charCodeAt(2) ? iW.substr(1) : iW
+     function pl(CC, DC, lC) {
+       for (;;) {
+         if (!DC || lC < GC(DC)) return !1;
+         if (DC == CC) return !0;
+         lC = WC(DC) + 1, DC = DC.parentNode
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10544-L10545` → after: `L8853-L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8853-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8853-L8858) · [Before (L10544-L10545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10544-L10545)

```diff
-       function fw(WW) {
-         return pw(WW.escapedText)
+     function Co(CC, DC) {
+       let lC;
+       for (; CC != DC && CC; CC = CC.nextSibling) {
+         let DC = hl.get(CC);
+         if (!(null === DC || void 0 === DC ? void 0 : DC.isWidget())) return !1;
+         DC && (lC || (lC = [])).push(DC)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10547-L10550` → after: `L8860-L8918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8860-L8918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8860-L8918) · [Before (L10547-L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10547-L10550)

```diff
- 
-       function Cw(WW) {
-         const iW = rL(WW.escapedText);
-         return iW ? cO(iW, bs) : void 0
+       if (lC)
+         for (let oC of lC) {
+           let CC = oC.overrideDOMText;
+           if (null === CC || void 0 === CC ? void 0 : CC.length) return !1
+         }
+       return !0
+     }
+     class Do {
+       constructor(CC, DC) {
+         this.node = CC, this.offset = DC, this.pos = -1
+       }
+     }
+     class oo {
+       constructor(CC, DC, lC, aC) {
+         this.typeOver = aC, this.bounds = null, this.text = "", this.domChanged = DC > -1;
+         let {
+ ... (43 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10553-L10554` → after: `L8922-L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R8922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L8922-L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L8922-L9122) · [Before (L10553-L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10553-L10554)

```diff
-       function Xw(WW) {
-         return WW.valueDeclaration && SZ(WW.valueDeclaration) ? fw(WW.valueDeclaration.name) : pw(WW.escapedName)
+     function ao(CC, DC, lC, oC) {
+       if (CC.isComposite()) {
+         let aC = -1,
+           PC = -1,
+           AC = -1,
+           KC = -1;
+         for (let LC = 0, vC = oC, bC = oC; LC < CC.children.length; LC++) {
+           let oC = CC.children[LC],
+             cC = vC + oC.length;
+           if (vC < DC && cC > lC) return ao(oC, DC, lC, vC);
+           if (cC >= DC && -1 == aC && (aC = LC, PC = vC), vC > lC && oC.dom.parentNode == CC.dom) {
+             AC = LC, KC = bC;
+             break
+           }
+           bC = cC, vC = cC + oC.breakAfter
+         }
+ ... (185 more added lines; see GitHub link above)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10556-L10558` → after: `L9124-L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9124-L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9124-L9125) · [Before (L10556-L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10556-L10558)

```diff
- 
-       function Bw(WW) {
-         const iW = WW.parent.parent;
+       runHandlers(CC, DC) {
+         let lC = this.handlers[CC];
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10560-L10578` → after: `L9127-L9133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9127-L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9127-L9133) · [Before (L10560-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10560-L10578)

```diff
-           if (Cx(iW)) return qw(iW);
-           switch (iW.kind) {
-             case 244:
-               if (iW.declarationList && iW.declarationList.declarations[0]) return qw(iW.declarationList.declarations[0]);
-               break;
-             case 245:
-               let WW = iW.expression;
-               switch (227 === WW.kind && 64 === WW.operatorToken.kind && (WW = WW.left), WW.kind) {
-                 case 212:
-                   return WW.name;
-                 case 213:
-                   const iW = WW.argumentExpression;
-                   if (yu(iW)) return iW
-               }
-               break;
-             case 218:
- ... (3 more removed lines; see GitHub link above)
+           for (let CC of lC.observers) CC(this.view, DC);
+           for (let CC of lC.handlers) {
+             if (DC.defaultPrevented) break;
+             if (CC(this.view, DC)) {
+               DC.preventDefault();
+               break
+             }
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10582-L10585` → after: `L9137-L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9137-L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9137-L9149) · [Before (L10582-L10585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10582-L10585)

```diff
- 
-       function qw(WW) {
-         const iW = rw(WW);
-         return iW && yu(iW) ? iW : void 0
+       ensureHandlers(CC) {
+         let DC = co(CC),
+           lC = this.handlers,
+           oC = this.view.contentDOM;
+         for (let aC in DC)
+           if ("scroll" != aC) {
+             let CC = !DC[aC].handlers.length,
+               PC = lC[aC];
+             PC && CC != !PC.handlers.length && (oC.removeEventListener(aC, this.handleEvent), PC = null), PC || oC.addEventListener(aC, this.handleEvent, {
+               passive: CC
+             })
+           } for (let aC in lC) "scroll" == aC || DC[aC] || oC.removeEventListener(aC, this.handleEvent);
+         this.handlers = DC
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10587-L10589` → after: `L9151-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9151-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9151-L9155) · [Before (L10587-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10587-L10589)

```diff
- 
-       function Rw(WW, iW) {
-         return !(!Iw(WW) || !yu(WW.name) || fw(WW.name) !== fw(iW)) || !(!jd(WW) || !IW(WW.declarationList.declarations, (WW => Rw(WW, iW))))
+       keydown(CC) {
+         if (this.lastKeyCode = CC.keyCode, this.lastKeyTime = Date.now(), 9 == CC.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
+         if (this.tabFocusMode > 0 && 27 != CC.keyCode && Qo.indexOf(CC.keyCode) < 0 && (this.tabFocusMode = -1), wC.android && wC.chrome && !CC.synthetic && (13 == CC.keyCode || 8 == CC.keyCode)) return this.view.observer.delayAndroidKey(CC.key, CC.keyCode), !0;
+         let DC;
+         return !wC.ios || CC.synthetic || CC.altKey || CC.metaKey || CC.shiftKey || !((DC = ho.find((DC => DC.keyCode == CC.keyCode))) && !CC.ctrlKey || ko.indexOf(CC.key) > -1 && CC.ctrlKey) ? (229 != CC.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = DC  … [truncated]
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10591-L10593` → after: `L9157-L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9157-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9157-L9159) · [Before (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10591-L10593)

```diff
- 
-       function Gw(WW) {
-         return WW.name || Bw(WW)
+       flushIOSKey(CC) {
+         let DC = this.pendingIOSKey;
+         return !!DC && (!("Enter" == DC.key && CC && CC.from < CC.to && /^\S+$/.test(CC.insert.toString())) && (this.pendingIOSKey = void 0, aD(this.view.contentDOM, DC.key, DC.keyCode, DC instanceof KeyboardEvent ? DC : void 0)))
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10595-L10597` → after: `L9161-L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9161-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9161-L9162) · [Before (L10595-L10597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10595-L10597)

```diff
- 
-       function Iw(WW) {
-         return !!WW.name
+       ignoreDuringComposition(CC) {
+         return !(!/^key/.test(CC.type) || CC.synthetic) && (this.composing > 0 || !!(wC.safari && !wC.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10599-L10643` → after: `L9164-L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9164-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9164-L9165) · [Before (L10599-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10599-L10643)

```diff
- 
-       function aw(WW) {
-         switch (WW.kind) {
-           case 80:
-             return WW;
-           case 349:
-           case 342: {
-             const {
-               name: iW
-             } = WW;
-             if (167 === iW.kind) return iW.right;
-             break
-           }
-           case 214:
-           case 227: {
-             const iW = WW;
- ... (29 more removed lines; see GitHub link above)
+       startMouseSelection(CC) {
+         this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = CC
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10645-L10647` → after: `L9167-L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9167-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9167-L9171) · [Before (L10645-L10647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10645-L10647)

```diff
- 
-       function rw(WW) {
-         if (void 0 !== WW) return aw(WW) || (Xo(WW) || Bo(WW) || md(WW) ? zw(WW) : void 0)
+       update(CC) {
+         this.view.observer.update(CC), this.mouseSelection && this.mouseSelection.update(CC), this.draggedContent && CC.docChanged && (this.draggedContent = this.draggedContent.map(CC.changes)), CC.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
+       }
+       destroy() {
+         this.mouseSelection && this.mouseSelection.destroy()
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10650-L10656` → after: `L9175-L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9175-L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9175-L9180) · [Before (L10650-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10650-L10656)

```diff
-       function zw(WW) {
-         if (WW.parent) {
-           if (oe(WW.parent) || uo(WW.parent)) return WW.parent.name;
-           if (zo(WW.parent) && WW === WW.parent.right) {
-             if (yu(WW.parent.left)) return WW.parent.left;
-             if (yY(WW.parent.left)) return rU(WW.parent.left)
-           } else if (vd(WW.parent) && yu(WW.parent.name)) return WW.parent.name
+     function bo(CC, DC) {
+       return (lC, oC) => {
+         try {
+           return DC.call(CC, oC, lC)
+         } catch (aC) {
+           mD(lC.state, aC)
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10660-L10662` → after: `L9185-L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9185-L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9185-L9186) · [Before (L10660-L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10660-L10662)

```diff
-       function Fw(WW) {
-         if (dK(WW)) return hW(WW.modifiers, qu)
-       }
+     function co(CC) {
+       let DC = Object.create(null);
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10665` → after: `L9189-L9192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9189-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9189-L9192) · [Before (L10665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10665)

```diff
-         if (yK(WW, 98303)) return hW(WW.modifiers, hZ)
+         return DC[CC] || (DC[CC] = {
+           observers: [],
+           handlers: []
+         })
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10667-L10677` → after: `L9194-L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9194-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9194-L9350) · [Before (L10667-L10677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10667-L10677)

```diff
- 
-       function Wt(WW, iW) {
-         if (WW.name) {
-           if (yu(WW.name)) {
-             const OW = WW.name.escapedText;
-             return nt(WW.parent, iW).filter((WW => bv(WW) && yu(WW.name) && WW.name.escapedText === OW))
-           } {
-             const OW = WW.parent.parameters.indexOf(WW);
-             sm.assert(OW > -1, "Parameters should always be in their parents' parameter list");
-             const mW = nt(WW.parent, iW).filter(bv);
-             if (OW < mW.length) return [mW[OW]]
+       for (let oC of CC) {
+         let CC = oC.spec,
+           DC = CC && CC.plugin.domEventHandlers,
+           aC = CC && CC.plugin.domEventObservers;
+         if (DC)
+           for (let PC in DC) {
+             let CC = DC[PC];
+             CC && lC(PC).handlers.push(bo(oC.value, CC))
+           }
+         if (aC)
+           for (let PC in aC) {
+             let CC = aC[PC];
+             CC && lC(PC).observers.push(bo(oC.value, CC))
+           }
+       }
+       for (let oC in io) lC(oC).handlers.push(io[oC]);
+ ... (141 more added lines; see GitHub link above)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10682-L10684` → after: `L9659-L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9659-L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9659-L9665) · [Before (L10682-L10684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10682-L10684)

```diff
- 
-       function it(WW) {
-         return Wt(WW, !1)
+       let aC;
+       if (wC.chrome && wC.android && (aC = ho.find((CC => CC.inputType == DC.inputType))) && (CC.observer.delayAndroidKey(aC.key, aC.keyCode), "Backspace" == aC.key || "Delete" == aC.key)) {
+         let DC = (null === (oC = window.visualViewport) || void 0 === oC ? void 0 : oC.height) || 0;
+         setTimeout((() => {
+           var lC;
+           ((null === (lC = window.visualViewport) || void 0 === lC ? void 0 : lC.height) || 0) > DC + 10 && CC.hasFocus && (CC.contentDOM.blur(), CC.focus())
+         }), 100)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10687-L10688` → after: `L9673-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9673-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9673-L9678) · [Before (L10687-L10688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10687-L10688)

```diff
-       function Ot(WW) {
-         return Wt(WW, !0)
+     function to() {
+       qo = !1
+     }
+     class Fo {
+       constructor(CC) {
+         this.lineWrapping = CC, this.doc = oC.J.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10690-L10693` → after: `L9680-L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9680-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9680-L9682) · [Before (L10690-L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10690-L10693)

```diff
- 
-       function mt(WW, iW) {
-         const OW = WW.name.escapedText;
-         return nt(WW.parent, iW).filter((WW => sv(WW) && WW.typeParameters.some((WW => WW.name.escapedText === OW))))
+       heightForGap(CC, DC) {
+         let lC = this.doc.lineAt(DC).number - this.doc.lineAt(CC).number + 1;
+         return this.lineWrapping && (lC += Math.max(0, Math.ceil((DC - CC - lC * this.lineLength * .5) / this.lineLength))), this.lineHeight * lC
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10695-L10697` → after: `L9684-L9686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9684-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9684-L9686) · [Before (L10695-L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10695-L10697)

```diff
- 
-       function Et(WW) {
-         return mt(WW, !1)
+       heightForLine(CC) {
+         if (!this.lineWrapping) return this.lineHeight;
+         return (1 + Math.max(0, Math.ceil((CC - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10699-L10701` → after: `L9688-L9689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9688-L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9688-L9689) · [Before (L10699-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10699-L10701)

```diff
- 
-       function Nt(WW) {
-         return mt(WW, !0)
+       setDoc(CC) {
+         return this.doc = CC, this
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10703-L10705` → after: `L9691-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9691-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9691-L9692) · [Before (L10703-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10703-L10705)

```diff
- 
-       function Pt(WW) {
-         return !!ot(WW, bv)
+       mustRefreshForWrapping(CC) {
+         return eo.indexOf(CC) > -1 != this.lineWrapping
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10707-L10709` → after: `L9694-L9700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9694-L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9694-L9700) · [Before (L10707-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10707-L10709)

```diff
- 
-       function Lt(WW) {
-         return ot(WW, Ov)
+       mustRefreshForHeights(CC) {
+         let DC = !1;
+         for (let lC = 0; lC < CC.length; lC++) {
+           let oC = CC[lC];
+           oC < 0 ? lC++ : this.heightSamples[Math.floor(10 * oC)] || (DC = !0, this.heightSamples[Math.floor(10 * oC)] = !0)
+         }
+         return DC
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10711-L10713` → after: `L9702-L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9702-L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9702-L9712) · [Before (L10711-L10713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10711-L10713)

```diff
- 
-       function ct(WW) {
-         return dt(WW, Yv)
+       refresh(CC, DC, lC, oC, aC, PC) {
+         let AC = eo.indexOf(CC) > -1,
+           KC = Math.abs(DC - this.lineHeight) > .3 || this.lineWrapping != AC || Math.abs(lC - this.charWidth) > .1;
+         if (this.lineWrapping = AC, this.lineHeight = DC, this.charWidth = lC, this.textHeight = oC, this.lineLength = aC, KC) {
+           this.heightSamples = {};
+           for (let CC = 0; CC < PC.length; CC++) {
+             let DC = PC[CC];
+             DC < 0 ? CC++ : this.heightSamples[Math.floor(10 * DC)] = !0
+           }
+         }
+         return KC
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10715-L10717` → after: `L9714-L9717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9714-L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9714-L9717) · [Before (L10715-L10717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10715-L10717)

```diff
- 
-       function wt(WW) {
-         return ot(WW, Ev)
+     }
+     class Jo {
+       constructor(CC, DC) {
+         this.from = CC, this.heights = DC, this.index = 0
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10719-L10721` → after: `L9719-L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9719-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9719-L9720) · [Before (L10719-L10721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10719-L10721)

```diff
- 
-       function tt(WW) {
-         return ot(WW, Pv)
+       get more() {
+         return this.index < this.heights.length
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10723-L10725` → after: `L9722-L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9722-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9722-L9725) · [Before (L10723-L10725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10723-L10725)

```diff
- 
-       function Zt(WW) {
-         return ot(WW, Pv, !0)
+     }
+     class Oo {
+       constructor(CC, DC, lC, oC, aC) {
+         this.from = CC, this.length = DC, this.top = lC, this.height = oC, this._content = aC
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10727-L10729` → after: `L9727-L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9727-L9728) · [Before (L10727-L10729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10727-L10729)

```diff
- 
-       function xt(WW) {
-         return ot(WW, Lv)
+       get type() {
+         return "number" == typeof this._content ? UC.Text : Array.isArray(this._content) ? this._content : this._content.type
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10731-L10733` → after: `L9730-L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9730-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9730-L9731) · [Before (L10731-L10733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10731-L10733)

```diff
- 
-       function lt(WW) {
-         return ot(WW, Lv, !0)
+       get to() {
+         return this.from + this.length
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10735-L10737` → after: `L9733-L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9733-L9734) · [Before (L10735-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10735-L10737)

```diff
- 
-       function At(WW) {
-         return ot(WW, cv)
+       get bottom() {
+         return this.top + this.height
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10739-L10741` → after: `L9736-L9737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9736-L9737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9736-L9737) · [Before (L10739-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10739-L10741)

```diff
- 
-       function bt(WW) {
-         return ot(WW, cv, !0)
+       get widget() {
+         return this._content instanceof IC ? this._content.widget : null
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10743-L10745` → after: `L9739-L9740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9739-L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9739-L9740) · [Before (L10743-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10743-L10745)

```diff
- 
-       function jt(WW) {
-         return ot(WW, wv)
+       get widgetLineBreaks() {
+         return "number" == typeof this._content ? this._content : 0
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10747-L10749` → after: `L9742-L9744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9742-L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9742-L9744) · [Before (L10747-L10749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10747-L10749)

```diff
- 
-       function Ut(WW) {
-         return ot(WW, wv, !0)
+       join(CC) {
+         let DC = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(CC._content) ? CC._content : [CC]);
+         return new Oo(this.from, this.length + CC.length, this.top, this.height + CC.height, DC)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10751-L10753` → after: `L9746-L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9746-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9746-L9754) · [Before (L10751-L10753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10751-L10753)

```diff
- 
-       function kt(WW) {
-         return ot(WW, tv, !0)
+     }
+     var Vo = function(CC) {
+       return CC[CC.ByPos = 0] = "ByPos", CC[CC.ByHeight = 1] = "ByHeight", CC[CC.ByPosNoHeight = 2] = "ByPosNoHeight", CC
+     }(Vo || (Vo = {}));
+     const Ho = .001;
+     class Wo {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.length = CC, this.height = DC, this.flags = lC
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10755-L10757` → after: `L9756-L9757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9756-L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9756-L9757) · [Before (L10755-L10757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10755-L10757)

```diff
- 
-       function st(WW) {
-         return ot(WW, xv)
+       get outdated() {
+         return (2 & this.flags) > 0
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10759-L10761` → after: `L9759-L9760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9759-L9760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9759-L9760) · [Before (L10759-L10761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10759-L10761)

```diff
- 
-       function Mt(WW) {
-         return ot(WW, xv, !0)
+       set outdated(CC) {
+         this.flags = (CC ? 2 : 0) | -3 & this.flags
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10763-L10765` → after: `L9762-L9763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9762-L9763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9762-L9763) · [Before (L10763-L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10763-L10765)

```diff
- 
-       function Kt(WW) {
-         return ot(WW, Av)
+       setHeight(CC) {
+         this.height != CC && (Math.abs(this.height - CC) > Ho && (qo = !0), this.height = CC)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10767-L10777` → after: `L9765-L9766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9765-L9766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9765-L9766) · [Before (L10767-L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10767-L10777)

```diff
- 
-       function St(WW) {
-         return ot(WW, Uv)
-       }
- 
-       function Yt(WW) {
-         return ot(WW, jv)
-       }
- 
-       function yt(WW) {
-         return ot(WW, sv)
+       replace(CC, DC, lC) {
+         return Wo.of(lC)
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10779-L10791` → after: `L9768-L9769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9768-L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9768-L9769) · [Before (L10779-L10791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10779-L10791)

```diff
- 
-       function Tt(WW) {
-         return ot(WW, yv)
-       }
- 
-       function Jt(WW) {
-         const iW = ot(WW, kv);
-         if (iW && iW.typeExpression && iW.typeExpression.type) return iW
-       }
- 
-       function ht(WW) {
-         let iW = ot(WW, kv);
-         return !iW && Bu(WW) && (iW = MW(it(WW), (WW => !!WW.typeExpression))), iW && iW.typeExpression && iW.typeExpression.type
+       decomposeLeft(CC, DC) {
+         DC.push(this)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10793-L10805` → after: `L9771-L9772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9771-L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9771-L9772) · [Before (L10793-L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10793-L10805)

```diff
- 
-       function Ht(WW) {
-         const iW = Yt(WW);
-         if (iW && iW.typeExpression) return iW.typeExpression.type;
-         const OW = Jt(WW);
-         if (OW && OW.typeExpression) {
-           const WW = OW.typeExpression.type;
-           if (co(WW)) {
-             const iW = MW(WW.members, Wo);
-             return iW && iW.type
-           }
-           if (No(WW) || re(WW)) return WW.type
-         }
+       decomposeRight(CC, DC) {
+         DC.push(this)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10807-L10814` → after: `L9774-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9774-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9774-L9817) · [Before (L10807-L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10807-L10814)

```diff
- 
-       function nt(WW, iW) {
-         var OW;
-         if (!Sk(WW)) return wW;
-         let mW = null == (OW = WW.jsDoc) ? void 0 : OW.jsDocCache;
-         if (void 0 === mW || iW) {
-           const OW = Yk(WW, iW);
-           sm.assert(OW.length < 2 || OW[0] !== OW[1]), mW = vW(OW, (WW => Qe(WW) ? WW.tags : WW)), iW || (WW.jsDoc ?? (WW.jsDoc = []), WW.jsDoc.jsDocCache = mW)
+       applyChanges(CC, DC, lC, oC) {
+         let aC = this,
+           PC = lC.doc;
+         for (let AC = oC.length - 1; AC >= 0; AC--) {
+           let {
+             fromA: KC,
+             toA: LC,
+             fromB: vC,
+             toB: bC
+           } = oC[AC], cC = aC.lineAt(KC, Vo.ByPosNoHeight, lC.setDoc(DC), 0, 0), hC = cC.to >= LC ? cC : aC.lineAt(LC, Vo.ByPosNoHeight, lC, 0, 0);
+           for (bC += hC.to - LC, LC = hC.to; AC > 0 && cC.from <= oC[AC - 1].toA;) KC = oC[AC - 1].fromA, vC = oC[AC - 1].fromB, AC--, KC < cC.from && (cC = aC.lineAt(KC, Vo.ByPosNoHeight, lC, 0, 0));
+           vC += cC.from - KC, KC = cC.from;
+           let kC = po.build(lC.setDoc(PC), CC, vC, bC);
+           aC = mo(aC, aC.replace(KC, LC, kC))
+         }
+         return aC.updateHeight(lC, 0)
+ ... (28 more added lines; see GitHub link above)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10816-L10820` → after: `L9819-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9819-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9819-L9820) · [Before (L10816-L10820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10816-L10820)

```diff
-         return mW
-       }
- 
-       function ut(WW) {
-         return nt(WW, !1)
+         let PC = 0;
+         return null == CC[DC - 1] ? (PC = 1, DC--) : null == CC[DC] && (PC = 1, lC++), new Yo(Wo.of(CC.slice(0, DC)), PC, Wo.of(CC.slice(lC)))
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10823-L10824` → after: `L9824-L9831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9824-L9831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9824-L9831) · [Before (L10823-L10824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10823-L10824)

```diff
-       function ot(WW, iW, OW) {
-         return MW(nt(WW, OW), iW)
+     function mo(CC, DC) {
+       return CC == DC ? CC : (CC.constructor != DC.constructor && (qo = !0), DC)
+     }
+     Wo.prototype.size = 1;
+     const fo = TC.replace({});
+     class Go extends Wo {
+       constructor(CC, DC, lC) {
+         super(CC, DC), this.deco = lC, this.spaceAbove = 0
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10826-L10828` → after: `L9833-L9834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9833-L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9833-L9834) · [Before (L10826-L10828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10826-L10828)

```diff
- 
-       function dt(WW, iW) {
-         return ut(WW).filter(iW)
+       mainBlock(CC, DC) {
+         return new Oo(DC, this.length, CC + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10830-L10832` → after: `L9836-L9837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9836-L9837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9836-L9837) · [Before (L10830-L10832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10830-L10832)

```diff
- 
-       function et(WW, iW) {
-         return ut(WW).filter((WW => WW.kind === iW))
+       blockAt(CC, DC, lC, oC) {
+         return this.spaceAbove && CC < lC + this.spaceAbove ? new Oo(oC, 0, lC, this.spaceAbove, fo) : this.mainBlock(lC, oC)
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10834-L10841` → after: `L9839-L9841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9839-L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9839-L9841) · [Before (L10834-L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10834-L10841)

```diff
- 
-       function vt(WW) {
-         return "string" === typeof WW ? WW : null == WW ? void 0 : WW.map((WW => 322 === WW.kind ? WW.text : function(WW) {
-           const iW = 325 === WW.kind ? "link" : 326 === WW.kind ? "linkcode" : "linkplain",
-             OW = WW.name ? sb(WW.name) : "",
-             mW = WW.name && ("" === WW.text || WW.text.startsWith("://")) ? "" : " ";
-           return `{@${iW} ${OW}${mW}${WW.text}}`
-         }(WW))).join("")
+       lineAt(CC, DC, lC, oC, aC) {
+         let PC = this.mainBlock(oC, aC);
+         return this.spaceAbove ? this.blockAt(0, lC, oC, aC).join(PC) : PC
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10843-L10861` → after: `L9843-L9844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9843-L9844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9843-L9844) · [Before (L10843-L10861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10843-L10861)

```diff
- 
-       function gt(WW) {
-         if (iv(WW)) {
-           if (Zv(WW.parent)) {
-             const iW = ek(WW.parent);
-             if (iW && ZW(iW.tags)) return vW(iW.tags, (WW => sv(WW) ? WW.typeParameters : void 0))
-           }
-           return wW
-         }
-         if (bk(WW)) return sm.assert(321 === WW.parent.kind), vW(WW.parent.tags, (WW => sv(WW) ? WW.typeParameters : void 0));
-         if (WW.typeParameters) return WW.typeParameters;
-         if (Yg(WW) && WW.typeParameters) return WW.typeParameters;
-         if (bU(WW)) {
-           const iW = lK(WW);
-           if (iW.length) return iW;
-           const OW = ht(WW);
- ... (3 more removed lines; see GitHub link above)
+       forEachLine(CC, DC, lC, oC, aC, PC) {
+         CC <= aC + this.length && DC >= aC && PC(this.lineAt(0, Vo.ByPos, lC, oC, aC))
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10863-L10865` → after: `L9846-L9848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9846-L9848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9846-L9848) · [Before (L10863-L10865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10863-L10865)

```diff
- 
-       function Dt(WW) {
-         return WW.constraint ? WW.constraint : sv(WW.parent) && WW === WW.parent.typeParameters[0] ? WW.parent.constraint : void 0
+       setMeasuredHeight(CC) {
+         let DC = CC.heights[CC.index++];
+         DC < 0 ? (this.spaceAbove = -DC, DC = CC.heights[CC.index++]) : this.spaceAbove = 0, this.setHeight(DC)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10867-L10869` → after: `L9850-L9853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9850-L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9850-L9853) · [Before (L10867-L10869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10867-L10869)

```diff
- 
-       function Vt(WW) {
-         return 80 === WW.kind || 81 === WW.kind
+       updateHeight(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 3 ? arguments[3] : void 0;
+         return lC && lC.from <= DC && lC.more && this.setMeasuredHeight(lC), this.outdated = !1, this
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10871-L10873` → after: `L9855-L9856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9855-L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9855-L9856) · [Before (L10871-L10873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10871-L10873)

```diff
- 
-       function pt(WW) {
-         return 179 === WW.kind || 178 === WW.kind
+       toString() {
+         return `block(${this.length})`
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10875-L10877` → after: `L9858-L9861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9858-L9861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9858-L9861) · [Before (L10875-L10877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10875-L10877)

```diff
- 
-       function ft(WW) {
-         return vo(WW) && !!(64 & WW.flags)
+     }
+     class go extends Go {
+       constructor(CC, DC, lC) {
+         super(CC, DC, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = lC
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10879-L10881` → after: `L9863-L9864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9863-L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9863-L9864) · [Before (L10879-L10881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10879-L10881)

```diff
- 
-       function Ct(WW) {
-         return go(WW) && !!(64 & WW.flags)
+       mainBlock(CC, DC) {
+         return new Oo(DC, this.length, CC + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10883-L10885` → after: `L9866-L9868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9866-L9868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9866-L9868) · [Before (L10883-L10885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10883-L10885)

```diff
- 
-       function Xt(WW) {
-         return Do(WW) && !!(64 & WW.flags)
+       replace(CC, DC, lC) {
+         let oC = lC[0];
+         return 1 == lC.length && (oC instanceof go || oC instanceof zo && 4 & oC.flags) && Math.abs(this.length - oC.length) < 10 ? (oC instanceof zo ? oC = new go(oC.length, this.height, this.spaceAbove) : oC.height = this.height, this.outdated || (oC.outdated = !1), oC) : Wo.of … [truncated]
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10887-L10890` → after: `L9870-L9874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9870-L9874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9870-L9874) · [Before (L10887-L10890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10887-L10890)

```diff
- 
-       function Bt(WW) {
-         const iW = WW.kind;
-         return !!(64 & WW.flags) && (212 === iW || 213 === iW || 214 === iW || 236 === iW)
+       updateHeight(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           oC = arguments.length > 3 ? arguments[3] : void 0;
+         return oC && oC.from <= DC && oC.more ? this.setMeasuredHeight(oC) : (lC || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, CC.heightForLine(this.length - this.collapsed)) + this.breaks * CC.lineHeight)), this.outdated = !1, this
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10892-L10894` → after: `L9876-L9877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9876-L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9876-L9877) · [Before (L10892-L10894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10892-L10894)

```diff
- 
-       function qt(WW) {
-         return Bt(WW) && !cd(WW) && !!WW.questionDotToken
+       toString() {
+         return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10896-L10898` → after: `L9879-L9882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9879-L9882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9879-L9882) · [Before (L10896-L10898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10896-L10898)

```diff
- 
-       function Rt(WW) {
-         return qt(WW.parent) && WW.parent.expression === WW
+     }
+     class zo extends Wo {
+       constructor(CC) {
+         super(CC, 0)
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/617.js` (Changed code · before: `L10900-L10902` → after: `L9884-L9898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56R9884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f49c19d2e9fbe846d33f73c218927124a4db2abce3fc9f5ec676e6816ce5fa56) · [After (L9884-L9898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/617.js#L9884-L9898) · [Before (L10900-L10902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/617.js#L10900-L10902)

```diff
- 
-       function Gt(WW) {
-         return !Bt(WW.parent) || qt(WW.parent) || WW !== WW.parent.expression
+       heightMetrics(CC, DC) {
+         let lC, oC = CC.doc.lineAt(DC).number,
+           aC = CC.doc.lineAt(DC + this.length).number,
+           PC = aC - oC + 1,
+           AC = 0;
+         if (CC.lineWrapping) {
+           let DC = Math.min(this.height, CC.lineHeight * PC);
+           lC = DC / PC, this.length > PC + 1 && (AC = (this.height - DC) / (this.length - PC - 1))
+         } else lC = this.height / PC;
+         return {
+           firstLine: oC,
+           lastLine: aC,
+           perLine: lC,
+           perChar: AC
+         }
```
