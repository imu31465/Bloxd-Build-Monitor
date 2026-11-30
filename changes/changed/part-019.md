# Changed — Bundle Modifications Report (Part 019 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `19 / 73` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (470 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 65. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1058-L1062` → after: `L1172-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1172-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1172-L1250) · [Before (L1058-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1058-L1062)

```diff
-           return XX
-         },
-         dX = cX();
-       if (aX !== fX.length) throw new Error(`Cannot evaluate #if ${XX}`);
-       return dX
+           var KC;
+           return "undefined" === typeof aC && (aC = CC[oC]), AC.rawCache[oC] = aC, aC
+         }
+         rawBeforeClose(CC) {
+           let DC;
+           return CC.walk((CC => {
+             if (CC.nodes && CC.nodes.length > 0 && "undefined" !== typeof CC.raws.after) return DC = CC.raws.after, DC.includes("\n") && (DC = DC.replace(/[^\n]+$/, "")), !1
+           })), DC && (DC = DC.replace(/\S/g, "")), DC
+         }
+         rawBeforeComment(CC, DC) {
+           let lC;
+           return CC.walkComments((CC => {
+             if ("undefined" !== typeof CC.raws.before) return lC = CC.raws.before, lC.includes("\n") && (lC = lC.replace(/[^\n]+$/, "")), !1
+           })), "undefined" === typeof lC ? lC = this.raw(DC, null, "beforeDecl") : lC && (lC = lC.replace(/\S/g, "")), lC
+         }
+         rawBeforeDecl(CC, DC) {
+ ... (63 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1085-L1088` → after: `L1253-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1253-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1253-L1256) · [Before (L1085-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1085-L1088)

```diff
-     function PC(XX, RX) {
-       const CX = XX % RX;
-       return CX < 0 ? CX + RX : CX
-     }
+     function jl() {
+       if (jD) return uD;
+       jD = 1;
+       let CC = ul();
```

#### 67. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1090-L1092` → after: `L1258-L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1258-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1258-L1261) · [Before (L1090-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1090-L1092)

```diff
-     function GC(XX, RX, CX) {
-       return fX = PC(XX, XC[0]), aX = PC(RX, XC[1]), nX = PC(CX, XC[2]), fX + XC[0] * (aX + XC[1] * nX);
-       var fX, aX, nX
+       function DC(DC, lC) {
+         new CC(lC).stringify(DC)
+       }
+       return uD = DC, DC.default = DC, uD
```

#### 68. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1095-L1123` → after: `L1264-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1264-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1264-L1270) · [Before (L1095-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1095-L1123)

```diff
-     function NC(XX, RX, CX) {
-       return XX + 8 * (RX + 8 * CX)
-     }
- 
-     function eC(XX, RX, CX) {
-       return XX + 4 * (RX + 4 * CX)
-     }
-     const bC = 65535,
-       QC = 0,
-       TC = 1,
-       uC = 2,
-       jC = 3;
- 
-     function SC(XX) {
-       return Math.ceil(XX * XX / 32)
-     }
- ... (13 more removed lines; see GitHub link above)
+     function Sl() {
+       if (BD) return SD;
+       BD = 1;
+       let {
+         isClean: CC,
+         my: DC
+       } = wl(), lC = ED(), oC = ul(), aC = jl();
```

#### 69. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1125-L1152` → after: `L1272-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1272-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1272-L1281) · [Before (L1125-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1125-L1152)

```diff
-     function mC(XX, RX, CX, fX) {
-       ! function(XX, RX, CX) {
-         const [fX, aX, nX] = [XX[0], XX[1], XX[2]];
-         let AX, oX, iX;
-         Math.abs(aX) < .99 ? (AX = nX, oX = 0, iX = -fX) : (AX = -aX, oX = fX, iX = 0);
-         const LX = Math.hypot(AX, oX, iX);
-         RX[0] = AX / LX, RX[1] = oX / LX, RX[2] = iX / LX, CX[0] = aX * RX[2] - nX * RX[1], CX[1] = nX * RX[0] - fX * RX[2], CX[2] = fX * RX[1] - aX * RX[0]
-       }(fX, yC, kC);
-       const aX = 1 / 32;
-       for (const [nX, AX] of [
-           [0, yC],
-           [4, kC]
-         ]) {
-         for (let CX = 0; CX < 3; CX++) XX[RX + nX + CX] = AX[CX] * aX;
-         XX[RX + nX + 3] = -(AX[0] * CX[0] + AX[1] * CX[1] + AX[2] * CX[2]) * aX
-       }
- ... (12 more removed lines; see GitHub link above)
+       function PC(CC, DC) {
+         let lC = new CC.constructor;
+         for (let oC in CC) {
+           if (!Object.prototype.hasOwnProperty.call(CC, oC)) continue;
+           if ("proxyCache" === oC) continue;
+           let aC = CC[oC],
+             AC = typeof aC;
+           "parent" === oC && "object" === AC ? DC && (lC[oC] = DC) : "source" === oC ? lC[oC] = aC : Array.isArray(aC) ? lC[oC] = aC.map((CC => PC(CC, lC))) : ("object" === AC && null !== aC && (aC = PC(aC)), lC[oC] = aC)
+         }
+         return lC
```

#### 70. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1154-L1241` → after: `L1283-L1298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1283-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1283-L1298) · [Before (L1154-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1154-L1241)

```diff
-       add(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this.parts >= BC || ! function(XX, RX, CX) {
-             const fX = XX[RX],
-               aX = XX[RX + 1],
-               nX = XX[RX + 2],
-               AX = XX[RX + 3],
-               oX = XX[RX + 4],
-               iX = XX[RX + 5],
-               LX = XX[RX + 6],
-               cX = XX[RX + 7],
-               dX = XX[RX + 8],
-               hX = XX[RX + 9],
-               PX = XX[RX + 10],
-               GX = XX[RX + 11],
-               NX = XX[RX + 12],
- ... (72 more removed lines; see GitHub link above)
+       class AC {
+         constructor() {
+           let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[CC] = !1, this[DC] = !0;
+           for (let CC in lC)
+             if ("nodes" === CC) {
+               this.nodes = [];
+               for (let DC of lC[CC]) "function" === typeof DC.clone ? this.append(DC.clone()) : this.append(DC)
+             } else this[CC] = lC[CC]
+         }
+         addToError(CC) {
+           if (CC.postcssNode = this, CC.stack && this.source && /\n\s{4}at /.test(CC.stack)) {
+             let DC = this.source;
+             CC.stack = CC.stack.replace(/\n\s{4}at /, `$&${DC.input.from}:${DC.start.line}:${DC.start.column}$&`)
+           }
+           return CC
```

#### 71. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1243-L1249` → after: `L1300-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1300-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1300-L1381) · [Before (L1243-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1243-L1249)

```diff
-         let AX = 0;
-         for (let iX = 0; iX < 16384; iX++) fX[iX] = AX, AX += RX[iX], RX[iX] = fX[iX];
-         fX[16384] = AX;
-         for (let iX = 0; iX < nX; iX++) {
-           const aX = 4 * iX;
-           for (let nX = CX[aX + 1]; nX <= CX[aX + 3]; nX++)
-             for (let AX = CX[aX]; AX <= CX[aX + 2]; AX++) fX[MC + RX[nX * XX + AX]++] = iX
+         after(CC) {
+           return this.parent.insertAfter(this, CC), this
+         }
+         assign() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           for (let DC in CC) this[DC] = CC[DC];
+           return this
+         }
+         before(CC) {
+           return this.parent.insertBefore(this, CC), this
+         }
+         cleanRaws(CC) {
+           delete this.raws.before, delete this.raws.after, CC || delete this.raws.between
+         }
+         clone() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+ ... (66 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1251-L1260` → after: `L1383-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1383-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1383-L1457) · [Before (L1251-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1251-L1260)

```diff
-         const oX = this.floats;
-         for (let iX = 0; iX < 16384; iX++) {
-           const XX = MC + fX[iX],
-             RX = XX + Math.min(fX[iX + 1] - fX[iX], 64);
-           for (let CX = XX + 1; CX < RX; CX++) {
-             const RX = fX[CX],
-               aX = oX[81934 + RX * VC];
-             let nX = CX - 1;
-             for (; nX >= XX && oX[81934 + fX[nX] * VC] < aX; nX--) fX[nX + 1] = fX[nX];
-             fX[nX + 1] = RX
+         prev() {
+           if (!this.parent) return;
+           let CC = this.parent.index(this);
+           return this.parent.nodes[CC - 1]
+         }
+         rangeBy(CC) {
+           let DC = {
+               column: this.source.start.column,
+               line: this.source.start.line
+             },
+             lC = this.source.end ? {
+               column: this.source.end.column + 1,
+               line: this.source.end.line
+             } : {
+               column: DC.column + 1,
+               line: DC.line
+ ... (59 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1267-L1323` → after: `L1486-L1501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1486-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1486-L1501) · [Before (L1267-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1267-L1323)

```diff
-     function KC(XX) {
-       return Math.min(127, Math.max(0, Math.floor((.5 * XX + .5) * pC)))
-     }
- 
-     function qC(XX, RX, CX, fX, aX) {
-       for (let nX = 0; nX < 4; nX++)
-         for (let AX = 0; AX < 4; AX++) aX[4 * nX + AX] = XX[RX + 4 * nX] * CX[fX + AX] + XX[RX + 4 * nX + 1] * CX[fX + 4 + AX] + XX[RX + 4 * nX + 2] * CX[fX + 8 + AX] + XX[RX + 4 * nX + 3] * CX[fX + 12 + AX]
-     }
- 
-     function lC(XX, RX, CX, fX, aX) {
-       const nX = XX[0] - RX,
-         AX = XX[1] - CX,
-         oX = XX[2] - fX,
-         iX = XX[3] - RX,
-         LX = XX[4] - CX,
-         cX = XX[5] - fX,
- ... (41 more removed lines; see GitHub link above)
+     function Bl() {
+       if (ZD) return sD;
+       ZD = 1;
+       let CC = Sl();
+       class DC extends CC {
+         constructor(CC) {
+           CC && "undefined" !== typeof CC.value && "string" !== typeof CC.value && (CC = {
+             ...CC,
+             value: String(CC.value)
+           }), super(CC), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
+       }
+       return sD = DC, DC.default = DC, sD
```

#### 74. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1326-L1331` → after: `L1504-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1504-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1504-L1523) · [Before (L1326-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1326-L1331)

```diff
-     function wC(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [aX, nX, AX] = XC, [oX, iX, LX] = rR, cX = Math.log2(tR), dX = fX ? "var<private> bloxdSpCrossed: bool;\n" : "", hX = fX ? "\t\t\tbloxdSpCrossed = true;\n" : "";
-       return `@group(${XX.group}) @binding(${XX.GP}) var<storage, read> bloxdSpShadowVoxels: array<u32>;\n@group(${XX.group}) @binding(${XX.special}) var<storage, read> bloxdSpShadowSpecial: array<u32>;\n${CX?"var<private> bloxdSpPlaneTolerance: f32;\n":""}${dX}struct BloxdSpBoxE … [truncated]
+     function sl() {
+       if (TD) return UD;
+       TD = 1;
+       return UD = {
+         nanoid: function() {
+           let CC = "",
+             DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; DC--;) CC += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return CC
+         },
+         customAlphabet: function(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let lC = "",
+               oC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DC;
+             for (; oC--;) lC += CC[Math.random() * CC.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1343-L1344` → after: `L1527-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1527-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1527-L1605) · [Before (L1343-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1343-L1344)

```diff
-       const XX = HC;
-       return `${IC(XX)}${wC(XX,!1,!1,!0)}struct BloxdSpVolumeBox {\n\tlo: vec3i,\n\tfirst: u32,\n\tsize: vec3u,\n}\nstruct BloxdSpVolumeWork {\n\tlight: vec3f,\n\tboxes: u32,\n\tbox: array<BloxdSpVolumeBox, ${DC.d}>,\n}\n@group(${XX.group}) @binding(${XX.work}) var<uniform> bloxd … [truncated]
+       if (MD) return dD;
+       MD = 1;
+       let {
+         SourceMapConsumer: CC,
+         SourceMapGenerator: DC
+       } = iD, {
+         existsSync: lC,
+         readFileSync: oC
+       } = iD, {
+         dirname: aC,
+         join: PC
+       } = iD;
+       class AC {
+         constructor(CC, DC) {
+           if (!1 === DC.map) return;
+           this.loadAnnotation(CC), this.inline = this.startWith(this.annotation, "data:");
+ ... (63 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1349-L1355` → after: `L1608-L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1608-L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1608-L1745) · [Before (L1349-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1349-L1355)

```diff
-     function EC(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       const fX = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${RX.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
-         aX = "trace" === CX || "lit" === CX,
-         nX = "maskEdge" === CX ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
-         AX = aX ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${RX.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-       return `${fX}${XX.sunShadow?`var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${aX?function(){const[XX,RX,CX]=DC.p;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif  … [truncated]
+     function Ul() {
+       if (eD) return ID;
+       eD = 1;
+       let {
+         SourceMapConsumer: CC,
+         SourceMapGenerator: DC
+       } = iD, {
+         fileURLToPath: lC,
+         pathToFileURL: oC
+       } = iD, {
+         isAbsolute: aC,
+         resolve: PC
+       } = iD, {
+         nanoid: AC
+       } = sl(), KC = iD, LC = ED(), vC = Zl(), bC = Symbol("fromOffsetCache"), cC = Boolean(CC && DC), hC = Boolean(PC && aC);
+       class kC {
+ ... (122 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1359-L1360` → after: `L1748-L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1748-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1748-L1926) · [Before (L1359-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1359-L1360)

```diff
-     function rC(XX) {
-       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${XX.texture}) - 1u)))`
+     function Tl() {
+       if (tD) return qD;
+       tD = 1;
+       let {
+         SourceMapConsumer: CC,
+         SourceMapGenerator: DC
+       } = iD, {
+         dirname: lC,
+         relative: oC,
+         resolve: aC,
+         sep: PC
+       } = iD, {
+         pathToFileURL: AC
+       } = iD, KC = Ul(), LC = Boolean(CC && DC), vC = Boolean(lC && aC && oC && PC);
+       return qD = class {
+         constructor(CC, DC, lC, oC) {
+ ... (163 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1364-L1365` → after: `L1929-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1929-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1929-L1938) · [Before (L1364-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1364-L1365)

```diff
-     function Rf(XX) {
-       return `bloxdSpFlags(${XX})`
+     function dl() {
+       if (JD) return FD;
+       JD = 1;
+       let CC = Sl();
+       class DC extends CC {
+         constructor(CC) {
+           super(CC), this.type = "comment"
+         }
+       }
+       return FD = DC, DC.default = DC, FD
```

#### 79. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1369-L1373` → after: `L1941-L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1941-L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1941-L1950) · [Before (L1369-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1369-L1373)

```diff
-     function ff(XX, RX, CX, fX, aX) {
-       const nX = XX.indexOf(RX);
-       if (nX < 0 || XX.indexOf(RX, nX + 1) >= 0) throw new Error(`Lite's ${aX} program changed at the shader pack ${fX} hook: ${nX<0?"no":"more than one"} anchor (lite/${aX}ShaderPack.ts)`);
-       return XX.slice(0, nX) + CX + XX.slice(nX + RX.length)
-     }
+     function Ml() {
+       if (VD) return OD;
+       VD = 1;
+       let CC, DC, lC, oC, {
+           isClean: aC,
+           my: PC
+         } = wl(),
+         AC = Bl(),
+         KC = dl(),
+         LC = Sl();
```

#### 80. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1375-L1376` → after: `L1952-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1952-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1952-L2133) · [Before (L1375-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1375-L1376)

```diff
-     function af(XX) {
-       return XX.sunShadow || XX.airShadow
+       function vC(CC) {
+         return CC.map((CC => (CC.nodes && (CC.nodes = vC(CC.nodes)), delete CC.source, CC)))
+       }
+ 
+       function bC(CC) {
+         if (CC[aC] = !1, CC.proxyOf.nodes)
+           for (let DC of CC.proxyOf.nodes) bC(DC)
+       }
+       class cC extends LC {
+         append() {
+           for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
+           for (let oC of DC) {
+             let CC = this.normalize(oC, this.last);
+             for (let DC of CC) this.proxyOf.nodes.push(DC)
+           }
+           return this.markDirty(), this
+ ... (166 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1379-L1380` → after: `L2136-L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2136-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L2136-L2156) · [Before (L1379-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1379-L1380)

```diff
-     function nf(XX, RX) {
-       return RX && af(XX)
+     function Il() {
+       if (WD) return HD;
+       WD = 1;
+       let CC, DC, lC = Ml();
+       class oC extends lC {
+         constructor(CC) {
+           super({
+             type: "document",
+             ...CC
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new CC(new DC, this, lC).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1387-L1403` → after: `L2159-L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2159-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L2159-L2164) · [Before (L1387-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1387-L1403)

```diff
-     function of(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       if (!af(XX)) return "";
-       if (RX) {
-         const RX = Af,
-           aX = "trace" === CX || "lit" === CX;
-         let nX = "";
-         XX.sunShadow && (nX = aX ? `${wC(RX,!0,"lit"===CX)}${fX=RX,`@group(${fX.group}) @binding(${fX.entities}) var<storage, read> bloxdSpShadowEntities: array<u32>;\n@group(${fX.group}) @binding(${fX.entityGrids}) var<storage, read> bloxdSpShadowEntityGrids: array<u32>;\nfn blo … [truncated]
-           const fX = `@group(${XX}) @binding(${RX}) var bloxdSpShadowMask: texture_2d<f32>;\nvar<private> bloxdSpShadowPixel: vec2i;\n`;
-           return CX ? `${fX}var<private> bloxdSpShadowZ: f32;\nvar<private> bloxdSpShadowDz: vec2f;\n${gC}fn bloxdSpMaskEdge() -> f32 {\n\tlet code = bloxdSpNormalCode(bloxdSpShadowNormal);\n\tlet tolerance = abs(bloxdSpShadowDz.x) + abs(bloxdSpShadowDz.y) + 1e-7;\n\tlet m = text … [truncated]
-         }(RX.group, gR.t, "maskEdge" === CX));
-         const AX = {
-           shadowDirection: `${gR.j}.shadowDirection`,
-           renderOffset: `${gR.j}.renderOffset`,
-           eyePosition: `${gR.j}.eyePosition`
-         };
- ... (1 more removed lines; see GitHub link above)
+     function el() {
+       if (fD) return mD;
+       fD = 1;
+       let CC = {};
+       return mD = function(DC) {
+         CC[DC] || (CC[DC] = !0, "undefined" !== typeof console && console.warn && console.warn(DC))
```

#### 83. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1409-L1418` → after: `L2168-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2168-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L2168-L2188) · [Before (L1409-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1409-L1418)

```diff
-     function Lf(XX, RX, CX, fX) {
-       let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "trace";
-       if (!RX) return "";
-       const nX = (AX = "fragmentInputs.vPositionW", oX = XX.sunShadow ? {
-         normal: CX,
-         flags: fX
-       } : null, `\n\tbloxdSpShadowPosition = ${AX};\n${oX?`\tbloxdSpShadowNormal = normalize(${oX.normal});\n\tbloxdSpShadowEmissive = (${oX.flags} & ${MR.d.emissive}u) != 0u;\n\tbloxdSpShadowFirstPerson = (${oX.flags} & ${MR.j}u) != 0u;\n`:""}`);
-       var AX, oX;
-       return XX.sunShadow && ("mask" === aX || "maskEdge" === aX) ? `${nX}${iX="fragmentInputs.position",LX="maskEdge"===aX,`\n\tbloxdSpShadowPixel = vec2i(${iX}.xy);\n${LX?`\tbloxdSpShadowZ = ${iX}.z;\n\tbloxdSpShadowDz = vec2f(dpdx(${iX}.z), dpdy(${iX}.z));\n`:""}`}` : nX;
-       var iX, LX
+     function ql() {
+       if (gD) return GD;
+       gD = 1;
+       class CC {
+         constructor(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = CC, DC.node && DC.node.source) {
+             let CC = DC.node.rangeBy(DC);
+             this.line = CC.start.line, this.column = CC.start.column, this.endLine = CC.end.line, this.endColumn = CC.end.column
+           }
+           for (let lC in DC) this[lC] = DC[lC]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1424-L1425` → after: `L2191-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2191-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L2191-L2215) · [Before (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1424-L1425)

```diff
-     function Gf(XX) {
-       return `\tvertexOutputs.vPackTexture = ${hf}[min(u32(${XX}), arrayLength(&${hf}) - 1u)];\n`
+     function tl() {
+       if (YD) return zD;
+       YD = 1;
+       let CC = ql();
+       class DC {
+         constructor(CC, DC, lC) {
+           this.processor = CC, this.messages = [], this.root = DC, this.opts = lC, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(DC) {
+           let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           lC.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (lC.plugin = this.lastPlugin.postcssPlugin);
+           let oC = new CC(DC, lC);
+           return this.messages.push(oC), oC
+ ... (9 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1428-L1429` → after: `L2218-L2233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2218-L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L2218-L2233) · [Before (L1428-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1428-L1429)

```diff
-     function Nf(XX) {
-       return void 0 !== XX.uv
+     function Fl() {
+       if (Dl) return Cl;
+       Dl = 1;
+       let CC = Ml();
+       class DC extends CC {
+         constructor(CC) {
+           super(CC), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+       return Cl = DC, DC.default = DC, CC.registerAtRule(DC), Cl
```

#### 86. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1432-L1442` → after: `L2236-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2236-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L2236-L2517) · [Before (L1432-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1432-L1442)

```diff
-     function ef(XX) {
-       if (!XX) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
-       if (Nf(XX)) return function(XX) {
-         const {
-           texture: RX,
-           cells: CX,
-           layers: fX
-         } = XX, aX = `textureDimensions(${RX}, bloxdSpLevel)`, nX = CX ? `max(vec2u(vec2f(${aX}) / ${CX}), vec2u(1u))` : aX, AX = CX ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${nX};\n\tlet bloxdSpIndex = u32( … [truncated]
-         let oX;
-         if (CX)
-           if (1 === fX.length) oX = `\treturn bloxdSpOwnTexel(${fX[0]}, bloxdSpUv, bloxdSpLevel);\n`;
+     function Jl() {
+       if (ol) return ll;
+       ol = 1;
+       let CC, DC, lC = Ml();
+       class oC extends lC {
+         constructor(CC) {
+           super(CC), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(CC, DC, lC) {
+           let oC = super.normalize(CC);
+           if (DC)
+             if ("prepend" === lC) this.nodes.length > 1 ? DC.raws.before = this.nodes[1].raws.before : delete DC.raws.before;
+             else if (this.first !== DC)
+             for (let aC of oC) aC.raws.before = DC.raws.before;
+           return oC
+         }
+ ... (266 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1444-L1460` → after: `L2519-L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2519-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L2519-L2742) · [Before (L1444-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1444-L1460)

```diff
-             const XX = fX.length - 1;
-             oX = `\tvar bloxdSpColour = bloxdSpOwnTexel(${fX[XX]}, bloxdSpUv, bloxdSpLevel);\n\tbloxdSpColour = vec4f(bloxdSpColour.rgb * bloxdSpColour.a, bloxdSpColour.a);\n`;
-             for (let RX = XX - 1; RX >= 0; RX--) oX += `\t{\n\t\tlet bloxdSpLayer = bloxdSpOwnTexel(${fX[RX]}, bloxdSpUv, bloxdSpLevel);\n\t\tbloxdSpColour = vec4f(mix(bloxdSpColour.rgb, bloxdSpLayer.rgb, bloxdSpLayer.a), bloxdSpLayer.a + bloxdSpColour.a * (1.0 - bloxdSpLayer.a)) … [truncated]
-             oX += "\treturn vec4f(bloxdSpColour.rgb / max(bloxdSpColour.a, 0.001), bloxdSpColour.a);\n"
-           }
-         else oX = "\treturn bloxdSpOwnTexel(bloxdSpUv, bloxdSpLevel);\n";
-         return `${XX.id?`var<private> ${tC}: u32;\n`:""}${AX}fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\tlet bloxdSpLevel = ${rC(XX)};\n\treturn ${nX};\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\tif (bloxdSpTextureId  … [truncated]
-       }(XX);
-       const RX = XX,
-         CX = XX => {
-           const CX = XX > 0 ? `bloxdSpLayer - ${RX.layers*XX}u` : "bloxdSpLayer";
-           return `return textureSampleLevel(textureAtlas${XX}, ${RX.sampler}, bloxdSpTurned, ${CX}, round(bloxdSpMipLevel));`
-         };
-       let fX = "";
-       for (let nX = 0; nX < RX.count - 1; nX++) fX += `\tif (bloxdSpLayer < ${RX.layers*(nX+1)}u) {\n\t\t${CX(nX)}\n\t}\n`;
-       const aX = RX.frame ? `${RX.frame("f32(bloxdSpTextureId - 1u)","let bloxdSpFrame = ")}\tlet bloxdSpLayer = u32(round(bloxdSpFrame));\n` : "\tlet bloxdSpLayer = bloxdSpTextureId - 1u;\n";
- ... (1 more removed lines; see GitHub link above)
+             let CC = oC.match(/^(\s*)([^]*\S)(\s*)$/);
+             DC.text = CC[2], DC.raws.left = CC[1], DC.raws.right = CC[3]
+           }
+         }
+         createTokenizer() {
+           this.tokenizer = DC(this.input)
+         }
+         decl(DC, lC) {
+           let oC = new CC;
+           this.init(oC, DC[0][2]);
+           let aC, PC = DC[DC.length - 1];
+           for (";" === PC[0] && (this.semicolon = !0, DC.pop()), oC.source.end = this.ZE(PC[3] || PC[2] || function(CC) {
+               for (let DC = CC.length - 1; DC >= 0; DC--) {
+                 let lC = CC[DC],
+                   oC = lC[3] || lC[2];
+                 if (oC) return oC
+ ... (208 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1463-L1466` → after: `L2745-L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L2745-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L2745-L3064) · [Before (L1463-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1463-L1466)

```diff
-     function bf(XX, RX, CX) {
-       return !!XX.surface && "bloxdDefaultSurface" !== XX.surface && function(XX, RX) {
-         return "liquid" === RX || !XX
-       }(RX, CX)
+     function Wl() {
+       if (cl) return bl;
+       cl = 1;
+       let CC = Ml(),
+         DC = Hl(),
+         lC = Ul();
+ 
+       function oC(CC, oC) {
+         let aC = new lC(CC, oC),
+           PC = new DC(aC);
+         try {
+           PC.parse()
+         } catch (AC) {
+           throw AC
+         }
+         return PC.root
+ ... (304 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1470` → after: `L3321-L3329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3321-L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3321-L3329) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1470)

```diff
-       return XX.vertex ? `\n\t{\n\t\tlet bloxdSpVertexIn = BloxdVertexIn(worldPos.xyz, vertexOutputs.vNormalW, ${RX.vertexLocalPosition}, ${Rf(RX.vertexFlags)});\n\t\tlet bloxdSpVertex = ${XX.vertex}(bloxdSpVertexIn);\n\t\tworldPos = vec4f(bloxdSpVertex.position, worldPos.w);\n\t … [truncated]
+       const lC = null == DC ? void 0 : DC.stylesWithHoverClass.get(CC);
+       if (lC) return lC;
+       let oC = CC;
+       try {
+         oC = Gl([bD, cD]).process(CC).css
+       } catch (aC) {
+         console.warn("Failed to adapt css for replay", aC)
+       }
+       return null == DC || DC.stylesWithHoverClass.set(CC, oC), oC
```

#### 90. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1473-L1487` → after: `L3332-L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3332-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3332-L3348) · [Before (L1473-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1473-L1487)

```diff
-     function Tf(XX, RX, CX, fX, aX) {
-       if (!XX.surface) return "";
-       const nX = (XX, RX) => `\n\tlet bloxdSpTexelUV = ${XX};\n\tlet bloxdSpDdx = dpdx(bloxdSpTexelUV);\n\tlet bloxdSpDdy = dpdy(bloxdSpTexelUV);\n\tlet bloxdSpLod = 0.5 * log2(max(max(dot(bloxdSpDdx, bloxdSpDdx), dot(bloxdSpDdy, bloxdSpDdy)), 1e-10));\n\tlet bloxdSpMipLevel = cl … [truncated]
-       let AX = "",
-         oX = "0u, 0u, vec2f(0.0), 0.0";
-       const iX = fX && Nf(fX) ? fX : null,
-         LX = fX && !Nf(fX) ? fX : null;
-       if (iX) {
-         AX = `${iX.id?`\n\tlet bloxdSpTexture = ${iX.id};\n\t${tC} = bloxdSpTexture & 0xffffu;`:""}\n\tlet bloxdSpUv = ${iX.uv};${nX(function(XX,RX){var CX;return`${null!==(CX=XX.levelUv)&&void 0!==CX?CX:XX.cells?`${RX} / ${XX.cells}`:RX} * vec2f(textureDimensions(${XX.texture})) … [truncated]
-       } else LX && (AX = `\n\tlet bloxdSpTexture = fragmentInputs.vPackTexture;\n\t${df} = bloxdSpTexture >> 16u;${nX(`fragmentInputs.vMainUV1 * ${(0,HR.qb)(LX.width)}`,"textureAtlas0")}`, oX = `bloxdSpTexture & 0xffffu, ${df}, fragmentInputs.vMainUV1, bloxdSpMipLevel`);
-       const cX = aX.overlayColour,
-         dX = cX ? "mix(bloxdSpSurface.colour, bloxdSpSurface.overlayColour.rgb, bloxdSpSurface.overlayColour.a)" : "bloxdSpSurface.colour",
-         hX = "bloxdDefaultSurface" !== XX.surface || cX ? `\n\tbaseColor = vec4f(${dX}, baseColor.a);` : "",
-         PX = bf(XX, RX, CX) ? `\n\t${aX.alphaOut} = bloxdSpSurface.alpha;` : "";
-       return `${AX}\n\tlet bloxdSpSurfaceIn = BloxdSurfaceIn(baseColor.rgb, ${aX.alpha}, ${aX.enchantTier}, ${aX.enchantColour}, ${aX.enchantSpeed}, ${null!==cX&&void 0!==cX?cX:"vec4f(0.0)"}, fragmentInputs.vPositionW, ${aX.normal}, ${aX.localPosition}, ${Rf(aX.flags)}, ${oX});\n … [truncated]
+     function Yl() {
+       return {
+         stylesWithHoverClass: new Map
+       }
+     }
+     const Nl = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
+       pl = new WeakSet;
+ 
+     function Co(CC) {
+       if (CC.UNSAFE_allowUnprotectedRebuild) return;
+       const DC = CC.doc.defaultView;
+       if (DC && (!pl.has(CC.doc) || ! function(CC) {
+           if (!CC || "IFRAME" !== CC.tagName) return !1;
+           if (!("sandbox" in CC)) return !1;
+           const DC = Array.from(CC.sandbox);
+           return 1 === DC.length && "allow-same-origin" === DC[0]
+ ... (1 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1494-L1502` → after: `L3353-L3387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3353-L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3353-L3387) · [Before (L1494-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1494-L1502)

```diff
-         lambert: aX,
-         diffuse: nX,
-         emissive: AX,
-         ambient: oX,
-         fogColour: iX,
-         fogAlpha: LX,
-         normal: cX,
-         glow: dX
-       } = fX, hX = [`${HR.l}.rgb`, `${HR.l}.w`, "uniforms.uAmbientLightColour", "uniforms.uSkyLightColour", HR.i], PX = ["vec3f(0.0)", "1.0", "vec3f(1.0)", "vec3f(1.0)", "vec3f(0.0)"];
+         doc: aC,
+         hackCss: PC,
+         cache: AC
+       } = oC;
+       CC.childNodes.length ? function(CC, DC, lC, oC) {
+         const aC = [];
+         for (const bC of CC.childNodes) bC.type === LC.Text && aC.push(bC);
+         const PC = DC.split("/* rr_split */");
+         for (; PC.length > 1 && PC.length > aC.length;) PC.splice(-2, 2, PC.slice(-2).join(""));
+         let AC = "";
+         lC && (AC = zl(PC.join(""), oC));
+         let KC = 0,
+           vC = -1;
+         for (let LC = 0; LC < aC.length && LC !== PC.length; LC++) {
+           const CC = aC[LC];
+           let DC = PC[LC];
+ ... (19 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1504-L1505` → after: `L3389-L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3389-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3389-L3909) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1504-L1505)

```diff
-       function GX(XX, RX) {
-         return null === dX ? XX : `mix(${XX}, ${RX}, ${dX})`
+     function oo(CC, DC) {
+       var lC;
+       const {
+         doc: oC,
+         hackCss: aC,
+         cache: PC
+       } = DC;
+       switch (CC.type) {
+         case LC.Document:
+           return oC.implementation.createDocument(null, "", null);
+         case LC.DocumentType:
+           return oC.implementation.createDocumentType(CC.name || "html", CC.publicId, CC.systemId);
+         case LC.Element: {
+           const aC = function(CC) {
+             let DC = gl[CC.tagName] ? gl[CC.tagName] : CC.tagName;
+             return "link" === DC && CC.attributes._cssText && (DC = "style"), DC
+ ... (505 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1507-L1513` → after: `L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3911) · [Before (L1507-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1507-L1513)

```diff
-       const NX = (RX ? hX.map(((XX, RX) => GX(XX, PX[RX]))) : PX).join(", "),
-         eX = CX ? GX(aX, "0.0") : "0.0";
-       return `\tvar ${uf} = BloxdLightIn(vec3f(0.0), ${eX}, ${nX}, ${GX(AX,"vec3f(1.0)")}, ${oX}, ${NX}, ${iX}, ${LX}, fragmentInputs.vPositionW, ${cX}, bloxdSpSurfaceIn.localPosition, bloxdSpSurfaceIn.flags, bloxdSpSurfaceIn.textureId, bloxdSpSurfaceIn.textureRotation, bloxdSpSu … [truncated]
-     }
- 
-     function Sf(XX) {
-       return XX.light ? `\n\t{\n\t\tlet bloxdSpLight = ${XX.light}(bloxdSpSurface, ${uf});\n\t\tcolor = vec4f(bloxdSpLight.colour, color.a);\n\t}\n` : ""
+       return xo = DC, DC.default = DC, xo
```

#### 94. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1540-L1543` → after: `L3914-L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3914-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3914-L3917) · [Before (L1540-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1540-L1543)

```diff
-     function Bf(XX) {
-       var RX;
-       return !(null === (RX = (0, ER.h)(XX)) || void 0 === RX || !RX.sceneDepth)
-     }
+     function ja() {
+       if (uo) return wo;
+       uo = 1;
+       let CC = ua();
```

#### 95. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1545-L1547` → after: `L3919-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3919-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3919-L3922) · [Before (L1545-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1545-L1547)

```diff
-     function Vf(XX) {
-       const RX = (0, ER.h)(XX);
-       return !!RX && bf(RX.hooks, RX.strict, RX.program)
+       function DC(DC, lC) {
+         new CC(lC).stringify(DC)
+       }
+       return wo = DC, DC.default = DC, wo
```

#### 96. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1550-L1552` → after: `L3925-L3931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3925-L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3925-L3931) · [Before (L1550-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1550-L1552)

```diff
-     function Mf(XX, RX, CX, fX) {
-       return ff(XX, RX, CX, fX, "terrain")
-     }
+     function Sa() {
+       if (So) return jo;
+       So = 1;
+       let {
+         isClean: CC,
+         my: DC
+       } = wa(), lC = Ro(), oC = ua(), aC = ja();
```

#### 97. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1554-L1577` → after: `L3933-L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR3933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L3933-L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L3933-L4144) · [Before (L1554-L1577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1554-L1577)

```diff
-     function Uf(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "none";
-       const nX = function(XX) {
-           return (0, ER.d)(XX.packVariant, XX.liquid ? "liquid" : "terrain")
-         }(XX),
-         {
-           hooks: AX
-         } = nX,
-         oX = nf(nX, fX),
-         iX = "edge" === aX ? "maskEdge" : "plain" === aX ? "mask" : "trace",
-         LX = Qf(AX, Jf);
-       LX && (RX = Mf(RX, "\tlet worldPos = vec4f(vertexInputs.position + chunk.translation, 1.0);\n\tvertexOutputs.position = liteWorldLayer(scene.viewProjection * worldPos);\n\tvertexOutputs.vPositionW = worldPos.xyz;\n\tvertexOutputs.vNormalW = normalize(vertexInputs.normal.xyz … [truncated]
-       const cX = "atlas" === XX.texture ? {
-           count: XX.atlasCount,
-           layers: XX.atlasLayers,
- ... (8 more removed lines; see GitHub link above)
+       function PC(CC, DC) {
+         let lC = new CC.constructor;
+         for (let oC in CC) {
+           if (!Object.prototype.hasOwnProperty.call(CC, oC)) continue;
+           if ("proxyCache" === oC) continue;
+           let aC = CC[oC],
+             AC = typeof aC;
+           "parent" === oC && "object" === AC ? DC && (lC[oC] = DC) : "source" === oC ? lC[oC] = aC : Array.isArray(aC) ? lC[oC] = aC.map((CC => PC(CC, lC))) : ("object" === AC && null !== aC && (aC = PC(aC)), lC[oC] = aC)
+         }
+         return lC
+       }
+       class AC {
+         constructor() {
+           let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           this.raws = {}, this[CC] = !1, this[DC] = !0;
+           for (let CC in lC)
+ ... (196 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1581-L1582` → after: `L4147-L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4147-L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4147-L4162) · [Before (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1581-L1582)

```diff
-     function xf(XX) {
-       return void 0 !== XX.packVariant
+     function Ba() {
+       if (so) return Bo;
+       so = 1;
+       let CC = Sa();
+       class DC extends CC {
+         constructor(CC) {
+           CC && "undefined" !== typeof CC.value && "string" !== typeof CC.value && (CC = {
+             ...CC,
+             value: String(CC.value)
+           }), super(CC), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
+       }
+       return Bo = DC, DC.default = DC, Bo
```

#### 99. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1629-L1631` → after: `L4165-L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4165-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4165-L4184) · [Before (L1629-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1629-L1631)

```diff
-     function tf(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ef;
-       return `\n\tlet atlasIdxIn = ${XX};\n\tlet animTick = ${CX.Id};\n\tlet animTickStride = ${CX.stride};\n\tlet numAnimTextures = ${CX.count};\n\t${(0,zX.g)(SX.b.WGSL,CX.perTexture)}\n\t${RX}animLayer;\n`
+     function sa() {
+       if (Uo) return Zo;
+       Uo = 1;
+       return Zo = {
+         nanoid: function() {
+           let CC = "",
+             DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; DC--;) CC += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return CC
+         },
+         customAlphabet: function(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let lC = "",
+               oC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DC;
+             for (; oC--;) lC += CC[Math.random() * CC.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1634-L1643` → after: `L4187-L4264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4187-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4187-L4264) · [Before (L1634-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1634-L1643)

```diff
-     function rf(XX) {
-       const RX = (RX, CX) => {
-         const fX = RX > 0 ? `fragmentInputs.texAtlasIndex - ${XX.atlasLayers.toFixed(1)} * ${RX.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
-         return `${CX?"textureSampleLevel":"textureSample"}(textureAtlas${RX}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${fX}))${CX?", atlasLod":""})`
-       };
-       if (1 === XX.atlasCount) return `baseColor = ${RX(0,!1)};`;
-       let CX = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,HR.qb)(XX.Z5)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
-       for (let fX = 0; fX < XX.atlasCount; fX++) {
-         const aX = XX.atlasLayers * (fX + 1) - .5;
-         CX += `${fX>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,HR.qb)(aX)}) {\n\t\tbaseColor = ${RX(fX,!0)};\n\t}`
+     function Za() {
+       if (Mo) return To;
+       Mo = 1;
+       let {
+         SourceMapConsumer: CC,
+         SourceMapGenerator: DC
+       } = yo, {
+         existsSync: lC,
+         readFileSync: oC
+       } = yo, {
+         dirname: aC,
+         join: PC
+       } = yo;
+       class AC {
+         constructor(CC, DC) {
+           if (!1 === DC.map) return;
+ ... (62 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1645` → after: `L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4266) · [Before (L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1645)

```diff
-       return CX
+       return To = AC, AC.default = AC, To
```

#### 102. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1648-L1751` → after: `L4269-L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4269-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4269-L4404) · [Before (L1648-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1648-L1751)

```diff
-     function Xa(XX) {
-       return `terrain-${XX.texture}${"atlas"===XX.texture?XX.atlasCount:""}${XX.animated?"-anim":""}${XX.alphaTest?"-test":""}${XX.lighting?"-lit":""}-dir${XX.dirLightCount}${XX.packed?"-packed":""}${xf(XX)?`-sp${XX.packVariant}`:""}${XX.liquid?"-liquid":""}${XX.resting?"-rest":" … [truncated]
-     }
- 
-     function Ra(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       const fX = function(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "none";
-         const CX = "none" !== XX.texture,
-           fX = "atlas" === XX.texture,
-           aX = XX.dirLightCount > 0,
-           nX = xf(XX);
-         if (XX.dirLightCount > 4) throw new Error(`Terrain supports 4 directional lights, not ${XX.dirLightCount}`);
-         let AX = 1,
-           oX = "@group(2) @binding(0) var<uniform> material: TerrainMaterialUniforms;\n";
- ... (88 more removed lines; see GitHub link above)
+     function Ua() {
+       if (eo) return Io;
+       eo = 1;
+       let {
+         SourceMapConsumer: CC,
+         SourceMapGenerator: DC
+       } = yo, {
+         fileURLToPath: lC,
+         pathToFileURL: oC
+       } = yo, {
+         isAbsolute: aC,
+         resolve: PC
+       } = yo, {
+         nanoid: AC
+       } = sa(), KC = yo, LC = Ro(), vC = Za(), bC = Symbol("fromOffsetCache"), cC = Boolean(CC && DC), hC = Boolean(PC && aC);
+       class kC {
+ ... (120 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1797-L1798` → after: `L4409-L4587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4409-L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4409-L4587) · [Before (L1797-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1797-L1798)

```diff
-     function oa(XX, RX) {
-       return `#if defined(${XX}) && ${XX}DIRECTUV == 0\nvarying v${RX}UV: vec2f;\n#endif`
+     function Ta() {
+       if (to) return qo;
+       to = 1;
+       let {
+         SourceMapConsumer: CC,
+         SourceMapGenerator: DC
+       } = yo, {
+         dirname: lC,
+         relative: oC,
+         resolve: aC,
+         sep: PC
+       } = yo, {
+         pathToFileURL: AC
+       } = yo, KC = Ua(), LC = Boolean(CC && DC), vC = Boolean(lC && aC && oC && PC);
+       return qo = class {
+         constructor(CC, DC, lC, oC) {
+ ... (163 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1801-L1802` → after: `L4590-L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4590-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4590-L4599) · [Before (L1801-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1801-L1802)

```diff
-     function ia(XX, RX, CX) {
-       return `#if defined(${XX}) && ${XX}DIRECTUV == 0\nif (uniforms.v${RX}Infos.x==0.)\n{vertexOutputs.v${RX}UV= (uniforms.${CX}Matrix* vec4f(uvUpdated,1.0,0.0)).xy;}\nelse\n{vertexOutputs.v${RX}UV= (uniforms.${CX}Matrix* vec4f(uv2Updated,1.0,0.0)).xy;}\n#endif`
+     function da() {
+       if (Jo) return Fo;
+       Jo = 1;
+       let CC = Sa();
+       class DC extends CC {
+         constructor(CC) {
+           super(CC), this.type = "comment"
+         }
+       }
+       return Fo = DC, DC.default = DC, Fo
```

#### 105. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1805-L1855` → after: `L4602-L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4602-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4602-L4611) · [Before (L1805-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1805-L1855)

```diff
-     function La(XX, RX, CX) {
-       return `#ifdef ${XX}\n#if ${XX}DIRECTUV == 1\n#define v${RX}UV vMainUV1\n#elif ${XX}DIRECTUV == 2\n#define v${RX}UV vMainUV2\n#else\nvarying v${RX}UV: vec2f;\n#endif\nvar ${CX}SamplerSampler: sampler;\nvar ${CX}Sampler: texture_2d<f32>;\n#endif`
-     }
-     const ca = {
-         lights: 0,
-         lightStride: 12,
-         fogInfos: 96,
-         fogColour: 100,
-         outputHeight: 103,
-         animTick: 104,
-         timeMs: 105
-       },
-       da = 256,
-       ha = "\nstruct LiteLight {\n\tvLightData: vec4f,\n\tvLightDiffuse: vec4f,\n\tvLightSpecular: vec4f,\n}\nstruct LiteFrameUniforms {\n\tlights: array<LiteLight, 8>,\n\tvFogInfos: vec4f,\n\tvFogColor: vec3f,\n\toutputHeight: f32,\n\tanimTick: f32,\n\ttimeMs: f32,\n}\n@group(1) … [truncated]
-       Pa = "#ifdef INSTANCES\nattribute world0: vec4f;\nattribute world1: vec4f;\nattribute world2: vec4f;\nattribute world3: vec4f;\n#ifdef INSTANCESCOLOR\nattribute instanceColor: vec4f;\n#endif\n#endif",
-       Ga = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#ifdef THIN_INSTANCES\nfinalWorld=mesh.world*finalWorld;\n#endif\n#else\nvar finalWorld=mesh.world;\n#endif",
- ... (35 more removed lines; see GitHub link above)
+     function Ma() {
+       if (Vo) return Oo;
+       Vo = 1;
+       let CC, DC, lC, oC, {
+           isClean: aC,
+           my: PC
+         } = wa(),
+         AC = Ba(),
+         KC = da(),
+         LC = Sa();
```

#### 106. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1857-L1859` → after: `L4613-L4615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4613-L4615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4613-L4615) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1857-L1859)

```diff
-     function za(XX) {
-       Sa.has(XX) || (Sa.add(XX), console.warn(`Lite: no place for plugin code at ${XX} in the standard shader: it is left out`))
-     }
+       function vC(CC) {
+         return CC.map((CC => (CC.nodes && (CC.nodes = vC(CC.nodes)), delete CC.source, CC)))
+       }
```

#### 107. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1861-L1866` → after: `L4617-L4619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4617-L4619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4617-L4619) · [Before (L1861-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1861-L1866)

```diff
-     function Wa(XX, RX) {
-       let CX = XX;
-       const fX = new Map;
-       for (const [nX, AX] of RX) {
-         var aX;
-         fX.set(nX, `${null!==(aX=fX.get(nX))&&void 0!==aX?aX:""}${AX}\n`)
+       function bC(CC) {
+         if (CC[aC] = !1, CC.proxyOf.nodes)
+           for (let DC of CC.proxyOf.nodes) bC(DC)
```

#### 108. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1868-L1873` → after: `L4621-L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4621-L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4621-L4697) · [Before (L1868-L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1868-L1873)

```diff
-       for (const [nX, AX] of fX) {
-         if (!nX.startsWith("!")) {
-           const XX = `#define ${nX}`;
-           if (!CX.includes(XX)) {
-             za(nX);
-             continue
+       class cC extends LC {
+         append() {
+           for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
+           for (let oC of DC) {
+             let CC = this.normalize(oC, this.last);
+             for (let DC of CC) this.proxyOf.nodes.push(DC)
+           }
+           return this.markDirty(), this
+         }
+         cleanRaws(CC) {
+           if (super.cleanRaws(CC), this.nodes)
+             for (let DC of this.nodes) DC.cleanRaws(CC)
+         }
+         each(CC) {
+           if (!this.proxyOf.nodes) return;
+           let DC, lC, oC = this.getIterator();
+ ... (61 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1875-L1876` → after: `L4699-L4764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4699-L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4699-L4764) · [Before (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1875-L1876)

```diff
-           CX = CX.replace(XX, (() => `\n${AX}\n${XX}`));
-           continue
+           return oC.map((CC => (CC[PC] || cC.rebuild(CC), (CC = CC.proxyOf).parent && CC.parent.removeChild(CC), CC[aC] && bC(CC), "undefined" === typeof CC.raws.before && LC && "undefined" !== typeof LC.raws.before && (CC.raws.before = LC.raws.before.replace(/\S/g, "")), CC.pare … [truncated]
+         }
+         prepend() {
+           for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
+           DC = DC.reverse();
+           for (let oC of DC) {
+             let CC = this.normalize(oC, this.first, "prepend").reverse();
+             for (let DC of CC) this.proxyOf.nodes.unshift(DC);
+             for (let DC in this.indexes) this.indexes[DC] = this.indexes[DC] + CC.length
+           }
+           return this.markDirty(), this
+         }
+         push(CC) {
+           return CC.parent = this, this.proxyOf.nodes.push(CC), this
+         }
+         removeAll() {
+ ... (50 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1878-L1883` → after: `L4766-L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4766-L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4766-L4773) · [Before (L1878-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1878-L1883)

```diff
-         let XX = nX.substring(1),
-           RX = "g";
-         if (XX.startsWith("!")) RX = "", XX = XX.substring(1);
-         else {
-           const CX = ja.exec(XX);
-           CX && (RX = CX[1], XX = XX.substring(RX.length + 1))
+         walkRules(CC, DC) {
+           return DC ? CC instanceof RegExp ? this.walk(((lC, oC) => {
+             if ("rule" === lC.type && CC.test(lC.selector)) return DC(lC, oC)
+           })) : this.walk(((lC, oC) => {
+             if ("rule" === lC.type && lC.selector === CC) return DC(lC, oC)
+           })) : (DC = CC, this.walk(((CC, lC) => {
+             if ("rule" === CC.type) return DC(CC, lC)
+           })))
```

#### 111. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1885-L1890` → after: `L4775-L4779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4775-L4779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4775-L4779) · [Before (L1885-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1885-L1890)

```diff
-         const fX = new RegExp(XX, RX.includes("g") ? RX : `${RX}g`);
-         let aX = fX.exec(CX);
-         for (aX || za(nX); aX;) {
-           const XX = aX,
-             RX = AX.replace(/\$(\d+)/g, ((RX, CX) => Number(CX) < XX.length ? XX[Number(CX)] : ""));
-           CX = CX.substring(0, XX.index) + RX + CX.substring(XX.index + XX[0].length), fX.lastIndex = XX.index + RX.length, aX = fX.exec(CX)
+         get first() {
+           if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
+         }
+         get last() {
+           if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
```

#### 112. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1893-L1939` → after: `L4782-L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4782-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4782-L4794) · [Before (L1893-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1893-L1939)

```diff
-       return CX
-     }
-     const Za = /\b(?:(attribute|uniform)|(?:(flat|linear|perspective)\s+)?(?:(center|centroid|sample)\s+)?varying)\s+(\w+)\s*:\s*([\w<>, ]+?)\s*;/g,
-       Ja = /\bvar\s+(\w+)\s*:\s*sampler\s*;/g,
-       pa = /\bvar\s+(\w+)\s*:\s*(texture_\w+(?:<\s*f32\s*>)?)\s*;/g;
- 
-     function Ba(XX) {
-       const RX = {
-         attributes: [],
-         varyings: [],
-         uniforms: [],
-         textures: [],
-         samplers: new Set,
-         body: ""
-       };
-       let CX = XX.replace(Za, ((XX, CX, fX, aX, nX, AX) => ("attribute" === CX ? RX.attributes.push({
- ... (31 more removed lines; see GitHub link above)
+       return cC.registerParse = DC => {
+         CC = DC
+       }, cC.registerRule = CC => {
+         DC = CC
+       }, cC.registerAtRule = CC => {
+         lC = CC
+       }, cC.registerRoot = CC => {
+         oC = CC
+       }, Oo = cC, cC.default = cC, cC.rebuild = CC => {
+         "atrule" === CC.type ? Object.setPrototypeOf(CC, lC.prototype) : "rule" === CC.type ? Object.setPrototypeOf(CC, DC.prototype) : "decl" === CC.type ? Object.setPrototypeOf(CC, AC.prototype) : "comment" === CC.type ? Object.setPrototypeOf(CC, KC.prototype) : "root" === CC.t … [truncated]
+           cC.rebuild(CC)
+         }))
+       }, Oo
```

#### 113. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1942-L1949` → after: `L4797-L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4797-L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4797-L4817) · [Before (L1942-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1942-L1949)

```diff
-     function Ua(XX) {
-       return ka({
-         defines: XX.defines,
-         vertex: Wa(Ta, XX.vertexCode),
-         fragment: Wa(ua, XX.fragmentCode),
-         members: [...aa, ...XX.defines.has("OPACITY") ? na : [], ...XX.defines.has("EMISSIVE") ? Aa : [], ...XX.pluginUniforms],
-         structName: "StandardUniforms"
-       })
+     function Ia() {
+       if (Wo) return Ho;
+       Wo = 1;
+       let CC, DC, lC = Ma();
+       class oC extends lC {
+         constructor(CC) {
+           super({
+             type: "document",
+             ...CC
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new CC(new DC, this, lC).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1952-L1955` → after: `L4820-L4826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4820-L4826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4820-L4826) · [Before (L1952-L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1952-L1955)

```diff
-     function Fa(XX) {
-       const RX = XX.replace(/\breturn\s+fragmentOutputs\s*;/g, "return canvasOutputs();");
-       if (RX === XX) throw new Error("Lite: fragment main has no return");
-       return RX
+     function ea() {
+       if (fo) return mo;
+       fo = 1;
+       let CC = {};
+       return mo = function(DC) {
+         CC[DC] || (CC[DC] = !0, "undefined" !== typeof console && console.warn && console.warn(DC))
+       }
```

#### 115. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1960-L2028` → after: `L4829-L4846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4829-L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4829-L4846) · [Before (L1960-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1960-L2028)

```diff
-     function ka(XX) {
-       const RX = XX.defines,
-         CX = Ba(DR(XX.vertex, RX)),
-         fX = Ba(DR(XX.fragment, RX)),
-         aX = new Map;
-       for (const TX of [...CX.varyings, ...fX.varyings]) aX.has(TX.name) || aX.set(TX.name, TX);
-       const nX = [...aX.values()].map(((XX, RX) => `\t@location(${RX}) ${XX.interpolation}${XX.name}: ${XX.type},`)),
-         AX = [...XX.members];
-       for (const TX of [...CX.uniforms, ...fX.uniforms]) AX.some((XX => XX.name === TX.name)) || AX.push(TX);
-       const oX = fa(XX.structName, AX),
-         iX = [],
-         LX = [];
-       let cX = 1;
-       const dX = new Set;
-       for (const TX of [...CX.textures, ...fX.textures]) {
-         if (dX.has(TX.name)) continue;
- ... (53 more removed lines; see GitHub link above)
+     function qa() {
+       if (go) return Go;
+       go = 1;
+       class CC {
+         constructor(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = CC, DC.node && DC.node.source) {
+             let CC = DC.node.rangeBy(DC);
+             this.line = CC.start.line, this.column = CC.start.column, this.endLine = CC.end.line, this.endColumn = CC.end.column
+           }
+           for (let lC in DC) this[lC] = DC[lC]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (2 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2043-L2045` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4849) · [Before (L2043-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2043-L2045)

```diff
-       XX.updateVector3("sun", wa), Oa[0] = wa.x, Oa[1] = wa.y, Oa[2] = wa.z;
-       const AX = vR(RX, Oa, ga);
-       XX.updateFloatsFrom("sunDir", AX.sunDir, 0, 3), XX.updateFloat("sunE", AX.sunE), XX.updateFloatsFrom("inScatterR", AX.inScatterR, 0, 3), XX.updateFloatsFrom("inScatterM", AX.inScatterM, 0, 3), XX.updateFloatsFrom("extinctionBeta", AX.extinctionBeta, 0, 3), XX.updateFloat("s … [truncated]
+       return Go = CC, CC.default = CC, Go
```

#### 117. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2048-L2079` → after: `L4852-L4873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4852-L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4852-L4873) · [Before (L2048-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2048-L2079)

```diff
-     function ra(XX, RX) {
-       const CX = Ea;
-       CX[0] = RX.far, CX[5] = RX.far, CX[10] = RX.far, CX[15] = 1;
-       const fX = XX.infiniteDistance;
-       for (let aX = 0; aX < 3; aX++) CX[12 + aX] = XX.position[aX] + (fX ? RX.worldMatrix[12 + aX] : 0);
-       return Ea
-     }
-     class Xn {
-       constructor() {
-         this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers = [], this.vertexOffsets = [], this.indexBuffer = null
-       }
-       reset() {
-         this.pipeline = null, this.materialGroup = null, this.packGroup = null, this.vertexBuffers.length = 0, this.vertexOffsets.length = 0, this.indexBuffer = null
-       }
-       bind(XX, RX, CX, fX, aX) {
-         CX !== this.pipeline && (XX.setPipeline(CX), this.pipeline = CX), XX.setBindGroup(1, fX, [aX]);
- ... (16 more removed lines; see GitHub link above)
+     function ta() {
+       if (Yo) return zo;
+       Yo = 1;
+       let CC = qa();
+       class DC {
+         constructor(CC, DC, lC) {
+           this.processor = CC, this.messages = [], this.root = DC, this.opts = lC, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(DC) {
+           let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           lC.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (lC.plugin = this.lastPlugin.postcssPlugin);
+           let oC = new CC(DC, lC);
+           return this.messages.push(oC), oC
+ ... (6 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2082-L2104` → after: `L4876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4876) · [Before (L2082-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2082-L2104)

```diff
-       clear() {
-         this.skyDraws.length = 0, this.opaqueDraws.length = 0, this.transparentDraws.length = 0, this.frontDraws.length = 0
-       }
-       collect(XX) {
-         this.collectGroup(XX, -1, this.skyDraws, this.skyDraws, !0), this.collectGroup(XX, 0, this.opaqueDraws, this.transparentDraws, !1), this.collectGroup(XX, 1, this.frontDraws, this.frontDraws, !0), this.modelMeshes.forEachGroup(this.warnIfNotDrawn), this.q_.forEachGroup(thi … [truncated]
-       }
-       collectGroup(XX, RX, CX, fX, aX) {
-         const nX = this.modelMeshes.group(RX),
-           AX = this.q_.group(RX),
-           oX = 0 === RX ? null === AX || void 0 === AX ? void 0 : AX.opaque : void 0;
-         this.collectList(XX, null === nX || void 0 === nX ? void 0 : nX.opaque, oX || null === AX || void 0 === AX ? void 0 : AX.opaque, RX, !1, CX, aX), oX && (this.q_.drawn += this.maker.bundleDraws(XX, oX, RX)), this.collectList(XX, null === nX || void 0 === nX ? void 0 : nX.a … [truncated]
-       }
-       collectList(XX, RX, CX, fX, aX, nX, AX) {
-         var oX;
-         const iX = nX.length;
-         RX && this.maker.pushDraws(XX, RX.units, RX.units.length, fX, aX, nX, RX.rows), CX && (this.q_.drawn += this.maker.pushDraws(XX, CX, CX.length, fX, aX, nX));
- ... (7 more removed lines; see GitHub link above)
+       return zo = DC, DC.default = DC, zo
```

#### 119. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2107-L2116` → after: `L4879-L4892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4879-L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4879-L4892) · [Before (L2107-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2107-L2116)

```diff
-     function fn(XX, RX) {
-       return XX.material.owner.uniqueId - RX.material.owner.uniqueId
-     }
- 
-     function an(XX, RX) {
-       for (let CX = RX + 1; CX < XX.length; CX++) {
-         const fX = XX[CX];
-         let aX = CX - 1;
-         for (; aX >= RX && fn(XX[aX], fX) > 0; aX--) XX[aX + 1] = XX[aX];
-         XX[aX + 1] = fX
+     function Fa() {
+       if (Da) return Ca;
+       Da = 1;
+       let CC = Ma();
+       class DC extends CC {
+         constructor(CC) {
+           super(CC), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
```

#### 120. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2121-L2122` → after: `L4897-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4897-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4897-L4926) · [Before (L2121-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2121-L2122)

```diff
-     function An(XX) {
-       return XX.hasThinInstances ? "thin" : XX.HaX || XX._userInstancedBuffersStorage ? "instanced" : "none"
+     function Ja() {
+       if (oa) return la;
+       oa = 1;
+       let CC, DC, lC = Ma();
+       class oC extends lC {
+         constructor(CC) {
+           super(CC), this.type = "root", this.nodes || (this.nodes = [])
+         }
+         normalize(CC, DC, lC) {
+           let oC = super.normalize(CC);
+           if (DC)
+             if ("prepend" === lC) this.nodes.length > 1 ? DC.raws.before = this.nodes[1].raws.before : delete DC.raws.before;
+             else if (this.first !== DC)
+             for (let aC of oC) aC.raws.before = DC.raws.before;
+           return oC
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2125-L2126` → after: `L4929-L4947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4929-L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4929-L4947) · [Before (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2125-L2126)

```diff
-     function Ln(XX, RX, CX) {
-       return XX ? (CX._needUVs = !0, XX.optimizeUVAllocation && (0, pX.w)(XX.matrix) ? (CX[`${RX}DIRECTUV`] = XX.uvSet + 1, CX[`MAINUV${XX.uvSet+1}`] = !0) : CX[`${RX}DIRECTUV`] = 0, !0) : (CX[`${RX}DIRECTUV`] = 0, !1)
+     function Oa() {
+       if (Pa) return aa;
+       Pa = 1;
+       let CC = {
+         comma: DC => CC.split(DC, [","], !0),
+         space: DC => CC.split(DC, [" ", "\n", "\t"]),
+         split(CC, DC, lC) {
+           let oC = [],
+             aC = "",
+             PC = !1,
+             AC = 0,
+             KC = !1,
+             LC = "",
+             vC = !1;
+           for (let bC of CC) vC ? vC = !1 : "\\" === bC ? vC = !0 : KC ? bC === LC && (KC = !1) : '"' === bC || "'" === bC ? (KC = !0, LC = bC) : "(" === bC ? AC += 1 : ")" === bC ? AC > 0 && (AC -= 1) : 0 === AC && DC.includes(bC) && (PC = !0), PC ? ("" !== aC && oC.push(aC.trim … [truncated]
+           return (lC || "" !== aC) && oC.push(aC.trim()), oC
+ ... (3 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2129-L2135` → after: `L4950-L4966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4950-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4950-L4966) · [Before (L2129-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2129-L2135)

```diff
-     function cn(XX) {
-       const RX = new Map;
-       for (const CX in XX) {
-         if (95 === CX.charCodeAt(0)) continue;
-         const fX = XX[CX],
-           aX = typeof fX;
-         "number" === aX || "string" === aX ? RX.set(CX, String(fX)) : fX && "function" !== aX && RX.set(CX, !0)
+     function Va() {
+       if (Ka) return Aa;
+       Ka = 1;
+       let CC = Ma(),
+         DC = Oa();
+       class lC extends CC {
+         constructor(CC) {
+           super(CC), this.type = "rule", this.nodes || (this.nodes = [])
+         }
+         get selectors() {
+           return DC.comma(this.selector)
+         }
+         set selectors(CC) {
+           let DC = this.selector ? this.selector.match(/,\s*/) : null,
+             lC = DC ? DC[0] : "," + this.raw("between", "beforeOpen");
+           this.selector = CC.join(lC)
+ ... (1 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2137` → after: `L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4968) · [Before (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2137)

```diff
-       return RX
+       return Aa = lC, lC.default = lC, CC.registerRule(lC), Aa
```

#### 124. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2140` → after: `L4971-L5103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4971-L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L4971-L5103) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2140)

```diff
-     function dn(XX) {
+     function Ha() {
+       if (va) return La;
+       va = 1;
+       let CC = Ba(),
+         DC = function() {
+           if (po) return No;
+           po = 1;
+           const CC = "'".charCodeAt(0),
+             DC = '"'.charCodeAt(0),
+             lC = "\\".charCodeAt(0),
+             oC = "/".charCodeAt(0),
+             aC = "\n".charCodeAt(0),
+             PC = " ".charCodeAt(0),
+             AC = "\f".charCodeAt(0),
+             KC = "\t".charCodeAt(0),
+             LC = "\r".charCodeAt(0),
+ ... (117 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2142` → after: `L5105-L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5105-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5105-L5106) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2142)

```diff
-         markAllAsDirty: () => {}
+         empty: !0,
+         space: !0
```

#### 126. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2144-L2252` → after: `L5108-L5116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5108-L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5108-L5116) · [Before (L2144-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2144-L2252)

```diff
-       for (const {
-           defines: CX
-         }
-         of XX.features)
-         for (const XX in CX) RX[XX] = CX[XX];
-       return RX
-     }
- 
-     function hn(XX) {
-       const RX = XX.parts.geometry;
-       return null !== RX && void 0 !== RX && RX.live ? RX : null
-     }
- 
-     function Pn(XX) {
-       var RX;
-       return null !== (RX = hn(XX)) && void 0 !== RX ? RX : nn
- ... (93 more removed lines; see GitHub link above)
+       return La = class {
+         constructor(CC) {
+           this.input = CC, this.root = new aC, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
+             input: CC,
+             start: {
+               column: 1,
+               line: 1,
+               offset: 0
+             }
```

#### 127. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2258-L2264` → after: `L5119-L5149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5119-L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5119-L5149) · [Before (L2258-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2258-L2264)

```diff
-         this.modelPackKind(CX) && (fX._needNormals = !0), fX.NORMAL = fX._needNormals && RX.isVerticesDataPresent("normal"), fX.UV1 = fX._needUVs && RX.isVerticesDataPresent("uv"), fX.UV2 = fX._needUVs && RX.isVerticesDataPresent("uv2");
-         const bX = RX.useVertexColors && RX.isVerticesDataPresent("color");
-         fX.VERTEXCOLOR = bX, fX.VERTEXALPHA = RX.hasVertexAlpha && bX, fX.INSTANCESCOLOR = "none" !== nX && RX.isVerticesDataPresent("instanceColor");
-         for (const {
-             feature: zX,
-             state: WX,
-             active: ZX
+         atrule(CC) {
+           let DC, lC, aC, PC = new oC;
+           PC.name = CC[1].slice(1), "" === PC.name && this.unnamedAtrule(PC, CC), this.init(PC, CC[2]);
+           let AC = !1,
+             KC = !1,
+             LC = [],
+             vC = [];
+           for (; !this.tokenizer.endOfFile();) {
+             if (DC = (CC = this.tokenizer.nextToken())[0], "(" === DC || "[" === DC ? vC.push("(" === DC ? ")" : "]") : "{" === DC && vC.length > 0 ? vC.push("}") : DC === vC[vC.length - 1] && vC.pop(), 0 === vC.length) {
+               if (";" === DC) {
+                 PC.source.end = this.ZE(CC[2]), PC.source.end.offset++, this.semicolon = !0;
+                 break
+               }
+               if ("{" === DC) {
+                 KC = !0;
+                 break
+ ... (15 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2266-L2274` → after: `L5151-L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5151-L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5151-L5170) · [Before (L2266-L2274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2266-L2274)

```diff
-           of AX) {
-           var QX, TX;
-           if (ZX) null === (QX = (TX = (0, FR.h)(zX)).prepareDefines) || void 0 === QX || QX.call(TX, WX, fX, XX, RX, CX)
-         }
-         const uX = XX.gG();
-         for (const {
-             feature: zX,
-             state: WX,
-             active: ZX
+           PC.raws.between = this.spacesAndCommentsFromEnd(LC), LC.length ? (PC.raws.afterName = this.spacesAndCommentsFromStart(LC), this.raw(PC, "params", LC), AC && (CC = LC[LC.length - 1], PC.source.end = this.ZE(CC[3] || CC[2]), PC.source.end.offset++, this.spaces = PC.raws.b … [truncated]
+         }
+         checkMissedSemicolon(CC) {
+           let DC = this.colon(CC);
+           if (!1 === DC) return;
+           let lC, oC = 0;
+           for (let aC = DC - 1; aC >= 0 && (lC = CC[aC], "space" === lC[0] || (oC += 1, 2 !== oC)); aC--);
+           throw this.input.error("Missed semicolon", "word" === lC[0] ? lC[3] + 1 : lC[2])
+         }
+         colon(CC) {
+           let DC, lC, oC, aC = 0;
+           for (let [PC, AC] of CC.entries()) {
+             if (DC = AC, lC = DC[0], "(" === lC && (aC += 1), ")" === lC && (aC -= 1), 0 === aC && ":" === lC) {
+               if (oC) {
+                 if ("word" === oC[0] && "progid" === oC[1]) continue;
+                 return PC
+ ... (4 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2276-L2278` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5172) · [Before (L2276-L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2276-L2278)

```diff
-           of AX) {
-           var jX, SX;
-           if (ZX && !1 === (null === (jX = (SX = (0, FR.h)(zX)).isReadyForSubMesh) || void 0 === jX ? void 0 : jX.call(SX, WX, fX, XX, uX))) return !1
+           return !1
```

#### 130. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2280-L2291` → after: `L5174-L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5174-L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5174-L5181) · [Before (L2280-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2280-L2291)

```diff
-         return !0
-       }
-     }
- 
-     function Nn(XX, RX, CX) {
-       return XX.codeVersion !== RX.version && function(XX, RX) {
-         const CX = [],
-           fX = [];
-         for (const {
-             feature: hX,
-             state: PX,
-             active: GX
+         comment(CC) {
+           let DC = new lC;
+           this.init(DC, CC[2]), DC.source.end = this.ZE(CC[3] || CC[2]), DC.source.end.offset++;
+           let oC = CC[1].slice(2, -2);
+           if (/^\s*$/.test(oC)) DC.text = "", DC.raws.left = oC, DC.raws.right = "";
+           else {
+             let CC = oC.match(/^(\s*)([^]*\S)(\s*)$/);
+             DC.text = CC[2], DC.raws.left = CC[1], DC.raws.right = CC[3]
```

#### 131. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2297-L2300` → after: `L5184-L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5184-L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5184-L5202) · [Before (L2297-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2297-L2300)

```diff
-         const iX = [];
-         for (const {
-             feature: hX,
-             state: PX
+         createTokenizer() {
+           this.tokenizer = DC(this.input)
+         }
+         decl(DC, lC) {
+           let oC = new CC;
+           this.init(oC, DC[0][2]);
+           let aC, PC = DC[DC.length - 1];
+           for (";" === PC[0] && (this.semicolon = !0, DC.pop()), oC.source.end = this.ZE(PC[3] || PC[2] || function(CC) {
+               for (let DC = CC.length - 1; DC >= 0; DC--) {
+                 let lC = CC[DC],
+                   oC = lC[3] || lC[2];
+                 if (oC) return oC
+               }
+             }(DC)), oC.source.end.offset++;
+             "word" !== DC[0][0];) 1 === DC.length && this.unknownWord(DC), oC.raws.before += DC.shift()[1];
+           for (oC.source.start = this.ZE(DC[0][2]), oC.prop = ""; DC.length;) {
+ ... (3 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2302-L2311` → after: `L5204-L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5204-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5204-L5232) · [Before (L2302-L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2302-L2311)

```diff
-           of RX.features) {
-           var LX, cX;
-           const XX = null === (LX = (cX = (0, FR.h)(hX)).getUniforms) || void 0 === LX ? void 0 : LX.call(cX, PX, SX.b.WGSL);
-           for (const RX of null !== (dX = null === XX || void 0 === XX ? void 0 : XX.ubo) && void 0 !== dX ? dX : []) {
-             var dX;
-             RX.size && RX.type && iX.push({
-               name: RX.name,
-               type: RX.type,
-               arraySize: RX.arraySize
-             })
+           for (oC.raws.between = ""; DC.length;) {
+             if (aC = DC.shift(), ":" === aC[0]) {
+               oC.raws.between += aC[1];
+               break
+             }
+             "word" === aC[0] && /\w/.test(aC[1]) && this.unknownWord([aC]), oC.raws.between += aC[1]
+           }
+           "_" !== oC.prop[0] && "*" !== oC.prop[0] || (oC.raws.before += oC.prop[0], oC.prop = oC.prop.slice(1));
+           let AC, KC = [];
+           for (; DC.length && (AC = DC[0][0], "space" === AC || "comment" === AC);) KC.push(DC.shift());
+           this.precheckMissedSemicolon(DC);
+           for (let CC = DC.length - 1; CC >= 0; CC--) {
+             if (aC = DC[CC], "!important" === aC[1].toLowerCase()) {
+               oC.important = !0;
+               let lC = this.stringFrom(DC, CC);
+               lC = this.spacesFromEnd(DC) + lC, " !important" !== lC && (oC.raws.important = lC);
+ ... (13 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2314-L2373` → after: `L5236-L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5236-L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5236-L5241) · [Before (L2314-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2314-L2373)

```diff
-         XX.vertexCode = CX, XX.fragmentCode = fX, XX.pluginUniforms = iX, XX.codeKey = JSON.stringify([CX, fX, iX]), XX.codeVersion = RX.version
-       }(XX, RX), `${CX}#${XX.codeKey}`
-     }
- 
-     function en(XX, RX) {
-       if (XX)
-         for (const CX in XX) XX[CX] && RX.push([CX, XX[CX]])
-     }
-     const bn = new Map([
-       [512, "never"],
-       [513, "greater"],
-       [514, "equal"],
-       [515, "greater-equal"],
-       [516, "less"],
-       [517, "not-equal"],
-       [518, "less-equal"],
- ... (44 more removed lines; see GitHub link above)
+         doubleColon(CC) {
+           throw this.input.error("Double colon", {
+             offset: CC[2]
+           }, {
+             offset: CC[2] + CC[1].length
+           })
```

#### 134. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2375-L2511` → after: `L5243-L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5243-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5243-L5256) · [Before (L2375-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2375-L2511)

```diff
-         return cX
-       }
-     }
-     var Tn = CX(38815);
- 
-     function un(XX) {
-       if (!XX.frozen) return -1;
-       let RX = XX.version;
-       for (const {
-           feature: CX,
-           state: fX,
-           active: aX
-         }
-         of XX.features) {
-         if (!aX || !CX.bind) continue;
-         const XX = (0, FR.h)(CX).uniformsVersion;
- ... (121 more removed lines; see GitHub link above)
+         emptyRule(CC) {
+           let DC = new PC;
+           this.init(DC, CC[2]), DC.selector = "", DC.raws.between = "", this.current = DC
+         }
+         end(CC) {
+           this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.ZE(CC … [truncated]
+         }
+         endFile() {
+           this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.ZE(this.tokenizer.positio … [truncated]
+         }
+         freeSemicolon(CC) {
+           if (this.spaces += CC[1], this.current.nodes) {
+             let CC = this.current.nodes[this.current.nodes.length - 1];
+             CC && "rule" === CC.type && !CC.raws.ownSemicolon && (CC.raws.ownSemicolon = this.spaces, this.spaces = "")
```

#### 135. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2517-L2540` → after: `L5259-L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5259-L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5259-L5265) · [Before (L2517-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2517-L2540)

```diff
-       }
-     }
- 
-     function Wn(XX) {
-       const RX = XX.replace(/\s+/g, "");
-       return /u32|^vec\du$/.test(RX) ? "u32" : /i32|^vec\di$/.test(RX) ? "i32" : "f32"
-     }
- 
-     function Zn(XX, RX) {
-       const CX = XX.getSize(),
-         fX = Wn(RX),
-         aX = XX => 4 === CX ? `${XX}x4` : 2 === CX ? `${XX}x2` : null;
-       if ("f32" === fX) {
-         if (5126 === XX.type) return 1 === CX ? "float32" : CX >= 2 && CX <= 4 ? `float32x${CX}` : null;
-         if (!XX.normalized) return null;
-         switch (XX.type) {
- ... (8 more removed lines; see GitHub link above)
+         ZE(CC) {
+           let DC = this.input.fromOffset(CC);
+           return {
+             column: DC.col,
+             line: DC.line,
+             offset: CC
+           }
```

#### 136. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2542-L2574` → after: `L5267-L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5267-L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5267-L5336) · [Before (L2542-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2542-L2574)

```diff
-         return null
-       }
-       const nX = "u32" === fX ? "uint" : "sint";
-       switch (XX.type) {
-         case 5125:
-         case 5124:
-           return 1 === CX ? `${nX}32` : CX <= 4 ? `${nX}32x${CX}` : null;
-         case 5121:
-         case 5120:
-           return aX(`${nX}8`);
-         case 5123:
-         case 5122:
-           return aX(`${nX}16`)
-       }
-       return null
-     }
- ... (17 more removed lines; see GitHub link above)
+         init(CC, DC) {
+           this.current.push(CC), CC.source = {
+             input: this.input,
+             start: this.ZE(DC)
+           }, CC.raws.before = this.spaces, this.spaces = "", "comment" !== CC.type && (this.semicolon = !1)
+         }
+         other(CC) {
+           let DC = !1,
+             lC = null,
+             oC = !1,
+             aC = null,
+             PC = [],
+             AC = CC[1].startsWith("--"),
+             KC = [],
+             LC = CC;
+           for (; LC;) {
+ ... (54 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2576-L2618` → after: `L5338-L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5338-L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5338-L5379) · [Before (L2576-L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2576-L2618)

```diff
-             const XX = Wn(CX.type),
-               RX = "u32" === XX ? "uint32x4" : "i32" === XX ? "sint32x4" : "float32x4";
-             AX.push(null);
-             const fX = aX.find((XX => null === XX.data));
-             fX ? fX.attributes.push({
-               shaderLocation: cX,
-               offset: 0,
-               format: RX
-             }) : aX.push({
-               data: null,
-               base: 0,
-               stride: 0,
-               step: "vertex",
-               attributes: [{
-                 shaderLocation: cX,
-                 offset: 0,
- ... (27 more removed lines; see GitHub link above)
+             let oC = lC.reduce(((CC, DC) => CC + DC[1]), "");
+             CC.raws[DC] = {
+               raw: oC,
+               value: bC
+             }
+           }
+           CC[DC] = bC
+         }
+         rule(CC) {
+           CC.pop();
+           let DC = new PC;
+           this.init(DC, CC[0][2]), DC.raws.between = this.spacesAndCommentsFromEnd(CC), this.raw(DC, "selector", CC), this.current = DC
+         }
+         spacesAndCommentsFromEnd(CC) {
+           let DC, lC = "";
+           for (; CC.length && (DC = CC[CC.length - 1][0], "space" === DC || "comment" === DC);) lC = CC.pop()[1] + lC;
+ ... (26 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2621-L2662` → after: `L5382-L5387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5382-L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5382-L5387) · [Before (L2621-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2621-L2662)

```diff
-         if (aX.length > this.limits.maxVertexBuffers) return this.warnOnce(`slots:${RX}`, `${RX} needs ${aX.length} vertex buffers`), null;
-         let oX = "";
-         for (const cX of aX) {
-           oX += `${cX.stride}${"instance"===cX.step?"i":"v"}`;
-           for (const XX of cX.attributes) oX += `,${XX.shaderLocation}:${XX.offset}:${XX.format}`;
-           oX += ";"
-         }
-         let iX = this.layouts.get(oX);
-         iX || (iX = {
-           key: oX,
-           buffers: aX.map((XX => ({
-             arrayStride: XX.stride,
-             stepMode: XX.step,
-             attributes: XX.attributes
-           }))),
-           instanceEnds: aX.map((XX => {
- ... (26 more removed lines; see GitHub link above)
+         unexpectedClose(CC) {
+           throw this.input.error("Unexpected }", {
+             offset: CC[2]
+           }, {
+             offset: CC[2] + 1
+           })
```

#### 139. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2664-L2694` → after: `L5389-L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5389-L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5389-L5394) · [Before (L2664-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2664-L2694)

```diff
-       }
-     }
- 
-     function Bn(XX, RX, CX, fX) {
-       const aX = RX.program.program.attributes;
-       for (let nX = 0; nX < aX.length; nX++) {
-         if ((aX[nX].optional ? null : CX.vertexInput(XX, aX[nX].name, fX)) !== RX.sources[nX]) return !1
-       }
-       return !0
-     }
-     const Vn = 64;
-     class Mn {
-       constructor(XX, RX, CX, fX) {
-         this.device = XX, this.layout = RX, this.frameBuffer = CX, this.label = fX, this.data = new Float32Array(4096), this.buffer = void 0, this.bindGroup = void 0, this.buffer = this.createBuffer(), this.bindGroup = this.createBindGroup()
-       }
-       ensure(XX) {
- ... (15 more removed lines; see GitHub link above)
+         unknownWord(CC) {
+           throw this.input.error("Unknown word", {
+             offset: CC[0][2]
+           }, {
+             offset: CC[0][2] + CC[0][1].length
+           })
```

#### 140. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2696-L2716` → after: `L5396-L5398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5396-L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5396-L5398) · [Before (L2696-L2716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2696-L2716)

```diff
-         return AX
-       }
-       upload(XX, RX) {
-         this.device.queue.writeBuffer(this.buffer, XX * da, this.data, XX * Vn, (RX - XX) * Vn)
-       }
-       createBuffer() {
-         return this.device.createBuffer({
-           label: this.label,
-           size: this.data.byteLength,
-           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-         })
-       }
-       createBindGroup() {
-         return this.device.createBindGroup({
-           label: this.label,
-           layout: this.layout,
- ... (5 more removed lines; see GitHub link above)
+         unnamedAtrule(CC, DC) {
+           throw this.input.error("At-rule without name", {
+             offset: DC[2]
```

#### 141. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2718-L2724` → after: `L5400-L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5400-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5400-L5402) · [Before (L2718-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2718-L2724)

```diff
-             binding: 1,
-             resource: {
-               buffer: this.buffer,
-               size: 80
-             }
-           }]
-         })
+             offset: DC[2] + DC[1].length
+           })
+         }
```

#### 142. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2728-L2734` → after: `L5406-L5411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5406-L5411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5406-L5411) · [Before (L2728-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2728-L2734)

```diff
-     function Un(XX) {
-       return XX.gpu[pX.d.lite] ??= XX.materials.map(((RX, CX) => ({
-         parts: XX,
-         range: CX,
-         owner: XX.owner
-       })))
-     }
+     function Wa() {
+       if (ca) return ba;
+       ca = 1;
+       let CC = Ma(),
+         DC = Ha(),
+         lC = Ua();
```

#### 143. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2736-L2738` → after: `L5413-L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5413-L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5413-L5423) · [Before (L2736-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2736-L2738)

```diff
-     function Fn(XX) {
-       var RX, CX, fX;
-       return null !== (RX = null !== (CX = null === (fX = XX.parts.materials[XX.range]) || void 0 === fX ? void 0 : fX.mirror) && void 0 !== CX ? CX : XX.owner.material) && void 0 !== RX ? RX : null
+       function oC(CC, oC) {
+         let aC = new lC(CC, oC),
+           PC = new DC(aC);
+         try {
+           PC.parse()
+         } catch (AC) {
+           throw AC
+         }
+         return PC.root
+       }
+       return ba = oC, oC.default = oC, CC.registerParse(oC), ba
```

#### 144. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2742-L2762` → after: `L5426-L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5426-L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5426-L5466) · [Before (L2742-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2742-L2762)

```diff
-     function yn(XX) {
-       for (const RX of xn) XX[RX].units.length = 0, XX[RX].rows.length = 0
-     }
-     class kn {
-       constructor() {
-         this.selectedCount = 0, this.model = null, this.mirror = null, this.groups = new Map, this.batches = new WeakMap, this.rows = new Int32Array(0), this.frame = 0, this.warnOnce = (0, UR.b)("Lite: ")
-       }
-       attach(XX, RX) {
-         this.model = XX, this.mirror = RX
-       }
-       get worlds() {
-         return this.model.nodes.Od
-       }
-       get visibility() {
-         return this.model.meshes.visibility
-       }
- ... (5 more removed lines; see GitHub link above)
+     function ma() {
+       if (ka) return ha;
+       ka = 1;
+       let {
+         isClean: CC,
+         my: DC
+       } = wa(), lC = Ta(), oC = ja(), aC = Ma(), PC = Ia(), AC = (ea(), ta()), KC = Wa(), LC = Ja();
+       const vC = {
+           atrule: "AtRule",
+           comment: "Comment",
+           decl: "Declaration",
+           document: "Document",
+           root: "Root",
+           rule: "Rule"
+         },
+         bC = {
+ ... (25 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2764-L2767` → after: `L5468-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5468-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5468-L5472) · [Before (L2764-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2764-L2767)

```diff
-       forEachSelected(XX) {
-         for (const [RX, CX] of this.groups)
-           for (const fX of xn)
-             for (const aX of CX[fX].units) XX(aX.owner, "text" === fX ? "transparent" : fX, RX)
+ 
+       function kC(CC) {
+         let DC = !1,
+           lC = vC[CC.type];
+         return "decl" === CC.type ? DC = CC.prop.toLowerCase() : "atrule" === CC.type && (DC = CC.name.toLowerCase()), DC && CC.append ? [lC, lC + "-" + DC, 0, lC + "Exit", lC + "Exit-" + DC] : DC ? [lC, lC + "-" + DC, lC + "Exit", lC + "Exit-" + DC] : CC.append ? [lC, 0, lC + "E … [truncated]
```

#### 146. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2769-L2792` → after: `L5474-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5474-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5474-L5483) · [Before (L2769-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2769-L2792)

```diff
-       select(XX, RX) {
-         this.frame++, this.selectedCount = 0, this.groups.forEach(yn);
-         const {
-           model: CX,
-           mirror: fX
-         } = this;
-         if (!CX || !fX || !XX) return;
-         this.rows.length < CX.nodes.dh && (this.rows = new Int32Array(CX.nodes.dh));
-         const aX = this.rows,
-           nX = CX.meshes;
-         for (let oX = 0; oX < nX.looseCount; oX++) {
-           const XX = nX.loose[oX],
-             CX = fX.nodes[XX];
-           CX && !CX.isBlocked && CX.isEnabled() && !CX.qd.hasAZeroComponent && nX.selects(XX, RX.frustum) && (this.activate(CX, XX), this.selectedCount++)
-         }
-         const AX = nX.selectTextPlanes(RX.frustum, aX);
- ... (8 more removed lines; see GitHub link above)
+ 
+       function QC(CC) {
+         let DC;
+         return DC = "document" === CC.type ? ["Document", 0, "DocumentExit"] : "root" === CC.type ? ["Root", 0, "RootExit"] : kC(CC), {
+           eventIndex: 0,
+           events: DC,
+           iterator: 0,
+           node: CC,
+           visitorIndex: 0,
+           visitors: []
```

#### 147. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2795-L2800` → after: `L5486-L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5486-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5486-L5488) · [Before (L2795-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2795-L2800)

```diff
-       instanceBatch(XX) {
-         const RX = this.batchOf(XX);
-         return RX.dispatched || (RX.dispatched = RX.renderSelf = !0, RX.row = this.rowOf(XX)), RX
-       }
-       rowOf(XX) {
-         return XX.row
+ 
+       function rC(DC) {
+         return DC[CC] = !1, DC.nodes && DC.nodes.forEach((CC => rC(CC))), DC
```

#### 148. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2802-L2809` → after: `L5490-L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5490-L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5490-L5514) · [Before (L2802-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2802-L2809)

```diff
-       activate(XX, RX) {
-         if (!XX.Ix) {
-           const CX = XX;
-           if (CX.HaX) {
-             const XX = this.batchOf(CX);
-             XX.dispatched = !0, XX.renderSelf = !0, XX.row = RX
-           }
-           return void this.dispatch(CX, RX, RX)
+       let yC = {};
+       class iC {
+         constructor(CC, lC, oC) {
+           let PC;
+           if (this.stringified = !1, this.processed = !1, "object" !== typeof lC || null === lC || "root" !== lC.type && "document" !== lC.type)
+             if (lC instanceof iC || lC instanceof AC) PC = rC(lC.root), lC.map && ("undefined" === typeof oC.map && (oC.map = {}), oC.map.inline || (oC.map.inline = !1), oC.map.prev = lC.map);
+             else {
+               let CC = KC;
+               oC.syntax && (CC = oC.syntax.parse), oC.parser && (CC = oC.parser), CC.parse && (CC = CC.parse);
+               try {
+                 PC = CC(lC, oC)
+               } catch (LC) {
+                 this.processed = !0, this.error = LC
+               }
+               PC && !PC[DC] && aC.rebuild(PC)
+             }
+ ... (9 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2811-L2840` → after: `L5516-L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5516-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5516-L5521) · [Before (L2811-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2811-L2840)

```diff
-         const CX = XX,
-           fX = CX.saX;
-         if (fX._getWorldMatrixDeterminant() >= 0 !== CX._getWorldMatrixDeterminant() >= 0) return void this.warnOnce(`mirrored:${fX.name}`, `A mirrored InstancedMesh of ${fX.name} is not drawn yet`);
-         const aX = this.batchOf(fX);
-         aX.instances.push(CX), aX.rows.push(RX), aX.dispatched || (aX.dispatched = !0, this.dispatch(fX, RX, this.rowOf(fX)))
-       }
-       batchOf(XX) {
-         let RX = this.batches.get(XX);
-         return RX || (RX = {
-           frame: 0,
-           dispatched: !1,
-           renderSelf: !1,
-           row: -1,
-           instances: [],
-           rows: []
-         }, this.batches.set(XX, RX)), RX.frame !== this.frame && (RX.frame = this.frame, RX.dispatched = !1, RX.renderSelf = !1, RX.instances.length = 0, RX.rows.length = 0), RX
- ... (14 more removed lines; see GitHub link above)
+         async () {
+           return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
+         } catch (CC) {
+           return this.async().catch(CC)
+         } finally(CC) {
+           return this.async().then(CC, CC)
```

#### 150. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2842-L2860` → after: `L5523-L5531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5523-L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5523-L5531) · [Before (L2842-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2842-L2860)

```diff
-       }
-       groupOf(XX) {
-         let RX = this.groups.get(XX);
-         return RX || (RX = {
-           opaque: {
-             units: [],
-             rows: []
-           },
-           alphaTest: {
-             units: [],
-             rows: []
-           },
-           transparent: {
-             units: [],
-             rows: []
-           },
- ... (3 more removed lines; see GitHub link above)
+         getAsyncError() {
+           throw new Error("Use process(css).then(cb) to work with async plugins")
+         }
+         handleError(CC, DC) {
+           let lC = this.result.lastPlugin;
+           try {
+             DC && DC.addToError(CC), this.error = CC, "CssSyntaxError" !== CC.name || CC.plugin ? lC.postcssVersion : (CC.plugin = lC.postcssPlugin, CC.setMessage())
+           } catch (oC) {
+             console && console.error && console.error(oC)
```

#### 151. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2862-L2899` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5533) · [Before (L2862-L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2862-L2899)

```diff
-         }, this.groups.set(XX, RX)), RX
-       }
-     }
- 
-     function mn(XX) {
-       XX.opaque.length = 0, XX.transparent.length = 0
-     }
-     class vn {
-       constructor() {
-         this.ii = new Map, this.enabled = [], this.groups = new Map, this.Td = [], this.warned = new Set, this.selected = 0, this.drawn = 0
-       }
-       add(XX) {
-         if (this.ii.has(XX)) return;
-         const RX = {
-           mesh: XX,
-           observer: XX.onEffectiveEnabledStateChangedObservable.add((XX => {
- ... (22 more removed lines; see GitHub link above)
+           return CC
```

#### 152. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2901-L2905` → after: `L5535-L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5535-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5535-L5590) · [Before (L2901-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2901-L2905)

```diff
-       }
-       forEachSelected(XX) {
-         for (const [RX, CX] of this.groups) {
-           for (const fX of CX.opaque) XX(fX.owner, "opaque", RX);
-           for (const fX of CX.transparent) XX(fX.owner, "transparent", RX)
+         prepareVisitors() {
+           this.listeners = {};
+           let CC = (CC, DC, lC) => {
+             this.listeners[DC] || (this.listeners[DC] = []), this.listeners[DC].push([CC, lC])
+           };
+           for (let DC of this.plugins)
+             if ("object" === typeof DC)
+               for (let lC in DC) {
+                 if (!bC[lC] && /^[A-Z]/.test(lC)) throw new Error(`Unknown event ${lC} in ${DC.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
+                 if (!cC[lC])
+                   if ("object" === typeof DC[lC])
+                     for (let oC in DC[lC]) CC(DC, "*" === oC ? lC : lC + "-" + oC.toLowerCase(), DC[lC][oC]);
+                   else "function" === typeof DC[lC] && CC(DC, lC, DC[lC])
+               }
+           this.hasListener = Object.keys(this.listeners).length > 0
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2907-L2922` → after: `L5592-L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5592-L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5592-L5604) · [Before (L2907-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2907-L2922)

```diff
-         for (const RX of this.Td) XX(RX.mesh, "opaque", 0)
-       }
-       group(XX) {
-         return this.groups.get(XX)
-       }
-       forEachGroup(XX) {
-         this.groups.forEach(XX)
-       }
-       select(XX, RX) {
-         if (this.drawn = 0, this.selected = 0, this.Td.length = 0, this.groups.forEach(mn), !XX) return;
-         const CX = this.enabled;
-         for (let fX = 0; fX < CX.length; fX++) {
-           const aX = CX[fX];
-           if (aX.steady && RX(aX, XX)) {
-             this.selected++, this.Td.push(aX);
-             continue
+         runOnRoot(CC) {
+           this.result.lastPlugin = CC;
+           try {
+             if ("object" === typeof CC && CC.Once) {
+               if ("document" === this.result.root.type) {
+                 let DC = this.result.root.nodes.map((DC => CC.Once(DC, this.helpers)));
+                 return hC(DC[0]) ? Promise.all(DC) : DC
+               }
+               return CC.Once(this.result.root, this.helpers)
+             }
+             if ("function" === typeof CC) return CC(this.result.root, this.result)
+           } catch (DC) {
+             throw this.handleError(DC)
```

#### 154. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2924-L2929` → after: `L5606-L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5606-L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5606-L5622) · [Before (L2924-L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2924-L2929)

```diff
-           const nX = aX.mesh;
-           if (nX.isBlocked || nX.qd.hasAZeroComponent) continue;
-           if (!nX.isVisible || nX.visibility <= 0 || 0 === (nX.layerMask & XX.layerMask)) continue;
-           if (nX.HaX) {
-             this.warned.has(nX.name) || (this.warned.add(nX.name), console.warn(`Lite: thin instance base ${nX.name} has InstancedMeshes and is not drawn`));
-             continue
+         }
+         stringify() {
+           if (this.error) throw this.error;
+           if (this.stringified) return this.result;
+           this.stringified = !0, this.sync();
+           let CC = this.result.opts,
+             DC = oC;
+           CC.syntax && (DC = CC.syntax.stringify), CC.stringifier && (DC = CC.stringifier), DC.stringify && (DC = DC.stringify);
+           let aC = new lC(DC, this.result.root, this.result.opts).generate();
+           return this.result.css = aC[0], this.result.map = aC[1], this.result
+         }
+         sync() {
+           if (this.error) throw this.error;
+           if (this.processed) return this.result;
+           if (this.processed = !0, this.processing) throw this.getAsyncError();
+           for (let CC of this.plugins) {
+ ... (1 more added lines; see GitHub link above)
```

#### 155. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2931-L2939` → after: `L5624-L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5624-L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5624-L5630) · [Before (L2931-L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2931-L2939)

```diff
-           const {
-             parts: AX
-           } = nX;
-           if (!AX) continue;
-           nX.computeWorldMatrix(), this.selected++;
-           const oX = this.listsFor(nX.renderingGroupId);
-           for (const XX of Un(AX)) {
-             const RX = Fn(XX);
-             RX && (RX.needAlphaBlendingForMesh(nX) ? oX.transparent.push(XX) : oX.opaque.push(XX))
+           if (this.prepareVisitors(), this.hasListener) {
+             let DC = this.result.root;
+             for (; !DC[CC];) DC[CC] = !0, this.walkSync(DC);
+             if (this.listeners.OnceExit)
+               if ("document" === DC.type)
+                 for (let CC of DC.nodes) this.visitSync(this.listeners.OnceExit, CC);
+               else this.visitSync(this.listeners.OnceExit, DC)
```

#### 156. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2942-L2950` → after: `L5634-L5635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5634-L5635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5634-L5635) · [Before (L2942-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2942-L2950)

```diff
-       }
-       OW(XX, RX) {
-         if (RX === XX.index >= 0) return;
-         XX.steady = null;
-         const CX = this.enabled;
-         if (RX) XX.index = CX.length, CX.push(XX);
-         else {
-           const RX = CX.pop();
-           RX !== XX && (CX[XX.index] = RX, RX.index = XX.index), XX.index = -1
+         then(CC, DC) {
+           return this.async().then(CC, DC)
```

#### 157. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L2952-L3050` → after: `L5637-L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5637-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5637-L5650) · [Before (L2952-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L2952-L3050)

```diff
-       }
-       listsFor(XX) {
-         let RX = this.groups.get(XX);
-         return RX || (RX = {
-           opaque: [],
-           transparent: []
-         }, this.groups.set(XX, RX)), RX
-       }
-     }
-     var Kn = CX(41344);
-     class qn {
-       constructor() {
-         this.bundle = null, this.stale = !0, this.ii = new Set
-       }
-     }
-     class Yn {
- ... (83 more removed lines; see GitHub link above)
+         toString() {
+           return this.css
+         }
+         visitSync(CC, DC) {
+           for (let [oC, aC] of CC) {
+             let CC;
+             this.result.lastPlugin = oC;
+             try {
+               CC = aC(DC, this.helpers)
+             } catch (lC) {
+               throw this.handleError(lC, DC.proxyOf)
+             }
+             if ("root" !== DC.type && "document" !== DC.type && !DC.parent) return !0;
+             if (hC(CC)) throw this.getAsyncError()
```

#### 158. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3052-L3113` → after: `L5652-L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5652-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5652-L5721) · [Before (L3052-L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3052-L3113)

```diff
-           let cX;
-           if (iX.PU && "indirect" !== fX) {
-             const XX = iX.unit.owner;
-             cX = "direct" === fX && (0, Kn.s)(XX) || (0, Kn.m)(XX) || void 0
-           }
-           if (nX && this.keep(iX, aX, nX.ii), 0 === (null === (oX = cX) || void 0 === oX ? void 0 : oX.count)) continue;
-           this.binder.bind(XX, aX, LX, this.slots.bindGroup, iX.slot * da);
-           const dX = 5 * iX.slot;
-           if ("indirect" === fX) {
-             aX.indexBuffer ? XX.drawIndexedIndirect(this.argsBuffer, 4 * dX) : XX.drawIndirect(this.argsBuffer, 4 * dX);
-             continue
-           }
-           const hX = this.args;
-           cX ? Dn(XX, null !== aX.indexBuffer, hX, dX, cX) : aX.indexBuffer ? XX.drawIndexed(hX[dX], hX[dX + 1], hX[dX + 2], 0, 0) : XX.draw(hX[dX], hX[dX + 1], hX[dX + 2], 0)
-         }
-         nX && (nX.stale = AX)
- ... (46 more removed lines; see GitHub link above)
+         }
+         visitTick(DC) {
+           let lC = DC[DC.length - 1],
+             {
+               node: oC,
+               visitors: aC
+             } = lC;
+           if ("root" !== oC.type && "document" !== oC.type && !oC.parent) return void DC.pop();
+           if (aC.length > 0 && lC.visitorIndex < aC.length) {
+             let [CC, DC] = aC[lC.visitorIndex];
+             lC.visitorIndex += 1, lC.visitorIndex === aC.length && (lC.visitors = [], lC.visitorIndex = 0), this.result.lastPlugin = CC;
+             try {
+               return DC(oC.toProxy(), this.helpers)
+             } catch (AC) {
+               throw this.handleError(AC, oC)
+             }
+ ... (54 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3117-L3166` → after: `L5728-L5759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5728-L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5728-L5759) · [Before (L3117-L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3117-L3166)

```diff
-     function In(XX, RX) {
-       if (XX.pipelineKey !== RX.pipelineKey || XX.materialGroup !== RX.material.bindGroup || XX.indexBuffer !== RX.indexBuffer || XX.indexFormat !== RX.indexFormat || XX.vertexOffsets !== RX.vertexOffsets || XX.vertexBuffers.length !== RX.vertexBuffers.length) return !1;
-       for (let CX = 0; CX < XX.vertexBuffers.length; CX++)
-         if (XX.vertexBuffers[CX] !== RX.vertexBuffers[CX]) return !1;
-       return !0
-     }
- 
-     function wn(XX, RX) {
-       return Cn(XX.draw, RX.draw)
-     }
-     const Hn = new WeakMap,
-       sn = {
-         depth: !1,
-         sunShadow: !1
-       };
- 
- ... (34 more removed lines; see GitHub link above)
+     function fa() {
+       if (ia) return ya;
+       ia = 1;
+       let CC = function() {
+           if (ra) return Qa;
+           ra = 1;
+           let CC = Ta(),
+             DC = ja(),
+             lC = (ea(), Wa());
+           const oC = ta();
+           class aC {
+             constructor(lC, aC, PC) {
+               let AC;
+               aC = aC.toString(), this.stringified = !1, this._processor = lC, this._css = aC, this._opts = PC, this._map = void 0;
+               let KC = DC;
+               this.result = new oC(this._processor, AC, this._opts), this.result.css = aC;
+ ... (16 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3168-L3172` → after: `L5761-L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5761-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5761-L5763) · [Before (L3168-L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3168-L3172)

```diff
-           }, {
-             binding: RX.GP,
-             visibility: XX,
-             buffer: {
-               type: "read-only-storage"
+             sync() {
+               if (this.error) throw this.error;
+               return this.result
```

#### 161. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3174-L3178` → after: `L5765-L5766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5765-L5766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5765-L5766) · [Before (L3174-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3174-L3178)

```diff
-           }, {
-             binding: RX.special,
-             visibility: XX,
-             buffer: {
-               type: "read-only-storage"
+             then(CC, DC) {
+               return this.async().then(CC, DC)
```

#### 162. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3180-L3185` → after: `L5768-L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5768-L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5768-L5769) · [Before (L3180-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3180-L3185)

```diff
-           }, {
-             binding: RX.volume,
-             visibility: XX,
-             texture: {
-               sampleType: "float",
-               viewDimension: "3d"
+             toString() {
+               return this._css
```

#### 163. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3187-L3191` → after: `L5771-L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5771-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5771-L5772) · [Before (L3187-L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3187-L3191)

```diff
-           }, {
-             binding: RX.sampler,
-             visibility: XX,
-             sampler: {
-               type: "filtering"
+             warnings() {
+               return []
```

#### 164. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3193-L3197` → after: `L5774-L5775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5774-L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5774-L5775) · [Before (L3193-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3193-L3197)

```diff
-           }, {
-             binding: RX.entities,
-             visibility: XX,
-             buffer: {
-               type: "read-only-storage"
+             get content() {
+               return this.result.css
```

#### 165. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3199-L3203` → after: `L5777-L5804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5777-L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5777-L5804) · [Before (L3199-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3199-L3203)

```diff
-           }, {
-             binding: RX.entityGrids,
-             visibility: XX,
-             buffer: {
-               type: "read-only-storage"
+             get css() {
+               return this.result.css
+             }
+             get map() {
+               return this.result.map
+             }
+             get messages() {
+               return []
+             }
+             get opts() {
+               return this.result.opts
+             }
+             get processor() {
+               return this.result.processor
+             }
+             get root() {
+ ... (12 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3212-L3218` → after: `L5807-L5856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5807-L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5807-L5856) · [Before (L3212-L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3212-L3218)

```diff
-         }), aX = XX.createBindGroupLayout({
-           label: `${RX.depth?"terrain-":""}shader-pack-inputs${fX}`,
-           entries: nX
-         }), CX.set(fX, aX)
-       }
-       return aX
-     }
+           return Qa = aC, aC.default = aC, Qa
+         }(),
+         DC = ma(),
+         lC = Ia(),
+         oC = Ja();
+       class aC {
+         constructor() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+           this.version = "8.4.38", this.plugins = this.normalize(CC)
+         }
+         normalize(CC) {
+           let DC = [];
+           for (let lC of CC)
+             if (!0 === lC.postcss ? lC = lC() : lC.postcss && (lC = lC.postcss), "object" === typeof lC && Array.isArray(lC.plugins)) DC = DC.concat(lC.plugins);
+             else if ("object" === typeof lC && lC.postcssPlugin) DC.push(lC);
+           else if ("function" === typeof lC) DC.push(lC);
+ ... (34 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3220-L3222` → after: `L5858-L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5858-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5858-L5903) · [Before (L3220-L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3220-L3222)

```diff
-     function gn(XX) {
-       return On(XX, sn)
-     }
+           function KC(LC, vC) {
+             if (Array.isArray(LC)) return LC.map((CC => KC(CC)));
+             let {
+               inputs: bC,
+               ...cC
+             } = LC;
+             if (bC) {
+               vC = [];
+               for (let CC of bC) {
+                 let lC = {
+                   ...CC,
+                   __proto__: aC.prototype
+                 };
+                 lC.map && (lC.map = {
+                   ...lC.map,
+                   __proto__: DC.prototype
+ ... (30 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3224-L3228` → after: `L5905-L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5905-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5905-L5941) · [Before (L3224-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3224-L3228)

```diff
-     function En(XX, RX) {
-       if (!RX) return !1;
-       const CX = (0, ER.h)(XX);
-       return !!CX && nf(CX, RX)
-     }
+       function XC() {
+         for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
+         return 1 === DC.length && Array.isArray(DC[0]) && (DC = DC[0]), new aC(DC)
+       }
+       return XC.plugin = function(CC, DC) {
+         let lC, oC = !1;
+ 
+         function PC() {
+           console && console.warn && !oC && (oC = !0, console.warn(CC + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
+             NODE_ENV: "production",
+             PUBLIC_URL: "",
+             WDS_SOCKET_HOST: void 0,
+             WDS_SOCKET_PATH: void 0,
+             WDS_SOCKET_PORT: void 0,
+             FAST_REFRESH: !0,
+             REACT_APP_DEV_URLS: "false"
+ ... (21 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3230-L3238` → after: `L5943-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5943-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5943-L5951) · [Before (L3230-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3230-L3238)

```diff
-     function tn(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!xf(RX)) return [];
-       return [On(XX, {
-         depth: Bf(RX.packVariant),
-         sunShadow: En(RX.packVariant, CX),
-         shadowMask: fX
-       })]
+     function za(CC) {
+       const DC = [];
+       for (const lC in CC) {
+         const oC = CC[lC];
+         if ("string" !== typeof oC) continue;
+         const aC = DP(lC);
+         DC.push(`${aC}: ${oC};`)
+       }
+       return DC.join(" ")
```

#### 170. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3241-L3257` → after: `L5959-L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5959-L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5959-L5960) · [Before (L3241-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3241-L3257)

```diff
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.device = XX, this.sunShadow = CX, this.bindGroup = void 0, this.buffer = void 0, this.textures = void 0, this.data = new ArrayBuffer(gR.i), this.groups = new Map, this.depthView = null, this.maskView = null, this.buffer = XX.createBuffer({
-           label: "shader-pack-inputs",
-           size: gR.i,
-           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-         });
-         const fX = (0, gR.w)(RX);
-         this.textures = XX.createBuffer({
-           label: "shader-pack-textures",
-           size: fX.byteLength,
-           usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
-         }), XX.queue.writeBuffer(this.textures, 0, fX), this.bindGroup = XX.createBindGroup({
-           label: "shader-pack-inputs",
-           layout: gn(XX),
-           entries: this.entries()
- ... (1 more removed lines; see GitHub link above)
+       constructor() {
+         Ko(this, "parentElement", null), Ko(this, "parentNode", null), Ko(this, "ownerDocument"), Ko(this, "firstChild", null), Ko(this, "lastChild", null), Ko(this, "previousSibling", null), Ko(this, "nextSibling", null), Ko(this, "ELEMENT_NODE", 1), Ko(this, "TEXT_NODE", 3), Ko … [truncated]
```

#### 171. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3259-L3307` → after: `L5962-L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5962-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5962-L5965) · [Before (L3259-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3259-L3307)

```diff
-       entries() {
-         return [{
-           binding: gR.d,
-           resource: {
-             buffer: this.buffer
-           }
-         }, {
-           binding: gR.v,
-           resource: {
-             buffer: this.textures
-           }
-         }]
-       }
-       write(XX, RX, CX) {
-         (0, gR.C)(this.data, {
-           seconds: XX.seconds(),
- ... (33 more removed lines; see GitHub link above)
+       get childNodes() {
+         const CC = [];
+         let DC = this.firstChild;
+         for (; DC;) CC.push(DC), DC = DC.nextSibling;
```

#### 172. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3310-L3313` → after: `L5968-L5988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5968-L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5968-L5988) · [Before (L3310-L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3310-L3313)

```diff
-       bind(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         XX.setBindGroup(gR.f, this.bindGroupFor(RX, CX, fX))
+       contains(CC) {
+         if (!(CC instanceof lP)) return !1;
+         if (CC.ownerDocument !== this.ownerDocument) return !1;
+         if (CC === this) return !0;
+         for (; CC.parentNode;) {
+           if (CC.parentNode === this) return !0;
+           CC = CC.parentNode
+         }
+         return !1
+       }
+       appendChild(CC) {
+         throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
+       }
+       insertBefore(CC, DC) {
+         throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3316-L3328` → after: `L5991-L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5991-L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5991-L5999) · [Before (L3316-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3316-L3328)

```diff
- 
-     function XA(XX, RX, CX) {
-       if (XX.gpuVersion === RX.gpuBuffersVersion) return !0;
-       let fX;
-       do {
-         if (fX = RX.gpuBuffersVersion, !RA(XX, RX, CX)) return !1
-       } while (RX.gpuBuffersVersion !== fX);
-       return XX.gpuVersion = fX, XX.fitInstances = 0, !0
-     }
- 
-     function RA(XX, RX, CX) {
-       let fX = null;
-       for (let nX = 0; nX < XX.slotData.length; nX++) {
+     class oP extends lP {
+       constructor() {
+         for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
+         super(DC), Ko(this, "nodeType", 9), Ko(this, "nodeName", "#document"), Ko(this, "compatMode", "CSS1Compat"), Ko(this, "RRNodeType", ga.Document), Ko(this, "textContent", null), this.ownerDocument = this
+       }
+       get documentElement() {
+         return this.childNodes.find((CC => CC.RRNodeType === ga.Element && "HTML" === CC.tagName)) || null
+       }
+       get body() {
```

#### 174. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3330-L3335` → after: `L6001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6001) · [Before (L3330-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3330-L3335)

```diff
-         const AX = XX.slotData[nX],
-           oX = AX ? RX.gpuBuffer(AX) : CX;
-         if (!oX) return !1;
-         AX && XX.layout.instanceEnds[nX] < 0 && RX.cover(AX, Number.POSITIVE_INFINITY), XX.buffers[nX] = oX;
-         const iX = XX.E_[nX] + (AX ? RX.gpuOffset(AX) : 0);
-         iX !== (null !== (aX = fX) && void 0 !== aX ? aX : XX.offsets)[nX] && (fX ??= XX.offsets.slice(), fX[nX] = iX), XX.ends[nX] = AX ? RX.gpuEnd(AX) : oX.size
+         return (null == (CC = this.documentElement) ? void 0 : CC.childNodes.find((CC => CC.RRNodeType === ga.Element && "BODY" === CC.tagName))) || null
```

#### 175. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3337-L3359` → after: `L6003-L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6003-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6003-L6005) · [Before (L3337-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3337-L3359)

```diff
-       return fX && (XX.offsets = fX), !0
-     }
- 
-     function CA(XX, RX, CX, fX) {
-       if (RX <= XX.fitInstances) return null;
-       const {
-         layout: aX,
-         ends: nX,
-         offsets: AX,
-         slotData: oX,
-         E_: iX
-       } = XX;
-       let LX = !1;
-       for (let cX = 0; cX < aX.buffers.length; cX++) {
-         const XX = aX.instanceEnds[cX];
-         if (XX < 0) continue;
- ... (7 more removed lines; see GitHub link above)
+       get head() {
+         var CC;
+         return (null == (CC = this.documentElement) ? void 0 : CC.childNodes.find((CC => CC.RRNodeType === ga.Element && "HEAD" === CC.tagName))) || null
```

#### 176. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3361-L3406` → after: `L6007-L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6007-L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6007-L6008) · [Before (L3361-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3361-L3406)

```diff
-       return LX && XA(XX, CX, fX), XX.fitInstances = RX, null
-     }
-     var fA = CX(39325),
-       aA = CX(39352);
-     const nA = "vertexOutputs.position=scene.viewProjection*worldPos;\n",
-       AA = "var baseAmbientColor: vec3f= vec3f(1.,1.,1.);\n",
-       oA = "color=vec4f(color.rgb,color.a*mesh.visibility);\n",
-       iA = `((vertexInputs.aPackedLightLevels >> 16u) | ${MR.d.placed}u)`,
-       LA = "u32(vertexInputs.aShaderPackItem.x)",
-       cA = `${MR.d.lifeform}u`;
- 
-     function dA(XX) {
-       return "item" === XX.kind ? "bloxdSpItemLocalPosition(positionUpdated, vertexInputs.aShaderPackItem)" : "positionUpdated"
-     }
-     const hA = "bloxdSpEnchant",
-       PA = "floor(finalWorld[3].xyz)";
- ... (30 more removed lines; see GitHub link above)
+       get implementation() {
+         return this
```

#### 177. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3408-L3417` → after: `L6010-L6036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6010-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6010-L6036) · [Before (L3408-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3408-L3417)

```diff
-     }
- 
-     function QA(XX) {
-       if ("item" === XX.kind) {
-         return {
-           vertexFlags: `(${LA} & 0xffffu)`,
-           varying: "vPackItem",
-           value: LA,
-           flags: "(fragmentInputs.vPackItem & 0xffffu)",
-           enchantTier: "(fragmentInputs.vPackItem >> 16u)"
+       get firstElementChild() {
+         return this.documentElement
+       }
+       appendChild(CC) {
+         const DC = CC.RRNodeType;
+         if ((DC === ga.Element || DC === ga.DocumentType) && this.childNodes.some((CC => CC.RRNodeType === DC))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${DC===ga.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
+         const lC = hP(this, CC);
+         return lC.parentElement = null, lC
+       }
+       insertBefore(CC, DC) {
+         const lC = CC.RRNodeType;
+         if ((lC === ga.Element || lC === ga.DocumentType) && this.childNodes.some((CC => CC.RRNodeType === lC))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${lC===ga.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
+         const oC = kP(this, CC, DC);
+         return oC.parentElement = null, oC
+       }
+       removeChild(CC) {
+ ... (11 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3420-L3491` → after: `L6039-L6040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6039-L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6039-L6040) · [Before (L3420-L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3420-L3491)

```diff
-       return XX.defines.BLOXD_LIGHT_WORD ? {
-         vertexFlags: iA,
-         varying: "vPackFlags",
-         value: iA,
-         flags: "fragmentInputs.vPackFlags",
-         enchantTier: "0u"
-       } : null
-     }
- 
-     function TA(XX) {
-       return "lifeform" === XX.kind ? cA : "0u"
-     }
- 
-     function uA(XX) {
-       return !!XX.BLOXD_PLUGIN_ENCHANTMENT
-     }
- ... (56 more removed lines; see GitHub link above)
+       createDocument(CC, DC, lC) {
+         return new oP
```

#### 179. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3493-L3533` → after: `L6042-L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6042-L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6042-L6044) · [Before (L3493-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3493-L3533)

```diff
-     }
- 
-     function JA(XX, RX) {
-       return "box" === RX.kind && !!XX.hooks.surface && null !== ZA(RX)
-     }
- 
-     function pA(XX, RX) {
-       return XX.reads.fragment.includes(RX)
-     }
- 
-     function BA(XX) {
-       return !!XX.BLOXD_LIGHTING && !XX.BLOXD_UNLIT
-     }
- 
-     function VA(XX, RX, CX, fX) {
-       const aX = XX.filter((XX => {
- ... (25 more removed lines; see GitHub link above)
+       createDocumentType(CC, DC, lC) {
+         const oC = new aP(CC, DC, lC);
+         return oC.ownerDocument = this, oC
```

#### 180. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3535-L3552` → after: `L6046-L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6046-L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6046-L6048) · [Before (L3535-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3535-L3552)

```diff
-       const {
-         overlay: dX
-       } = RX;
-       dX && zA(RX) && aX.surface && (cX = cX.filter((XX => !NA(XX, dX))));
-       const hX = aX.light ? function(XX) {
-         return "placed" === XX.kind ? {
-           name: "terrain",
-           engine: (0, HR.Z)(SX.b.WGSL),
-           pack: (0, HR.ob)(SX.b.WGSL)
-         } : XX.defines.BLOXD_PLUGIN_ENTITY_LIGHT ? {
-           name: "entity",
-           engine: (0, HR.Q)(SX.b.WGSL),
-           pack: (0, HR.lb)(SX.b.WGSL)
-         } : null
-       }(RX) : null;
-       if (hX && (cX = VA(cX, hX.engine, hX.pack, `${hX.name} light`), "placed" !== nX && BA(AX))) {
- ... (2 more removed lines; see GitHub link above)
+       createElement(CC) {
+         const DC = new PP(CC);
+         return DC.ownerDocument = this, DC
```

#### 181. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3554-L3556` → after: `L6050-L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6050-L6051) · [Before (L3554-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3554-L3556)

```diff
-       return {
-         vertexCode: oX,
-         fragmentCode: cX
+       createElementNS(CC, DC) {
+         return this.createElement(DC)
```

#### 182. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3558-L3627` → after: `L6053-L6055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6053-L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6053-L6055) · [Before (L3558-L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3558-L3627)

```diff
-     }
- 
-     function UA(XX, RX, CX, fX) {
-       return ff(XX, RX, CX, fX, "model")
-     }
-     const FA = "\t@builtin(position) position: vec4f,\n";
- 
-     function xA(XX, RX) {
-       const CX = /^(?:(?:diagnostic|enable|requires)\b[^;]*;\n)*/.exec(XX)[0];
-       return `${CX}${RX}${XX.slice(CX.length)}`
-     }
- 
-     function yA(XX, RX, CX) {
-       let fX = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const {
-         hooks: aX
- ... (54 more removed lines; see GitHub link above)
+       createTextNode(CC) {
+         const DC = new LP(CC);
+         return DC.ownerDocument = this, DC
```

#### 183. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3629-L3634` → after: `L6057-L6059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6057-L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6057-L6059) · [Before (L3629-L3634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3629-L3634)

```diff
-       const bX = `${Lf(RX,nX,function(XX,RX){return RX.TWOSIDEDLIGHTING?XX:`select(-(${XX}), ${XX}, fragmentInputs.frontFacing)`}(iX.normal,oX),iX.flags)}${Tf(aX,RX.strict,RX.program,hX,iX)}`;
-       bX && (NX = UA(NX, AA, `${bX.slice(1)}${AA}`, "surface")), nX && RX.sunShadow && !oX.TWOSIDEDLIGHTING && (NX = UA(NX, FA, `${FA}\t@builtin(front_facing) frontFacing: bool,\n`, "front facing"));
-       const QX = Sf(aX);
-       if (QX) {
-         const XX = jf(aX, BA(oX), !0, iX);
-         NX = UA(NX, oA, `${XX}${QX.slice(1)}${oA}`, "light")
+       createComment(CC) {
+         const DC = new vP(CC);
+         return DC.ownerDocument = this, DC
```

#### 184. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3636-L3640` → after: `L6061-L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6061-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6061-L6066) · [Before (L3636-L3640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3636-L3640)

```diff
-       const TX = JA(RX, CX) ? Pf : "";
-       return {
-         ...XX,
-         vertex: xA(GX, PX(cX, !1, TX)),
-         fragment: xA(NX, PX(hX, nX))
+       createCDATASection(CC) {
+         const DC = new bP(CC);
+         return DC.ownerDocument = this, DC
+       }
+       toString() {
+         return "RRDocument"
```

#### 185. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3643-L3649` → after: `L6069-L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6069-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6069-L6071) · [Before (L3643-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3643-L3649)

```diff
-     const kA = {
-       name: "earthSky",
-       uniqueId: -1
-     };
-     class mA {
-       constructor(XX, RX) {
-         this.resources = XX, this.epoch = RX, this.instances = new Map, this.vertexCode = [], this.fragmentCode = [], this.pluginUniforms = [], this.codeKey = "", this.codeVersion = -1
+     class aP extends lP {
+       constructor(CC, DC, lC) {
+         super(), Ko(this, "nodeType", 10), Ko(this, "RRNodeType", ga.DocumentType), Ko(this, "name"), Ko(this, "publicId"), Ko(this, "systemId"), Ko(this, "textContent", null), this.name = CC, this.publicId = DC, this.systemId = lC, this.nodeName = CC
```

#### 186. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3651-L3653` → after: `L6073-L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6073-L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6073-L6074) · [Before (L3651-L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3651-L3653)

```diff
-       release() {
-         for (const XX of this.instances.values()) XX.released = !0, this.resources.destroyBuffer(XX.buffer);
-         this.instances.clear()
+       toString() {
+         return "RRDocumentType"
```

#### 187. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3656-L3708` → after: `L6077-L6079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6077-L6079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6077-L6079) · [Before (L3656-L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3656-L3708)

```diff
- 
-     function vA(XX) {
-       return XX.failed && null !== XX.packGroup
-     }
-     class KA {
-       constructor(XX, RX, CX) {
-         let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new vn,
-           aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new kn;
-         this.device = XX, this.resources = RX, this.skyLastRenderable = void 0, this.opaqueRenderable = void 0, this.transparentRenderable = void 0, this.frontRenderable = void 0, this.q_ = void 0, this.modelMeshes = void 0, this.thinBundle = void 0, this.binder = new Xn, this.sc … [truncated]
-           label: "meshes-frame",
-           entries: [{
-             binding: 0,
-             visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
-             buffer: {
-               type: "uniform"
-             }
- ... (37 more removed lines; see GitHub link above)
+     class PP extends lP {
+       constructor(CC) {
+         super(), Ko(this, "nodeType", 1), Ko(this, "RRNodeType", ga.Element), Ko(this, "tagName"), Ko(this, "attributes", {}), Ko(this, "shadowRoot", null), Ko(this, "scrollLeft"), Ko(this, "scrollTop"), this.tagName = CC.toUpperCase(), this.nodeName = CC.toUpperCase()
```

#### 188. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3710-L3711` → after: `L6081-L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6081-L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6081-L6083) · [Before (L3710-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3710-L3711)

```diff
-       get pipelinesCompiling() {
-         return this.compiling
+       get textContent() {
+         let CC = "";
+         return this.childNodes.forEach((DC => CC += DC.textContent)), CC
```

#### 189. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3713-L3734` → after: `L6085-L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6085-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6085-L6086) · [Before (L3713-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3713-L3734)

```diff
-       prepare(XX, RX, CX) {
-         var fX;
-         let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this.frame++, this.view = RX, this.drawDefines.view = RX, this.thinBundle.bJ(), this.writeFrameUniforms();
-         const nX = null !== (fX = null === aX || void 0 === aX ? void 0 : aX.defineFor("model")) && void 0 !== fX ? fX : 0;
-         this.drawDefines.modelPackVariant = nX, aX && 0 !== nX && (this.packInputs ??= new rn(this.device, aX.textureLayers(), this.sunShadow), this.packInputs.write(aX, RX.eye, aX.EN())), this.lists.clear(), this.slotCount = 0;
-         const AX = XX.activeCamera;
-         this.q_.select(AX, this.keepSteadyBase), this.modelMeshes.select(AX, RX), CX && this.pushEarthSky(CX), this.lists.collect(XX), this.thinBundle.Kd(), this.uploadMeshSlots()
-       }
-       pushDraws(XX, RX, CX, fX, aX, nX) {
-         let AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const oX = nX.length;
-         for (let iX = 0; iX < CX; iX++) {
-           const CX = RX[iX];
-           let oX = this.retainedDraw(XX, CX, fX, aX);
-           if (void 0 === oX && (oX = this.drawFor(XX, CX, fX, aX), this.retain(CX, oX)), oX) {
- ... (6 more removed lines; see GitHub link above)
+       set textContent(CC) {
+         this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(CC))
```

#### 190. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3736-L3747` → after: `L6088-L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6088-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6088-L6091) · [Before (L3736-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3736-L3747)

```diff
-       bundleDraws(XX, RX, CX) {
-         let fX = 0;
-         for (const aX of RX) {
-           let RX = this.retainedDraw(XX, aX, CX, !1);
-           const nX = void 0 !== RX;
-           if (void 0 === RX && (RX = this.drawFor(XX, aX, CX, !1), this.retain(aX, RX)), RX) {
-             const XX = aX.owner,
-               CX = this.thinBundle.add(aX, RX, XX.getWorldMatrix().m, XX.visibility);
-             nX && this.steadyFrom(aX, RX, CX), fX++
-           }
-         }
-         return fX
+       get classList() {
+         return new cP(this.attributes.class, (CC => {
+           this.attributes.class = CC
+         }))
```

#### 191. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3749-L3773` → after: `L6093-L6120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6093-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6093-L6120) · [Before (L3749-L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3749-L3773)

```diff
-       steadyFrom(XX, RX, CX) {
-         const fX = XX.owner,
-           aX = this.q_.base(fX),
-           nX = fX.material,
-           {
-             drawState: AX,
-             instance: oX
-           } = RX.inputs.retained;
-         if (!aX || !nX || 1 !== XX.parts.materials.length || Fn(XX) !== nX) return;
-         const iX = aX.steady ??= {
-           unit: XX,
-           material: nX,
-           visibility: 1,
-           draw: RX,
-           record: CX,
-           drawState: AX,
- ... (9 more removed lines; see GitHub link above)
+       get id() {
+         return this.attributes.id || ""
+       }
+       get className() {
+         return this.attributes.class || ""
+       }
+       get style() {
+         const CC = this.attributes.style ? function(CC) {
+             const DC = {},
+               lC = /:(.+)/;
+             return CC.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(CC) {
+               if (CC) {
+                 const oC = CC.split(lC);
+                 oC.length > 1 && (DC[pa(oC[0].trim())] = oC[1].trim())
+               }
+             })), DC
+ ... (12 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3775-L3867` → after: `L6122-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6122-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6122-L6158) · [Before (L3775-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3775-L3867)

```diff
-       keepSteady(XX, RX) {
-         const CX = XX.steady;
-         if (CX.handedFrame !== this.frame - 1 || (this.frame + CX.phase) % 8 === 0) return !1;
-         const fX = XX.mesh,
-           {
-             unit: aX,
-             draw: nX,
-             instance: AX,
-             drawState: oX
-           } = CX,
-           iX = fX.forcedInstanceCount || fX.Z8;
-         if (!fX.isVisible || fX.HaX || fX.visibility !== CX.visibility || 0 === (fX.layerMask & RX.layerMask) || fX.material !== CX.material || 0 !== fX.renderingGroupId || fX.hasVertexAlpha || !this.drawDefines.definesHold(oX, aX, oX.instancing) || CX.gpuVersion !== this.resourc … [truncated]
-         if (AX.frame !== this.frame && this.bindMaterial(AX, this.modelUniforms.refreshModelUniforms(fX.Bx(), AX, AX.model, this.view)), !AX.bindable || AX.bindGroup !== CX.bindGroup) return !1;
-         const LX = fX.computeWorldMatrix(),
-           cX = LX.updateFlag !== CX.worldFlag;
-         return CX.worldFlag = LX.updateFlag, nX.instances = iX, this.thinBundle.addAgain(CX.record, nX, cX ? LX.m : null, CX.visibility), CX.handedFrame = this.frame, this.q_.drawn++, !0
- ... (77 more removed lines; see GitHub link above)
+       getAttribute(CC) {
+         return void 0 === this.attributes[CC] ? null : this.attributes[CC]
+       }
+       setAttribute(CC, DC) {
+         this.attributes[CC] = DC
+       }
+       setAttributeNS(CC, DC, lC) {
+         this.setAttribute(DC, lC)
+       }
+       removeAttribute(CC) {
+         delete this.attributes[CC]
+       }
+       appendChild(CC) {
+         return hP(this, CC)
+       }
+       insertBefore(CC, DC) {
+ ... (21 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3869-L3897` → after: `L6160-L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6160-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6160-L6161) · [Before (L3869-L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3869-L3897)

```diff
-       indexKey(XX) {
-         const RX = hn(XX);
-         return RX ? this.resources.modelIndex(RX) : null
-       }
-       setRange(XX, RX, CX, fX) {
-         CX && (XX.indexBuffer = CX, XX.indexFormat = this.resources.indexFormat(fX));
-         const aX = 4 * RX.range + (CX ? 0 : 2);
-         XX.unit = RX, XX.first = RX.parts.Je[aX], XX.count = RX.parts.Je[aX + 1]
-       }
-       makeDraw(XX, RX, CX, fX, aX) {
-         RX.state !== CX && (RX.state = CX, RX.pipelineKey = `${XX.id}|${RX.layout.key}|${CX.key}`, RX.pipeline = null);
-         const nX = RX.draw ??= {
-           program: XX,
-           inputs: RX,
-           pipelineKey: "",
-           layout: RX.layout,
- ... (13 more removed lines; see GitHub link above)
+       attachShadow(CC) {
+         throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
```

#### 194. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3899-L3907` → after: `L6163-L6164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6163-L6164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6163-L6164) · [Before (L3899-L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3899-L3907)

```diff
-       instanceCount(XX, RX) {
-         switch (RX) {
-           case "thin":
-             return XX.forcedInstanceCount || XX.Z8;
-           case "instanced":
-             return this.prepareInstances(XX);
-           case "none":
-             return 1
-         }
+       play() {
+         this.paused = !1
```

#### 195. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3909-L3966` → after: `L6166-L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6166-L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6166-L6167) · [Before (L3909-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3909-L3966)

```diff
-       prepareInstances(XX) {
-         const RX = function(XX, RX) {
-           const CX = RX._userInstancedBuffersStorage,
-             fX = XX.batchUploads.get(RX);
-           if (fX) {
-             var aX;
-             if (fX.layout === (null !== (aX = null === CX || void 0 === CX ? void 0 : CX.interleavedKinds) && void 0 !== aX ? aX : null)) return fX;
-             fX.release()
-           }
-           return new PR(XX, RX, CX)
-         }(this.resources, XX);
-         return RX.frame !== this.frame && RX.pack(XX, this.modelMeshes.instanceBatch(XX), this.modelMeshes.worlds, this.frame), RX.count
-       }
-       programWithModel(XX, RX, CX) {
-         const fX = this.modelSlot(XX),
-           aX = Nn(fX, XX, CX),
- ... (42 more removed lines; see GitHub link above)
+       pause() {
+         this.paused = !0
```

#### 196. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3968-L3996` → after: `L6169-L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6169-L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6169-L6172) · [Before (L3968-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3968-L3996)

```diff
-       modelPackProgram(XX, RX, CX, fX, aX) {
-         const nX = this.programs.get(CX);
-         if (nX || this.unbuildable.has(CX)) return null !== nX && void 0 !== nX ? nX : null;
-         const AX = this.drawDefines.modelPackVariant;
-         let oX;
-         try {
-           const XX = function(XX) {
-               return (0, ER.d)(XX, "model")
-             }(AX),
-             CX = MA(XX, aX, fX.vertexCode, fX.fragmentCode);
-           oX = yA(Ua({
-             defines: cn(RX),
-             ...CX,
-             pluginUniforms: fX.pluginUniforms
-           }), XX, aX, !!this.sunShadow)
-         } catch (cX) {
- ... (13 more removed lines; see GitHub link above)
+     }
+     class KP extends PP {
+       constructor() {
+         super(...arguments), Ko(this, "tagName", "DIALOG"), Ko(this, "nodeName", "DIALOG")
```

#### 197. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L3998-L4063` → after: `L6174-L6175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6174-L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6174-L6175) · [Before (L3998-L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L3998-L4063)

```diff
-       lineProgramFor(XX, RX, CX) {
-         const fX = bX(XX, CX, RX, this.view);
-         let aX = this.linePrograms.get(fX);
-         var nX;
-         return aX || (aX = this.createProgram(`lines#${fX}`, (nX = function(XX) {
-           const RX = new Map;
-           for (let CX = 0; CX < LX.length; CX++) XX & 1 << CX && RX.set(LX[CX], !0);
-           return RX
-         }(fX), ka({
-           defines: nX,
-           vertex: xa,
-           fragment: ya,
-           members: [],
-           structName: "MaterialUniforms"
-         })), "color"), this.linePrograms.set(fX, aX)), aX
-       }
- ... (50 more removed lines; see GitHub link above)
+       get isModal() {
+         return "modal" === this.getAttribute("rr_open_mode")
```

#### 198. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4065-L4067` → after: `L6177-L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6177-L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6177-L6178) · [Before (L4065-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4065-L4067)

```diff
-       writeFrameUniforms() {
-         const XX = this.frameUniforms;
-         Sn(this.view, XX), this.device.queue.writeBuffer(this.frameBuffer, 0, XX)
+       get open() {
+         return null !== this.getAttribute("open")
```

#### 199. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4069-L4094` → after: `L6180-L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6180-L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6180-L6181) · [Before (L4069-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4069-L4094)

```diff
-       materialInstance(XX, RX) {
-         let CX = this.materials.get(XX);
-         if (!CX) {
-           const RX = new Map;
-           this.materials.set(XX, RX);
-           const {
-             resources: fX,
-             materials: aX
-           } = this;
-           XX.vx.addOnce((() => {
-             for (const XX of RX.values()) XX.released = !0, fX.destroyBuffer(XX.buffer);
-             aX.delete(XX)
-           })), CX = RX
-         }
-         let fX = CX.get(RX.key);
-         return fX || (fX = this.newMaterialInstance(XX, null, RX), CX.set(RX.key, fX)), fX
- ... (10 more removed lines; see GitHub link above)
+       close() {
+         this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
```

#### 200. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4096-L4119` → after: `L6183-L6184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6183-L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6183-L6184) · [Before (L4096-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4096-L4119)

```diff
-       newMaterialInstance(XX, RX, CX) {
-         const fX = CX.program.material.floats,
-           aX = new Float32Array(fX),
-           nX = new Map;
-         return {
-           owner: XX,
-           model: RX,
-           program: CX,
-           data: aX,
-           uploaded: new Float32Array(fX).fill(Number.NaN),
-           buffer: this.device.createBuffer({
-             label: `${XX.name}-uniforms`,
-             size: Math.max(16, 4 * fX),
-             usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-           }),
-           textures: nX,
- ... (8 more removed lines; see GitHub link above)
+       show() {
+         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
```

#### 201. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4121-L4146` → after: `L6186-L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6186-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6186-L6187) · [Before (L4121-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4121-L4146)

```diff
-       pushEarthSky(XX) {
-         var RX;
-         const CX = this.earthSkyProgram ??= this.createProgram("earthSky", {
-             vertex: la + Ya,
-             fragment: la + Da,
-             attributes: [],
-             material: qa,
-             textures: []
-           }, "earthSky"),
-           fX = this.earthSkyUniforms ??= this.newMaterialInstance(kA, null, CX);
-         this.earthSkyFrom !== XX && (this.earthSkyFrom = XX, fX.data.fill(0)), ta(fX.ubo, XX, this.view);
-         const aX = this.vertexInputs(CX, kA, "earthSky", CX, null);
-         if (CX.failed || !aX || !this.bindMaterial(fX, !1)) return;
-         const nX = null !== (RX = aX.state) && void 0 !== RX ? RX : this.renderStates.stateFor(0, !1, 0, "none", "cw", 0, 0, !0, "triangle-list"),
-           AX = this.makeDraw(CX, aX, nX, fX, 1);
-         AX.count = ma.length;
- ... (10 more removed lines; see GitHub link above)
+       showModal() {
+         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
```

#### 202. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4148-L4149` → after: `L6189-L6192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6189-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6189-L6192) · [Before (L4148-L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4148-L4149)

```diff
-       bindMaterial(XX, RX) {
-         return XX.frame !== this.frame && (XX.frame = this.frame, RX || this.uploadIfChanged(XX), XX.bindable = this.bindTextures(XX)), XX.bindable
+     }
+     class LP extends lP {
+       constructor(CC) {
+         super(), Ko(this, "nodeType", 3), Ko(this, "nodeName", "#text"), Ko(this, "RRNodeType", ga.Text), Ko(this, "data"), this.data = CC
```

#### 203. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4151-L4184` → after: `L6194-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6194-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6194-L6195) · [Before (L4151-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4151-L4184)

```diff
-       bindTextures(XX) {
-         const {
-           program: RX,
-           bound: CX
-         } = XX, fX = RX.program.textures;
-         let aX = !XX.bindGroup,
-           nX = !0;
-         for (let AX = 0; AX < fX.length; AX++) {
-           const RX = XX.textures.get(fX[AX].name),
-             oX = RX ? this.resources.boundTexture(RX) : null;
-           oX ? CX[2 * AX] === oX.view && CX[2 * AX + 1] === oX.sampler || (CX[2 * AX] = oX.view, CX[2 * AX + 1] = oX.sampler, aX = !0) : (RX || XX.ubo.expected.has(fX[AX].name) || this.warnOnce(`texture:${XX.owner.name}:${fX[AX].name}`, `${XX.owner.name} has no ${fX[AX].name}`),  … [truncated]
-         }
-         if (!nX) return aX && (XX.bindGroup = null), !1;
-         if (aX) {
-           const aX = [{
-             binding: 0,
- ... (18 more removed lines; see GitHub link above)
+       get textContent() {
+         return this.data
```

#### 204. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4186-L4188` → after: `L6197-L6198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6197-L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6197-L6198) · [Before (L4186-L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4186-L4188)

```diff
-       writeMeshSlot(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return this.meshSlots.ensure(this.slotCount + 1), this.meshSlots.write(this.slotCount, XX, RX, CX), this.slotCount++ * da
+       set textContent(CC) {
+         this.data = CC
```

#### 205. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4190-L4191` → after: `L6200-L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6200-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6200-L6201) · [Before (L4190-L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4190-L4191)

```diff
-       uploadMeshSlots() {
-         this.slotCount > 0 && this.meshSlots.upload(0, this.slotCount)
+       toString() {
+         return `RRText text=${JSON.stringify(this.data)}`
```

#### 206. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4193-L4200` → after: `L6203-L6206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6203-L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6203-L6206) · [Before (L4193-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4193-L4200)

```diff
-       vertexInputs(XX, RX, CX, fX, aX) {
-         let nX = this.inputs.get(XX);
-         if (!nX || nX.program !== fX || !Bn(RX, nX, this.resources, aX)) {
-           var AX;
-           if (nX = null !== (AX = this.vertexLayouts.resolveInputs(RX, CX, fX, aX)) && void 0 !== AX ? AX : void 0, !nX) return null;
-           this.inputs.set(XX, nX)
-         }
-         return this.withGpuBuffers(nX)
+     }
+     class vP extends lP {
+       constructor(CC) {
+         super(), Ko(this, "nodeType", 8), Ko(this, "nodeName", "#comment"), Ko(this, "RRNodeType", ga.Comment), Ko(this, "data"), this.data = CC
```

#### 207. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4202-L4208` → after: `L6208-L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6208-L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6208-L6209) · [Before (L4202-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4202-L4208)

```diff
-       meshInputs(XX, RX, CX) {
-         const fX = this.inputs.get(XX);
-         if (fX && this.inputsStamped(fX, XX, CX, RX)) return this.withGpuBuffers(fX);
-         const aX = XX.owner,
-           nX = hn(XX),
-           AX = this.vertexInputs(XX, aX, aX.name, RX, nX);
-         return AX && (AX.geometry = Pn(XX), AX.instanceLayout = this.drawDefines.instanceLayout(aX, CX)), AX
+       get textContent() {
+         return this.data
```

#### 208. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4210-L4213` → after: `L6211-L6212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6211-L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6211-L6212) · [Before (L4210-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4210-L4213)

```diff
-       inputsStamped(XX, RX, CX, fX) {
-         return function(XX, RX, CX, fX) {
-           return XX.program === CX && XX.geometry === Pn(RX) && XX.instanceLayout === fX
-         }(XX, RX, fX, this.drawDefines.instanceLayout(RX.owner, CX))
+       set textContent(CC) {
+         this.data = CC
```

#### 209. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4215-L4216` → after: `L6214-L6215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6214-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6214-L6215) · [Before (L4215-L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4215-L4216)

```diff
-       withGpuBuffers(XX) {
-         return XA(XX, this.resources, this.zeroBuffer) ? XX : null
+       toString() {
+         return `RRComment text=${JSON.stringify(this.data)}`
```

#### 210. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4218-L4224` → after: `L6217-L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6217-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6217-L6220) · [Before (L4218-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4218-L4224)

```diff
-       instanceBuffersFit(XX, RX, CX) {
-         const fX = CA(RX, CX, this.resources, this.zeroBuffer);
-         if (fX) {
-           const aX = RX.ends[fX.index] - RX.offsets[fX.index] + RX.E_[fX.index];
-           return this.warnOnce(`overrun:${XX}`, `${XX} draws ${CX} instances from a ${aX}-byte buffer (${fX.needed} needed)`), !1
-         }
-         return !0
+     }
+     class bP extends lP {
+       constructor(CC) {
+         super(), Ko(this, "nodeName", "#cdata-section"), Ko(this, "nodeType", 4), Ko(this, "RRNodeType", ga.CDATA), Ko(this, "data"), this.data = CC
```

#### 211. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4226-L4244` → after: `L6222-L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6222-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6222-L6223) · [Before (L4226-L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4226-L4244)

```diff
-       createBinding(XX, RX, CX, fX) {
-         const aX = `${RX._colorFormat}|${RX._depthStencilFormat}|${RX._depthCompare}|${RX._sampleCount}`,
-           nX = BR(this.device, RX);
-         if (XX === this.skyLastRenderable) {
-           let CX = null;
-           return {
-             renderable: XX,
-             pipeline: nX,
-             draw: XX => CX ? this.drawSky(XX, RX, aX, CX) : 0,
-             update: XX => {
-               CX = XX
-             }
-           }
-         }
-         return {
-           renderable: XX,
- ... (3 more removed lines; see GitHub link above)
+       get textContent() {
+         return this.data
```

#### 212. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4246-L4255` → after: `L6225-L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6225-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6225-L6226) · [Before (L4246-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4246-L4255)

```diff
-       drawSky(XX, RX, CX, fX) {
-         const aX = this.lists.skyDraws,
-           nX = aX.length > 0;
-         if (nX) {
-           var AX;
-           const CX = (null !== (AX = RX._depthCompare) && void 0 !== AX ? AX : WR).startsWith("greater") ? 0 : 1;
-           XX.setViewport(0, 0, fX.targetWidth, fX.targetHeight, CX, CX)
-         }
-         const oX = this.drawList(XX, RX, CX, aX);
-         return nX && XX.setViewport(0, 0, fX.targetWidth, fX.targetHeight, 0, 1), oX
+       set textContent(CC) {
+         this.data = CC
```

#### 213. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4257-L4263` → after: `L6228-L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6228-L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6228-L6247) · [Before (L4257-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4257-L4263)

```diff
-       drawList(XX, RX, CX, fX) {
-         let aX = 0;
-         const nX = this.binder;
-         nX.reset();
-         for (const AX of fX) {
-           const fX = this.pipelineFor(AX, RX, CX);
-           fX && (nX.bind(XX, AX, fX, this.meshSlots.bindGroup, AX.slotOffset), AX.indexBuffer ? XX.drawIndexed(AX.count, AX.instances, AX.first, 0, 0) : XX.draw(AX.count, AX.instances, AX.first, 0), aX++)
+       toString() {
+         return `RRCDATASection data=${JSON.stringify(this.data)}`
+       }
+     }
+     class cP {
+       constructor(CC, DC) {
+         var lC = this;
+         if (Ko(this, "onChange"), Ko(this, "classes", []), Ko(this, "add", (function() {
+             for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
+             for (const aC of DC) {
+               const CC = String(aC);
+               lC.classes.indexOf(CC) >= 0 || lC.classes.push(CC)
+             }
+             lC.onChange && lC.onChange(lC.classes.join(" "))
+           })), Ko(this, "remove", (function() {
+             for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
+ ... (4 more added lines; see GitHub link above)
```

#### 214. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4265` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6249) · [Before (L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4265)

```diff
-         return aX
+         this.onChange = DC
```

#### 215. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4267-L4305` → after: `L6251-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6251-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6251-L6322) · [Before (L4267-L4305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4267-L4305)

```diff
-       pipelineFor(XX, RX, CX) {
-         var fX, aX;
-         if (XX.program.failed) return null;
-         const nX = XX.inputs;
-         if (nX.pipeline && nX.pipelineTarget === CX) return nX.pipeline;
-         const AX = `${XX.pipelineKey}|${CX}`,
-           oX = this.pipelines.get(AX);
-         if (void 0 !== oX) return oX && (nX.pipeline = oX, nX.pipelineTarget = CX), oX || null;
-         this.pipelines.set(AX, null);
-         const {
-           program: iX,
-           layout: LX,
-           state: cX
-         } = XX, dX = {
-           label: `standard-${iX.id}`,
-           layout: iX.pipelineLayout,
- ... (23 more removed lines; see GitHub link above)
+     }
+ 
+     function hP(CC, DC) {
+       return DC.parentNode && DC.parentNode.removeChild(DC), CC.lastChild ? (CC.lastChild.nextSibling = DC, DC.previousSibling = CC.lastChild) : (CC.firstChild = DC, DC.previousSibling = null), CC.lastChild = DC, DC.nextSibling = null, DC.parentNode = CC, DC.parentElement = CC, D … [truncated]
+     }
+ 
+     function kP(CC, DC, lC) {
+       if (!lC) return hP(CC, DC);
+       if (lC.parentNode !== CC) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
+       return DC === lC || (DC.parentNode && DC.parentNode.removeChild(DC), DC.previousSibling = lC.previousSibling, lC.previousSibling = DC, DC.nextSibling = lC, DC.previousSibling ? DC.previousSibling.nextSibling = DC : CC.firstChild = DC, DC.parentElement = CC, DC.parentNode =  … [truncated]
+     }
+ 
+     function QP(CC, DC) {
+       if (DC.parentNode !== CC) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
+       return DC.previousSibling ? DC.previousSibling.nextSibling = DC.nextSibling : CC.firstChild = DC.nextSibling, DC.nextSibling ? DC.nextSibling.previousSibling = DC.previousSibling : CC.lastChild = DC.previousSibling, DC.previousSibling = null, DC.nextSibling = null, DC.paren … [truncated]
+     }
+ ... (56 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4307-L4328` → after: `L6324-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6324-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6324-L6328) · [Before (L4307-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4307-L4328)

```diff
-         };
-         return this.compiling++, this.device.createRenderPipelineAsync(dX).then((XX => {
-           this.compiling--, this.pipelines.set(AX, XX)
-         }), (XX => {
-           this.compiling--, this.reportFailure(iX, AX, XX)
-         })), null
-       }
-       forEachSunShadowCaster(XX) {
-         const RX = this.caster,
-           CX = (CX, fX, aX) => {
-             const nX = CX.unit && function(XX) {
-               const RX = XX.material.model;
-               return null !== RX && (RX.lifeform || RX.item) && RX.castsSunShadow && "triangle-list" === XX.state.topology
-             }(CX) ? hn(CX.unit) : null;
-             if (!nX) return;
-             const AX = CX.unit.owner;
- ... (6 more removed lines; see GitHub link above)
+           switch (DC.RRNodeType) {
+             case ga.Document:
+               if (!wP(CC, DC, lC.mirror, oC)) {
+                 const aC = oC.getMeta(DC);
+                 aC && (lC.mirror.removeNodeFromMap(CC), CC.close(), CC.open(), lC.mirror.add(CC, aC), null == XP || XP.add(CC))
```

#### 217. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4330-L4333` → after: `L6330-L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6330-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6330-L6340) · [Before (L4330-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4330-L4333)

```diff
-               case "instanced": {
-                 const XX = this.resources.batchUploads.get(AX);
-                 if (!XX || XX.frame !== this.frame || !this.writeBatchCasters(XX)) return;
-                 break
+               break;
+             case ga.Element: {
+               const aC = CC,
+                 PC = DC;
+               switch (PC.tagName) {
+                 case "IFRAME": {
+                   const aC = CC.contentDocument;
+                   if (!aC) break;
+                   RP(aC, DC.contentDocument, lC, oC);
+                   break
+                 }
```

#### 218. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4336-L4349` → after: `L6375-L6462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6375-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6375-L6462) · [Before (L4336-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4336-L4349)

```diff
-             XX(RX)
-           };
-         for (const fX of this.lists.opaqueDraws) CX(fX, this.meshSlots.data, fX.slotOffset / 4);
-         this.thinBundle.forEachDrawn(CX)
-       }
-       writeBatchCasters(XX) {
-         const {
-           caster: RX
-         } = this, CX = XX.packedMatrices, fX = XX.count;
-         RX.instances = CX, RX.instanceCount = fX;
-         let aX = -1;
-         for (let nX = 0; nX < fX; nX++) {
-           const RX = qA(XX.packedRowMesh(nX));
-           RX && aX < 0 ? (this.casterWorlds.length < 16 * fX && (this.casterWorlds = new Float32Array(CX.length)), this.casterWorlds.set(CX.subarray(0, 16 * nX)), aX = nX) : !RX && aX >= 0 && (this.casterWorlds.set(CX.subarray(16 * nX, 16 * nX + 16), 16 * aX), aX++)
+           }
+           return CC
+         }(CC, DC, lC, oC), EP(CC, DC, lC, oC),
+         function(CC, DC, lC) {
+           var oC;
+           switch (DC.RRNodeType) {
+             case ga.Document: {
+               const CC = DC.scrollData;
+               CC && lC.applyScroll(CC, !0);
+               break
+             }
+             case ga.Element: {
+               const oC = CC,
+                 PC = DC;
+               switch (PC.scrollData && lC.applyScroll(PC.scrollData, !0), PC.inputData && lC.applyInput(PC.inputData), PC.tagName) {
+                 case "AUDIO":
+ ... (72 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4351-L4361` → after: `L6464-L6469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6464-L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6464-L6469) · [Before (L4351-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4351-L4361)

```diff
-         return aX >= 0 && (RX.instances = this.casterWorlds, RX.instanceCount = aX), RX.instanceCount > 0
-       }
-       async reportFailure(XX, RX, CX) {
-         const fX = [];
-         let aX = !0;
-         for (const [nX, AX] of [
-             ["vertex", XX.vertex],
-             ["fragment", XX.fragment]
-           ]) {
-           const XX = await AX.getCompilationInfo();
-           for (const RX of XX.messages) aX &&= "error" !== RX.type, fX.push(`${nX}:${RX.lineNum}:${RX.linePos} ${RX.type}: ${RX.message}`)
+         hC = aC[++LC], rC = PC[--cC]
+       } else if (wP(kC, QC, lC.mirror, oC)) {
+         try {
+           CC.insertBefore(kC, hC)
+         } catch (XC) {
+           console.warn(XC)
```

#### 220. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4363-L4367` → after: `L6471-L6498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6471-L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6471-L6498) · [Before (L4363-L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4363-L4367)

```diff
-         if (aX && !XX.packGroup) return this.pipelines.set(RX, !1), console.error(`Lite: pipeline ${RX} failed`, CX), void cR(this.device, "mesh", XX.kind, CX);
-         XX.failed || (XX.failed = !0, console.error(`Lite: program ${XX.id} failed`, CX, fX.join("\n"), {
-           program: XX.program,
-           key: XX.key
-         }), cR(this.device, "mesh", XX.kind, CX, aX ? null : fX[0]))
+         kC = aC[--vC], QC = PC[++bC]
+       } else {
+         if (!AC) {
+           AC = {};
+           for (let CC = LC; CC <= vC; CC++) {
+             const DC = aC[CC];
+             DC && lC.mirror.hasNode(DC) && (AC[lC.mirror.getId(DC)] = CC)
+           }
+         }
+         KC = AC[oC.getId(QC)];
+         const DC = aC[KC];
+         if (void 0 !== KC && DC && wP(DC, QC, lC.mirror, oC)) {
+           try {
+             CC.insertBefore(DC, hC)
+           } catch (XC) {
+             console.warn(XC)
+ ... (12 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4371-L4418` → after: `L6525-L6549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6525-L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6525-L6549) · [Before (L4371-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4371-L4418)

```diff
-     function qA(XX) {
-       var RX, CX;
-       const fX = null === (RX = XX.zk) || void 0 === RX || null === (CX = RX.aShaderPackItem) || void 0 === CX ? void 0 : CX.x;
-       return void 0 !== fX && 0 !== (fX & MR.j)
-     }
-     var lA = CX(54072),
-       YA = CX(54078),
-       DA = CX(54085),
-       IA = CX(54036);
-     const wA = [0, 3, 1, 4, 2, 5];
- 
-     function HA(XX, RX, CX, fX, aX) {
-       const nX = CX[0].width;
-       try {
-         return aX ? function(XX, RX, CX) {
-           const fX = (0, IA.d)(XX, CX, CX, 6);
- ... (32 more removed lines; see GitHub link above)
+     function xP(CC, DC, lC) {
+       const oC = lC.getId(CC),
+         aC = lC.getMeta(CC);
+       let PC = null;
+       if (oC > -1 && (PC = DC.naC(oC)), null !== PC && nP(PC, CC)) return PC;
+       switch (CC.RRNodeType) {
+         case ga.Document:
+           PC = new Document;
+           break;
+         case ga.DocumentType:
+           PC = document.implementation.createDocumentType(CC.name, CC.publicId, CC.systemId);
+           break;
+         case ga.Element: {
+           let DC = CC.tagName.toLowerCase();
+           DC = iP[DC] || DC, PC = aC && "isSVG" in aC && (null == aC ? void 0 : aC.isSVG) ? document.createElementNS(yP.svg, DC) : document.createElement(CC.tagName);
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4422-L4423` → after: `L6560-L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6560-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6560-L6561) · [Before (L4422-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4422-L4423)

```diff
-     function sA(XX) {
-       for (const RX of null !== XX && void 0 !== XX ? XX : []) null === RX || void 0 === RX || RX.close()
+     function nP(CC, DC) {
+       return CC.nodeType === DC.nodeType && (CC.nodeType !== CC.ELEMENT_NODE || CC.tagName.toUpperCase() === DC.tagName)
```

#### 223. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4425-L4433` → after: `L6563-L6567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6563-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6563-L6567) · [Before (L4425-L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4425-L4433)

```diff
-     async function OA(XX) {
-       const RX = [],
-         CX = [];
-       if (await Promise.all(XX.map(((XX, fX) => (RX[fX] = null, XX.then((XX => {
-           RX[fX] = XX
-         }), (XX => {
-           CX.push(XX)
-         })))))), CX.length > 0) throw sA(RX), CX[0];
-       return RX
+ 
+     function wP(CC, DC, lC, oC) {
+       const aC = lC.getId(CC),
+         PC = oC.getId(DC);
+       return -1 !== aC && aC === PC && nP(CC, DC)
```

#### 224. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4435` → after: `L6569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6569) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4435)

```diff
-     class gA {
+     class uP extends oP {
```

#### 225. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4437-L4458` → after: `L6571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6571) · [Before (L4437-L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4437-L4458)

```diff
-         this.dh = XX, this.starts = [], this.lengths = [], this.used = 0, XX > 0 && (this.starts.push(0), this.lengths.push(XX))
-       }
-       allocate(XX) {
-         const {
-           starts: RX,
-           lengths: CX
-         } = this;
-         for (let fX = 0; fX < RX.length; fX++) {
-           if (CX[fX] < XX) continue;
-           const aX = RX[fX];
-           return CX[fX] === XX ? (RX.splice(fX, 1), CX.splice(fX, 1)) : (RX[fX] += XX, CX[fX] -= XX), this.used += XX, aX
-         }
-         return -1
-       }
-       free(XX, RX) {
-         this.used -= RX;
- ... (6 more removed lines; see GitHub link above)
+         super(), Ko(this, "UNSERIALIZED_STARTING_ID", -2), Ko(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Ko(this, "mirror", new tP), Ko(this, "scrollData", null), CC && (this.mirror = CC)
```

#### 226. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4460-L4466` → after: `L6573-L6574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6573-L6574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6573-L6574) · [Before (L4460-L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4460-L4466)

```diff
-       truncate(XX) {
-         const {
-           starts: RX,
-           lengths: CX
-         } = this;
-         for (let fX = RX.length - 1; fX >= 0 && RX[fX] + CX[fX] > XX; fX--) RX[fX] >= XX ? (RX.splice(fX, 1), CX.splice(fX, 1)) : CX[fX] = XX - RX[fX];
-         this.dh = XX
+       get unserializedId() {
+         return this._unserializedId--
```

#### 227. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4468-L4482` → after: `L6576-L6577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6576-L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6576-L6577) · [Before (L4468-L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4468-L4482)

```diff
-       release(XX, RX) {
-         const {
-           starts: CX,
-           lengths: fX
-         } = this;
-         let aX = 0,
-           nX = CX.length;
-         for (; aX < nX;) {
-           const RX = aX + nX >> 1;
-           CX[RX] < XX ? aX = RX + 1 : nX = RX
-         }
-         const AX = aX,
-           oX = AX > 0 && CX[AX - 1] + fX[AX - 1] === XX,
-           iX = AX < CX.length && XX + RX === CX[AX];
-         oX && iX ? (fX[AX - 1] += RX + fX[AX], CX.splice(AX, 1), fX.splice(AX, 1)) : oX ? fX[AX - 1] += RX : iX ? (CX[AX] = XX, fX[AX] += RX) : (CX.splice(AX, 0, XX), fX.splice(AX, 0, RX))
+       createDocument(CC, DC, lC) {
+         return new uP
```

#### 228. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4484-L4526` → after: `L6579-L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6579-L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6579-L6581) · [Before (L4484-L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4484-L4526)

```diff
-     }
-     const EA = 256;
-     class tA {
-       constructor(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16384,
-           fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1048576;
-         this.device = XX, this.onReplaced = RX, this.mergeGap = CX, this.gpu = null, this.bytes = void 0, this.words = void 0, this.sourceWords = new WeakMap, this.Je = void 0, this.dirtyStarts = [], this.dirtyEnds = [], this.order = [], this.replaced = [], this.retired = [], thi … [truncated]
-         const aX = Math.max(EA, Math.ceil(fX / EA) * EA);
-         this.bytes = new Uint8Array(aX), this.words = new Uint32Array(this.bytes.buffer), this.Je = new gA(aX / EA)
-       }
-       get buffer() {
-         return this.gpu ??= this.createGpu(this.bytes.byteLength)
-       }
-       static slotBytes(XX) {
-         return Math.max(1, Math.ceil(XX / EA)) * EA
-       }
- ... (27 more removed lines; see GitHub link above)
+       createDocumentType(CC, DC, lC) {
+         const oC = new jP(CC, DC, lC);
+         return oC.ownerDocument = this, oC
```

#### 229. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4528-L4532` → after: `L6583-L6610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6583-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6583-L6610) · [Before (L4528-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4528-L4532)

```diff
-       copyWords(XX, RX, CX, fX) {
-         let aX = this.sourceWords.get(RX);
-         aX || (aX = new Uint32Array(RX, 0, RX.byteLength >> 2), this.sourceWords.set(RX, aX));
-         const nX = this.words;
-         for (let AX = 0; AX < fX; AX++) nX[XX + AX] = aX[CX + AX]
+       createElement(CC) {
+         const DC = CC.toUpperCase();
+         let lC;
+         switch (DC) {
+           case "AUDIO":
+           case "VIDEO":
+             lC = new BP(DC);
+             break;
+           case "IFRAME":
+             lC = new TP(DC, this.mirror);
+             break;
+           case "CANVAS":
+             lC = new ZP(DC);
+             break;
+           case "STYLE":
+             lC = new UP(DC);
+ ... (12 more added lines; see GitHub link above)
```

#### 230. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4534-L4535` → after: `L6612-L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6612-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6612-L6614) · [Before (L4534-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4534-L4535)

```diff
-       move(XX, RX, CX) {
-         this.bytes.copyWithin(RX, XX, XX + CX), this.markDirty(RX, RX + CX)
+       createCDATASection(CC) {
+         const DC = new IP(CC);
+         return DC.ownerDocument = this, DC
```

#### 231. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4537-L4559` → after: `L6616-L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6616-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6616-L6618) · [Before (L4537-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4537-L4559)

```diff
-       flush() {
-         for (const RX of this.retired) this.onReplaced(RX), RX.destroy();
-         this.retired.length = 0;
-         const XX = this.dirtyStarts.length;
-         if (XX > 0) {
-           const {
-             dirtyStarts: RX,
-             dirtyEnds: CX,
-             order: fX
-           } = this;
-           fX.length = XX;
-           for (let oX = 0; oX < XX; oX++) fX[oX] = oX;
-           XX > 1 && fX.sort(((XX, CX) => RX[XX] - RX[CX]));
-           const aX = this.mergeGap;
-           let nX = RX[fX[0]],
-             AX = CX[fX[0]];
- ... (7 more removed lines; see GitHub link above)
+       createTextNode(CC) {
+         const DC = new dP(CC);
+         return DC.ownerDocument = this, DC
```

#### 232. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4561-L4565` → after: `L6620-L6621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6620-L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6620-L6621) · [Before (L4561-L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4561-L4565)

```diff
-       Kd() {
-         this.holding = !0, this.retired.push(...this.replaced), this.replaced.length = 0;
-         const XX = this.freed;
-         for (let RX = 0; RX < XX.length; RX += 2) this.Je.free(XX[RX] / EA, XX[RX + 1] / EA);
-         XX.length = 0
+       destroyTree() {
+         this.firstChild = null, this.lastChild = null, this.mirror.reset()
```

#### 233. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4567-L4572` → after: `L6623-L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6623-L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6623-L6624) · [Before (L4567-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4567-L4572)

```diff
-       send(XX, RX) {
-         this.device.queue.writeBuffer(this.gpu, XX, this.bytes.buffer, XX, RX - XX);
-         for (const CX of this.replaced) {
-           const fX = Math.min(RX, CX.size);
-           fX > XX && this.device.queue.writeBuffer(CX, XX, this.bytes.buffer, XX, fX - XX)
-         }
+       open() {
+         super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
```

#### 234. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4574-L4575` → after: `L6626-L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6626-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6626-L6630) · [Before (L4574-L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4574-L4575)

```diff
-       markDirty(XX, RX) {
-         XX &= -4, RX = RX + 3 & -4, this.holding ? (this.dirtyStarts.push(XX), this.dirtyEnds.push(RX)) : this.send(XX, RX)
+     }
+     const jP = aP;
+     class SP extends PP {
+       constructor() {
+         super(...arguments), Ko(this, "inputData", null), Ko(this, "scrollData", null)
```

#### 235. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4577-L4583` → after: `L6632-L6637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6632-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6632-L6637) · [Before (L4577-L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4577-L4583)

```diff
-       grow(XX) {
-         const RX = this.Je.dh,
-           CX = Math.max(2 * RX, XX),
-           fX = new Uint8Array(CX * EA);
-         fX.set(this.bytes);
-         const aX = this.gpu;
-         this.gpu = this.createGpu(fX.byteLength), this.bytes = fX, this.words = new Uint32Array(fX.buffer), this.Je.grow(CX), aX && (this.replaced.push(aX), this.onReplaced(aX)), this.dirtyStarts.length = 0, this.dirtyEnds.length = 0, this.markDirty(0, RX * EA)
+     }
+     class BP extends AP {}
+     class sP extends KP {}
+     class ZP extends SP {
+       constructor() {
+         super(...arguments), Ko(this, "rr_dataURL", null), Ko(this, "canvasMutations", [])
```

#### 236. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4585-L4590` → after: `L6639-L6640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6639-L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6639-L6640) · [Before (L4585-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4585-L4590)

```diff
-       createGpu(XX) {
-         return this.device.createBuffer({
-           label: "sink-dynamic-arena",
-           size: XX,
-           usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
-         })
+       getContext() {
+         return null
```

#### 237. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4593-L4603` → after: `L6643-L6646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6643-L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6643-L6646) · [Before (L4593-L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4593-L4603)

```diff
- 
-     function rA(XX) {
-       return Array.isArray(XX) ? new Float32Array(XX) : XX
-     }
- 
-     function Xo(XX, RX, CX, fX, aX) {
-       const nX = HX(aX),
-         AX = Math.min(aX, fX.byteLength);
-       if (nX === AX && fX.byteOffset % 4 === 0) return void XX.queue.writeBuffer(RX, CX, fX.buffer, fX.byteOffset, nX);
-       const oX = new Uint8Array(nX);
-       oX.set(new Uint8Array(fX.buffer, fX.byteOffset, AX)), XX.queue.writeBuffer(RX, CX, oX)
+     class UP extends SP {
+       constructor() {
+         super(...arguments), Ko(this, "rules", [])
+       }
```

#### 238. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4605-L4632` → after: `L6648-L6661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6648-L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6648-L6661) · [Before (L4605-L4632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4605-L4632)

```diff
- 
-     function Ro(XX, RX, CX) {
-       const fX = "linear",
-         aX = "nearest";
-       let nX = aX,
-         AX = aX,
-         oX = "nearest",
-         iX = !RX;
-       switch (XX) {
-         case 11:
-           nX = fX, AX = fX;
-           break;
-         case 3:
-           nX = fX, AX = fX, oX = RX ? "linear" : "nearest";
-           break;
-         case 8:
- ... (12 more removed lines; see GitHub link above)
+     class TP extends SP {
+       constructor(CC, DC) {
+         super(CC), Ko(this, "contentDocument", new uP), this.contentDocument.mirror = DC
+       }
+     }
+     const dP = LP,
+       MP = vP,
+       IP = bP;
+ 
+     function eP(CC, DC, lC, oC) {
+       let aC;
+       switch (CC.nodeType) {
+         case rP.DOCUMENT_NODE:
+           oC && "IFRAME" === oC.nodeName ? aC = oC.contentDocument : (aC = DC, aC.compatMode = CC.compatMode);
```

#### 239. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4634-L4635` → after: `L6663-L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6663-L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6663-L6682) · [Before (L4634-L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4634-L4635)

```diff
-         case 9:
-           nX = fX;
+         case rP.DOCUMENT_TYPE_NODE: {
+           const lC = CC;
+           aC = DC.createDocumentType(lC.name, lC.publicId, lC.systemId);
+           break
+         }
+         case rP.ELEMENT_NODE: {
+           const lC = CC,
+             oC = (PC = lC) instanceof HTMLFormElement ? "FORM" : PC.tagName.toUpperCase();
+           aC = DC.createElement(oC);
+           const AC = aC;
+           for (const {
+               name: CC,
+               value: DC
+             }
+             of Array.from(lC.attributes)) AC.attributes[CC] = DC;
+           lC.scrollLeft && (AC.scrollLeft = lC.scrollLeft), lC.scrollTop && (AC.scrollTop = lC.scrollTop);
+ ... (4 more added lines; see GitHub link above)
```

#### 240. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4637-L4638` → after: `L6684-L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6684-L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6684-L6685) · [Before (L4637-L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4637-L4638)

```diff
-         case 10:
-           nX = fX, oX = RX ? "linear" : "nearest";
+         case rP.CDATA_SECTION_NODE:
+           aC = DC.createCDATASection(CC.data);
```

#### 241. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4640-L4641` → after: `L6687-L6688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6687-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6687-L6688) · [Before (L4640-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4640-L4641)

```diff
-         case 2:
-           nX = fX, AX = fX, CX > 1 ? (oX = "linear", iX = !1) : iX = !0;
+         case rP.COMMENT_NODE:
+           aC = DC.createComment(CC.textContent || "");
```

#### 242. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4643-L4644` → after: `L6690-L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6690-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6690-L6693) · [Before (L4643-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4643-L4644)

```diff
-         case 12:
-           nX = fX, iX = !0;
+         case rP.DOCUMENT_FRAGMENT_NODE:
+           aC = oC.attachShadow({
+             mode: "open"
+           });
```

#### 243. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4647-L4661` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6696) · [Before (L4647-L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4647-L4661)

```diff
-           iX = !0
-       }
-       return CX > 1 && !iX ? {
-         magFilter: fX,
-         minFilter: fX,
-         mipmapFilter: "linear",
-         maxAnisotropy: CX
-       } : {
-         magFilter: nX,
-         minFilter: AX,
-         mipmapFilter: oX,
-         ...iX ? {
-           lodMinClamp: 0,
-           lodMaxClamp: 0
-         } : {}
+           return null
```

#### 244. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4666` → after: `L6706-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6706-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6706-L6715) · [Before (L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4666)

```diff
-       return 0 === XX ? "clamp-to-edge" : 2 === XX ? "mirror-repeat" : "repeat"
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new bo,
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uP;
+       return function CC(oC, aC) {
+         const PC = eP(oC, lC, DC, aC);
+         if (null !== PC)
+           if ("IFRAME" !== (null == aC ? void 0 : aC.nodeName) && oC.nodeType !== rP.DOCUMENT_FRAGMENT_NODE && (null == aC || aC.appendChild(PC), PC.parentNode = aC, PC.parentElement = aC), "IFRAME" === oC.nodeName) {
+             const DC = oC.contentDocument;
+             DC && CC(DC, PC)
+           } else oC.nodeType !== rP.DOCUMENT_NODE && oC.nodeType !== rP.ELEMENT_NODE && oC.nodeType !== rP.DOCUMENT_FRAGMENT_NODE || (oC.nodeType === rP.ELEMENT_NODE && oC.shadowRoot && CC(oC.shadowRoot, PC), oC.childNodes.forEach((DC => CC(DC, PC))))
+       }(CC, null), lC
```

#### 245. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4669-L4688` → after: `L6718-L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6718-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6718-L6719) · [Before (L4669-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4669-L4688)

```diff
-       constructor(XX, RX) {
-         let {
-           vertexArena: CX = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.engine = XX, this.device = RX, this.buffers = new WeakMap, this.e_ = new WeakMap, this.batchUploads = new WeakMap, this.textures = new Map, this.samplers = new Map, this.atlasBindings = new WeakMap, this.atlasSources = new WeakMap, this.atlasRebuilds = new WeakSet, t … [truncated]
-       }
-       createArena() {
-         return new tA(this.device, (XX => {
-           var RX;
-           null === (RX = this.onDestroy) || void 0 === RX || RX.call(this, XX), this.gpuBuffersVersion++
-         }))
-       }
-       rebind(XX, RX) {
-         this.engine = XX, this.device = RX, this.epoch++, this.buffers = new WeakMap, this.textures.clear(), this.samplers.clear(), this.atlasBindings = new WeakMap, this.atlasRebuilds = new WeakSet, this.arena &&= this.createArena(), this.pending = 0, this.gpuBuffersVersion++;
-         for (const CX of this.liveUploads) CX.rebind();
-         for (const CX of this.rebindWaiters.splice(0)) CX()
- ... (4 more removed lines; see GitHub link above)
+       constructor() {
+         Ko(this, "idNodeMap", new Map), Ko(this, "nodeMetaMap", new WeakMap)
```

#### 246. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4690` → after: `L6721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6721) · [Before (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4690)

```diff
-       endUploadFrame() {
+       getId(CC) {
```

#### 247. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4692-L4724` → after: `L6723-L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6723-L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6723-L6724) · [Before (L4692-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4692-L4724)

```diff
-         null === (XX = this.arena) || void 0 === XX || XX.Kd()
-       }
-       vertexBufferCreated(XX, RX, CX) {
-         let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CX ? "sink-dynamic-vertices" : "sink-vertices";
-         this.bufferDeleted(XX);
-         const aX = rA(RX);
-         XX.dh = aX.byteLength, this.buffers.set(XX, {
-           gpu: null,
-           slot: -1,
-           slotBytes: 0,
-           size: 0,
-           arena: CX && null !== this.arena,
-           pending: aX,
-           ownsPending: !1,
-           usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
-           label: fX
- ... (17 more removed lines; see GitHub link above)
+         if (!CC) return -1;
+         return (null == (DC = this.getMeta(CC)) ? void 0 : DC.id) ?? -1
```

#### 248. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4726-L4745` → after: `L6726-L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6726-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6726-L6727) · [Before (L4726-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4726-L4745)

```diff
-       indexBufferCreated(XX, RX) {
-         let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "sink-indices";
-         this.bufferDeleted(XX);
-         const fX = function(XX) {
-           if (XX instanceof Uint16Array || XX instanceof Uint32Array) return XX;
-           for (let RX = 0; RX < XX.length; RX++)
-             if (XX[RX] >= 65535) return new Uint32Array(XX);
-           return new Uint16Array(XX)
-         }(RX);
-         XX.is32Bits = 4 === fX.BYTES_PER_ELEMENT, XX.dh = fX.byteLength, this.buffers.set(XX, {
-           gpu: null,
-           slot: -1,
-           slotBytes: 0,
-           size: 0,
-           arena: !1,
-           pending: fX,
- ... (4 more removed lines; see GitHub link above)
+       naC(CC) {
+         return this.idNodeMap.get(CC) || null
```

#### 249. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4747-L4774` → after: `L6729-L6730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6729-L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6729-L6730) · [Before (L4747-L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4747-L4774)

```diff
-       bufferDeleted(XX) {
-         const RX = this.buffers.get(XX);
-         null !== RX && void 0 !== RX && RX.gpu ? (this.destroyBuffer(RX.gpu), this.gpuBuffersVersion++) : RX && RX.slot >= 0 && (this.arena.free(RX.slot, RX.slotBytes), this.gpuBuffersVersion++), this.buffers.delete(XX)
-       }
-       update(XX, RX, CX, fX) {
-         if (XX.slot >= 0) this.updateSlot(XX, RX, CX, fX);
-         else if (XX.gpu) {
-           if (CX + HX(fX) > XX.gpu.size) {
-             const RX = this.device.createBuffer({
-                 label: XX.label,
-                 size: HX(Math.max(2 * XX.gpu.size, CX + fX)),
-                 usage: XX.usage | GPUBufferUsage.COPY_SRC
-               }),
-               aX = this.device.createCommandEncoder();
-             aX.copyBufferToBuffer(XX.gpu, 0, RX, 0, XX.gpu.size), this.device.queue.submit([aX.finish()]), this.destroyBuffer(XX.gpu), this.gpuBuffersVersion++, XX.gpu = RX
-           }
- ... (12 more removed lines; see GitHub link above)
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 250. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4776-L4778` → after: `L6732-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6732-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6732-L6733) · [Before (L4776-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4776-L4778)

```diff
-       updateSlot(XX, RX, CX, fX) {
-         const aX = this.arena;
-         CX + HX(fX) > XX.size && (XX.size = HX(Math.max(2 * XX.size, CX + fX)), aX.growTo(XX.slot + XX.size), this.gpuBuffersVersion++), 0 === fX ? this.writeSlot(XX, CX, no, 0, 4, !1) : this.writeSlot(XX, CX, RX, RX.byteOffset, fX, !0)
+       getMeta(CC) {
+         return this.nodeMetaMap.get(CC) || null
```

#### 251. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4780-L4782` → after: `L6735-L6737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6735-L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6735-L6737) · [Before (L4780-L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4780-L4782)

```diff
-       writeSlot(XX, RX, CX, fX, aX, nX) {
-         const AX = RX + (nX ? HX(aX) : aX);
-         AX > XX.slotBytes && this.moveSlot(XX, AX), this.arena.write(XX.slot + RX, CX, fX, aX, nX)
+       removeNodeFromMap(CC) {
+         const DC = this.getId(CC);
+         this.idNodeMap.delete(DC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC)))
```

#### 252. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4784-L4788` → after: `L6739-L6740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6739-L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6739-L6740) · [Before (L4784-L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4784-L4788)

```diff
-       moveSlot(XX, RX) {
-         const CX = this.arena,
-           fX = tA.slotBytes(Math.max(RX, Math.min(2 * XX.slotBytes, XX.size))),
-           aX = CX.allocate(fX, null, XX.size);
-         CX.move(XX.slot, aX, XX.slotBytes), CX.free(XX.slot, XX.slotBytes), XX.slot = aX, XX.slotBytes = fX, this.gpuBuffersVersion++
+       has(CC) {
+         return this.idNodeMap.has(CC)
```

#### 253. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4790-L4794` → after: `L6742-L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6742-L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6742-L6743) · [Before (L4790-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4790-L4794)

```diff
-       cover(XX, RX) {
-         const CX = this.buffers.get(XX);
-         if (!CX || CX.slot < 0) return !1;
-         const fX = Math.min(RX, CX.size);
-         return !(fX <= CX.slotBytes) && (this.moveSlot(CX, fX), !0)
+       hasNode(CC) {
+         return this.nodeMetaMap.has(CC)
```

#### 254. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4796-L4798` → after: `L6745-L6747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6745-L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6745-L6747) · [Before (L4796-L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4796-L4798)

```diff
-       destroyBuffer(XX) {
-         var RX;
-         null === (RX = this.onDestroy) || void 0 === RX || RX.call(this, XX), XX.destroy()
+       add(CC, DC) {
+         const lC = DC.id;
+         this.idNodeMap.set(lC, CC), this.nodeMetaMap.set(CC, DC)
```

#### 255. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4800-L4829` → after: `L6749-L6753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6749-L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6749-L6753) · [Before (L4800-L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4800-L4829)

```diff
-       gpuBuffer(XX) {
-         const RX = this.buffers.get(XX);
-         if (!RX) return null;
-         if (RX.slot >= 0) return this.arena.buffer;
-         if (RX.arena && RX.pending) {
-           const XX = RX.pending,
-             CX = this.arena;
-           return RX.size = HX(XX.byteLength), RX.slotBytes = tA.slotBytes(function(XX) {
-             const RX = new Uint8Array(XX.buffer, XX.byteOffset, XX.byteLength);
-             let CX = RX.length;
-             if (XX.byteOffset % 4 === 0) {
-               for (; CX % 4 !== 0 && 0 === RX[CX - 1];) CX--;
-               if (CX % 4 === 0) {
-                 const RX = new Uint32Array(XX.buffer, XX.byteOffset, CX / 4);
-                 let fX = RX.length;
-                 for (; fX > 0 && 0 === RX[fX - 1];) fX--;
- ... (14 more removed lines; see GitHub link above)
+       replace(CC, DC) {
+         const lC = this.naC(CC);
+         if (lC) {
+           const CC = this.nodeMetaMap.get(lC);
+           CC && this.nodeMetaMap.set(DC, CC)
```

#### 256. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4831-L4841` → after: `L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6755) · [Before (L4831-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4831-L4841)

```diff
-         return RX.gpu
-       }
-       gpuOffset(XX) {
-         var RX, CX;
-         const fX = null !== (RX = null === (CX = this.buffers.get(XX)) || void 0 === CX ? void 0 : CX.slot) && void 0 !== RX ? RX : -1;
-         return fX < 0 ? 0 : fX
-       }
-       gpuEnd(XX) {
-         var RX, CX;
-         const fX = this.buffers.get(XX);
-         return fX ? fX.slot >= 0 ? fX.slot + fX.size : null !== (RX = null === (CX = fX.gpu) || void 0 === CX ? void 0 : CX.size) && void 0 !== RX ? RX : 0 : 0
+         this.idNodeMap.set(CC, DC)
```

#### 257. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4843-L4845` → after: `L6757-L6758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6757-L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6757-L6758) · [Before (L4843-L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4843-L4845)

```diff
-       vertexInput(XX, RX, CX) {
-         var fX, aX, nX, AX;
-         return null !== (fX = null !== (aX = CX && this.modelInput(CX, RX)) && void 0 !== aX ? aX : null === (nX = null !== (AX = this.e_.get(XX)) && void 0 !== AX ? AX : this.batchUploads.get(XX)) || void 0 === nX ? void 0 : nX.inputs[RX]) && void 0 !== fX ? fX : null
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 258. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4847-L4852` → after: `L6760-L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6760-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6760-L6776) · [Before (L4847-L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4847-L4852)

```diff
-       modelInput(XX, RX) {
-         const CX = this.geometrySlot(XX);
-         let fX = CX.inputs.get(RX);
-         if (void 0 === fX) {
-           const aX = XX.vertexAttributes.find((XX => XX.kind === RX));
-           fX = aX ? new GR(this.modelKey(CX, aX.data, !1), aX.offset, aX.stride, aX.components, !1, aX.glType, aX.isNormalized) : null, CX.inputs.set(RX, fX)
+     }
+ 
+     function FP(CC, DC) {
+       switch (CC.RRNodeType) {
+         case ga.Document:
+           return {
+             id: DC, type: CC.RRNodeType, childNodes: []
+           };
+         case ga.DocumentType: {
+           const lC = CC;
+           return {
+             id: DC,
+             type: CC.RRNodeType,
+             name: lC.name,
+             publicId: lC.publicId,
+             systemId: lC.systemId
+ ... (1 more added lines; see GitHub link above)
```

#### 259. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4854-L4857` → after: `L6778-L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6778-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6778-L6790) · [Before (L4854-L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4854-L4857)

```diff
-         return fX
-       }
-       modelIndex(XX) {
-         return XX.indexData && this.modelKey(this.geometrySlot(XX), XX.indexData, !0)
+         case ga.Element:
+           return {
+             id: DC, type: CC.RRNodeType, tagName: CC.tagName.toLowerCase(), attributes: {}, childNodes: []
+           };
+         case ga.Text:
+         case ga.Comment:
+           return {
+             id: DC, type: CC.RRNodeType, textContent: CC.textContent || ""
+           };
+         case ga.CDATA:
+           return {
+             id: DC, type: CC.RRNodeType, textContent: ""
+           }
```

#### 260. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4859-L4878` → after: `L6792-L6832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6792-L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6792-L6832) · [Before (L4859-L4878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4859-L4878)

```diff
-       geometrySlot(XX) {
-         var RX;
-         let CX = XX.gpu[pX.d.lite];
-         if ((null === (RX = CX) || void 0 === RX ? void 0 : RX.epoch) !== this.epoch) {
-           const RX = new Map,
-             fX = () => {
-               for (const XX of RX.values()) this.bufferDeleted(XX)
-             },
-             aX = XX => {
-               const CX = RX.get(XX);
-               CX && this.vertexBufferUpdated(CX, XX)
-             };
-           CX = {
-             keys: RX,
-             inputs: new Map,
-             release: fX,
- ... (4 more removed lines; see GitHub link above)
+     }
+     const JP = {
+         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
+         ShadowRoot: ["host", "styleSheets"],
+         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
+         MutationObserver: []
+       },
+       OP = {
+         Node: ["contains", "getRootNode"],
+         ShadowRoot: ["getSelection"],
+         Element: [],
+         MutationObserver: ["constructor"]
+       },
+       VP = {},
+       HP = {};
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 261. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4881-L4893` → after: `L6835-L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6835-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6835-L6871) · [Before (L4881-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4881-L4893)

```diff
-       modelKey(XX, RX, CX) {
-         let fX = XX.keys.get(RX);
-         if (!fX) {
-           if (CX) {
-             const XX = {
-               dh: 0,
-               is32Bits: !1
-             };
-             this.indexBufferCreated(XX, RX, "model-indices"), fX = XX
-           } else fX = {
-             dh: 0
-           }, this.vertexBufferCreated(fX, RX, !1, "model-vertices");
-           XX.keys.set(RX, fX)
+     }
+     const mP = {};
+ 
+     function fP(CC, DC, lC) {
+       var oC, aC;
+       const PC = null == (oC = mP[CC]) ? void 0 : oC[lC];
+       if (PC) return PC.call(DC);
+       const AC = WP(CC),
+         KC = null == (aC = Object.getOwnPropertyDescriptor(AC, lC)) ? void 0 : aC.get;
+       return KC ? ((mP[CC] || (mP[CC] = {}))[lC] = KC, KC.call(DC)) : DC[lC]
+     }
+     const GP = {};
+ 
+     function gP(CC, DC, lC) {
+       const oC = `${CC}.${String(lC)}`;
+       if (GP[oC]) return GP[oC].bind(DC);
+ ... (21 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4895` → after: `L6873-L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6873-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6873-L6874) · [Before (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4895)

```diff
-         return fX
+       } catch {
+         return () => {}
```

#### 263. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4897-L4898` → after: `L6876-L6950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6876-L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6876-L6950) · [Before (L4897-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4897-L4898)

```diff
-       indexFormat(XX) {
-         return XX.is32Bits ? "uint32" : "uint16"
+     }
+     /[1-9][0-9]{12}/.test(Date.now().toString()) || (YP = () => (new Date).getTime());
+     const pP = {
+       ownerDocument: function(CC) {
+         return fP("Node", CC, "ownerDocument")
+       },
+       childNodes: function(CC) {
+         return fP("Node", CC, "childNodes")
+       },
+       parentNode: function(CC) {
+         return fP("Node", CC, "parentNode")
+       },
+       parentElement: function(CC) {
+         return fP("Node", CC, "parentElement")
+       },
+       textContent: function(CC) {
+ ... (59 more added lines; see GitHub link above)
```

#### 264. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4900-L4901` → after: `L6952-L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6952-L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6952-L6966) · [Before (L4900-L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4900-L4901)

```diff
-       get texturesLoading() {
-         return this.pending
+     };
+ 
+     function oA(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         oC = null,
+         aC = 0;
+       return function() {
+         for (var PC = arguments.length, AC = new Array(PC), KC = 0; KC < PC; KC++) AC[KC] = arguments[KC];
+         const LC = Date.now();
+         aC || !1 !== lC.leading || (aC = LC);
+         const vC = DC - (LC - aC),
+           bC = this;
+         vC <= 0 || vC > DC ? (oC && (clearTimeout(oC), oC = null), aC = LC, CC.apply(bC, AC)) : oC || !1 === lC.trailing || (oC = setTimeout((() => {
+           aC = !1 === lC.leading ? 0 : Date.now(), oC = null, CC.apply(bC, AC)
+         }), vC))
```

#### 265. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4903-L4904` → after: `L6968-L6987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6968-L6987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6968-L6987) · [Before (L4903-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4903-L4904)

```diff
-       releaseSlot(XX, RX) {
-         --XX.refs > 0 || (this.releaseTexture(XX), sA(XX.images), null !== RX && this.textures.delete(RX))
+     }
+ 
+     function aA(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
+       const PC = aC.Object.getOwnPropertyDescriptor(CC, DC);
+       return aC.Object.defineProperty(CC, DC, oC ? lC : {
+         set(CC) {
+           setTimeout((() => {
+             lC.set.call(this, CC)
+           }), 0), PC && PC.set && PC.set.call(this, CC)
+         }
+       }), () => aA(CC, DC, PC || {}, !0)
+     }
+ 
+     function PA(CC) {
+       var DC, lC, oC, aC;
+ ... (4 more added lines; see GitHub link above)
```

#### 266. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4906-L4934` → after: `L6989-L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6989-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L6989-L7016) · [Before (L4906-L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4906-L4934)

```diff
-       load(XX, RX) {
-         const {
-           epoch: CX
-         } = this, fX = RX.decoded = async function(XX) {
-           if ("cube" === XX.kind) return async function(XX) {
-             if (6 !== XX.length) throw new Error(`${XX.length} files where six faces were expected`);
-             const RX = await OA(XX.map((XX => rX(XX)))),
-               CX = RX[0].width;
-             return OA(RX.map((async XX => {
-               if (XX.width === CX && XX.height === CX) return XX;
-               try {
-                 return await createImageBitmap(XX, {
-                   ...EX,
-                   resizeWidth: CX,
-                   resizeHeight: CX
-                 })
- ... (13 more removed lines; see GitHub link above)
+     }
+ 
+     function AA() {
+       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
+     }
+ 
+     function KA() {
+       return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
+     }
+ 
+     function LA(CC) {
+       if (!CC) return null;
+       return CC.nodeType === CC.ELEMENT_NODE ? CC : pP.parentElement(CC)
+     }
+ 
+     function vA(CC, DC, lC, oC) {
+ ... (12 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4936-L4945` → after: `L7018-L7057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7018-L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7018-L7057) · [Before (L4936-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4936-L4945)

```diff
-       canvasUpdated(XX, RX, CX) {
-         const {
-           state: fX
-         } = this.textureSlot(XX);
-         fX.dynamicSource = {
-           invertY: RX,
-           premultiplied: CX
-         }, fX.dynamic && this.pushDynamic(XX.source, fX)
-       }
-       async atlasArrays(XX) {
+       return !1
+     }
+ 
+     function bA(CC, DC) {
+       return -1 !== DC.getId(CC)
+     }
+ 
+     function cA(CC, DC, lC) {
+       return !("TITLE" !== CC.tagName || !lC.headTitleMutations) || -2 === DC.getId(CC)
+     }
+ 
+     function hA(CC, DC) {
+       if (xC(CC)) return !1;
+       const lC = DC.getId(CC);
+       if (!DC.has(lC)) return !0;
+       const oC = pP.parentNode(CC);
+ ... (24 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4947-L4958` → after: `L7059-L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7059-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7059-L7069) · [Before (L4947-L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4947-L4958)

```diff
-           device: RX,
-           epoch: CX
-         } = this;
-         let fX;
-         try {
-           fX = await RR(RX, XX)
-         } catch (nX) {
-           if (CX === this.epoch) {
-             if (!LR(RX)) throw nX;
-             await new Promise((XX => {
-               this.rebindWaiters.push(XX)
-             }))
+           nextId: CC,
+           parentId: PC
+         } = aC;
+         if (CC && CC in DC) {
+           const PC = DC[CC];
+           if (PC.parent) {
+             const CC = PC.parent.children.indexOf(PC);
+             PC.parent.children.splice(CC, 0, lC(aC, PC.parent))
+           } else {
+             const CC = oC.indexOf(PC);
+             oC.splice(CC, 0, lC(aC, null))
```

#### 269. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4960-L4982` → after: `L7071-L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7071-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7071-L7135) · [Before (L4960-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4960-L4982)

```diff
-           return this.atlasArrays(XX)
-         }
-         if (fX.forEach(((RX, CX) => {
-             this.atlasSources.has(RX) || this.atlasSources.set(RX, {
-               sources: XX,
-               index: CX,
-               stride: fX[0].layers
-             })
-           })), CX !== this.epoch) return fX;
-         const aX = (0, lA.e)(this.engine, {
-           magFilter: "nearest",
-           minFilter: "nearest",
-           mipmapFilter: "linear",
-           addressModeU: "repeat",
-           addressModeV: "repeat"
-         });
- ... (7 more removed lines; see GitHub link above)
+         } else if (PC in DC) {
+           const CC = DC[PC];
+           CC.children.push(lC(aC, CC))
+         } else oC.push(lC(aC, null))
+       }
+       return oC
+     }
+ 
+     function yA(CC, DC) {
+       DC(CC.value);
+       for (let lC = CC.children.length - 1; lC >= 0; lC--) yA(CC.children[lC], DC)
+     }
+ 
+     function iA(CC, DC) {
+       return Boolean("IFRAME" === CC.nodeName && DC.getMeta(CC))
+     }
+ ... (49 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4984-L5018` → after: `L7137-L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7137-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7137-L7144) · [Before (L4984-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4984-L5018)

```diff
-       boundTexture(XX) {
-         const RX = this.atlasBindings.get(XX);
-         if (RX) return RX;
-         const CX = this.atlasSources.get(XX);
-         if (CX) return this.rebuildAtlas(XX, CX), null;
-         const fX = XX;
-         if (fX.released) return null;
-         const aX = this.textureSlot(fX, !0),
-           {
-             state: nX
-           } = aX;
-         if (!nX.view && (nX.wanted = !0, nX.loading || nX.failed || this.upload(fX, nX), !nX.view)) return null;
-         const AX = this.chosenSampler(fX, aX),
-           oX = aX.bound;
-         return oX && oX.view === nX.view && oX.sampler === AX ? oX : (aX.bound = {
-           view: nX.view,
- ... (19 more removed lines; see GitHub link above)
+       return lC
+     }
+     "undefined" !== typeof window && window.Proxy && window.Reflect && (lA = new Proxy(lA, {
+       get: (CC, DC, lC) => ("map" === DC && console.error(DA), Reflect.get(CC, DC, lC))
+     }));
+     class uA {
+       constructor() {
+         PC(this, "id", 1), PC(this, "styleIDMap", new WeakMap), PC(this, "idStyleMap", new Map)
```

#### 271. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5020-L5022` → after: `L7146-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7146-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7146-L7147) · [Before (L5020-L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5020-L5022)

```diff
-       textureLoaded(XX) {
-         var RX, CX;
-         return null !== (RX = null === (CX = this.heldSlot(XX)) || void 0 === CX ? void 0 : CX.state.decoded) && void 0 !== RX ? RX : null
+       getId(CC) {
+         return this.styleIDMap.get(CC) ?? -1
```

#### 272. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5024-L5026` → after: `L7149-L7150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7149-L7150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7149-L7150) · [Before (L5024-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5024-L5026)

```diff
-       textureFailed(XX) {
-         var RX;
-         return !0 === (null === (RX = this.heldSlot(XX)) || void 0 === RX ? void 0 : RX.state.failed)
+       has(CC) {
+         return this.styleIDMap.has(CC)
```

#### 273. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5028-L5030` → after: `L7152-L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7152-L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7152-L7155) · [Before (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5028-L5030)

```diff
-       heldSlot(XX) {
-         const RX = XX.gpu[pX.d.lite];
-         return (null === RX || void 0 === RX ? void 0 : RX.epoch) === this.epoch ? RX : void 0
+       add(CC, DC) {
+         if (this.has(CC)) return this.getId(CC);
+         let lC;
+         return lC = void 0 === DC ? this.id++ : DC, this.styleIDMap.set(CC, lC), this.idStyleMap.set(lC, CC), lC
```

#### 274. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5032-L5053` → after: `L7157-L7158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7157-L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7157-L7158) · [Before (L5032-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5032-L5053)

```diff
-       chosenSampler(XX, RX) {
-         const {
-           samplingMode: CX,
-           wrapU: fX,
-           wrapV: aX
-         } = XX.sampler, nX = RX.state.hasMips, AX = function(XX, RX) {
-           const {
-             bilinear: CX,
-             trilinear: fX
-           } = pX.e;
-           return !RX && XX !== CX || 11 !== XX && XX !== fX && XX !== CX ? 1 : 4
-         }(CX, nX), oX = RX.sampler;
-         if (oX && oX.samplingMode === CX && oX.hasMips === nX && oX.anisotropy === AX && oX.wrapU === fX && oX.wrapV === aX) return oX.sampler;
-         const iX = this.samplerFor(CX, nX, AX, fX, aX);
-         return RX.sampler = {
-           samplingMode: CX,
- ... (6 more removed lines; see GitHub link above)
+       getStyle(CC) {
+         return this.idStyleMap.get(CC) || null
```

#### 275. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5055-L5058` → after: `L7160-L7161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7160-L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7160-L7161) · [Before (L5055-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5055-L5058)

```diff
-       releaseTexture(XX) {
-         var RX, CX;
-         XX.view && (null === (CX = this.onDestroy) || void 0 === CX || CX.call(this, XX.view));
-         null === (RX = XX.destroy) || void 0 === RX || RX.call(XX)
+       reset() {
+         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
```

#### 276. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5060-L5100` → after: `L7163-L7164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7163-L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7163-L7164) · [Before (L5060-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5060-L5100)

```diff
-       textureSlot(XX) {
-         let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const CX = XX.gpu[pX.d.lite];
-         if ((null === CX || void 0 === CX ? void 0 : CX.epoch) === this.epoch) return CX;
-         const fX = function(XX) {
-           let {
-             source: RX,
-             sampler: CX
-           } = XX;
-           return "canvas" === RX.kind ? null : `${RX.kind}|${ao(RX)}|${CX.noMipmap}|${CX.samplingMode}|${CX.invertY}`
-         }(XX);
-         let aX = null === fX ? void 0 : this.textures.get(fX);
-         var nX;
-         aX || (aX = {
-           refs: 0,
-           view: null,
- ... (25 more removed lines; see GitHub link above)
+       generateId() {
+         return this.id++
```

#### 277. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5102-L5105` → after: `L7166-L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7166-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7166-L7290) · [Before (L5102-L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5102-L5105)

```diff
-       samplerFor(XX, RX, CX, fX, aX) {
-         const nX = `${XX}|${RX}|${CX}|${fX}|${aX}`;
-         let AX = this.samplers.get(nX);
-         if (!AX) {
+     }
+ 
+     function jA(CC) {
+       var DC;
+       let lC = null;
+       return "getRootNode" in CC && (null == (DC = pP.getRootNode(CC)) ? void 0 : DC.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && pP.host(pP.getRootNode(CC)) && (lC = pP.host(pP.getRootNode(CC))), lC
+     }
+ 
+     function SA(CC) {
+       let DC, lC = CC;
+       for (; DC = jA(lC);) lC = DC;
+       return lC
+     }
+ 
+     function BA(CC) {
+       const DC = pP.ownerDocument(CC);
+ ... (109 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5107-L5109` → after: `L7292-L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7292-L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7292-L7315) · [Before (L5107-L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5107-L5109)

```diff
-             ...Ro(XX, RX, CX),
-             addressModeU: Co(fX),
-             addressModeV: Co(aX)
+             texts: this.texts.map((CC => {
+               const DC = CC.node,
+                 lC = pP.parentNode(DC);
+               return lC && "TEXTAREA" === lC.tagName && this.genTextAreaValueMutation(lC), {
+                 id: this.mirror.getId(DC),
+                 value: CC.value
+               }
+             })).filter((CC => !DC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
+             attributes: this.attributes.map((CC => {
+               const {
+                 attributes: DC
+               } = CC;
+               if ("string" === typeof DC.style) {
+                 const lC = JSON.stringify(CC.styleDiff),
+                   oC = JSON.stringify(CC._unchangedStyles);
+                 lC.length < DC.style.length && (lC + oC).split("var(").length === DC.style.split("var(").length && (DC.style = CC.styleDiff)
+ ... (8 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5111-L5113` → after: `L7317-L7421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7317-L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7317-L7421) · [Before (L5111-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5111-L5113)

```diff
-           AX = (0, lA.e)(this.engine, oX), this.samplers.set(nX, AX)
-         }
-         return AX
+           (bC.texts.length || bC.attributes.length || bC.removes.length || bC.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTr … [truncated]
+         })), PC(this, "genTextAreaValueMutation", (CC => {
+           let DC = this.attributeMap.get(CC);
+           DC || (DC = {
+             node: CC,
+             attributes: {},
+             styleDiff: {},
+             _unchangedStyles: {}
+           }, this.attributes.push(DC), this.attributeMap.set(CC, DC));
+           const lC = Array.from(pP.childNodes(CC), (CC => pP.textContent(CC) || "")).join("");
+           DC.attributes.value = BC({
+             element: CC,
+             maskInputOptions: this.maskInputOptions,
+             tagName: CC.tagName,
+             type: UC(CC),
+             value: lC,
+ ... (89 more added lines; see GitHub link above)
```

#### 280. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5115-L5120` → after: `L7423-L7426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7423-L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7423-L7426) · [Before (L5115-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5115-L5120)

```diff
-       upload(XX, RX) {
-         const {
-           source: CX,
-           sampler: fX
-         } = XX;
-         RX.hasMips = !fX.noMipmap, "canvas" === CX.kind ? this.createDynamic(CX, RX) : "cube" === CX.kind ? this.uploadCube(RX, CX.luminance) : this.uploadImage(RX, !0 === fX.invertY, CX.url)
+       init(CC) {
+         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
+           this[DC] = CC[DC]
+         }))
```

#### 281. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5122-L5134` → after: `L7428-L7429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7428-L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7428-L7429) · [Before (L5122-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5122-L5134)

```diff
-       uploadImage(XX, RX, CX) {
-         const [fX] = XX.images;
-         XX.images = null;
-         const {
-           epoch: aX
-         } = this, nX = (0, YA.d)(this.engine, fX, {
-           mipMaps: XX.hasMips,
-           invertY: RX,
-           srgb: !1
-         }).then((RX => {
-           fX.close(), 0 !== XX.refs && aX === this.epoch ? (XX.view = RX.view, XX.destroy = RX.texture.destroy.bind(RX.texture)) : RX.texture.destroy()
-         }));
-         this.track(XX, CX, nX)
+       freeze() {
+         this.frozen = !0, this.canvasManager.freeze()
```

#### 282. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5136-L5144` → after: `L7431-L7432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7431-L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7431-L7432) · [Before (L5136-L5144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5136-L5144)

```diff
-       track(XX, RX, CX, fX) {
-         const {
-           epoch: aX
-         } = this;
-         XX.loading = !0, this.pending++, CX.catch((CX => {
-           aX === this.epoch && (XX.failed = !0, console.warn(`Lite: could not load texture ${tX(RX)}`, CX))
-         })).finally((() => {
-           aX === this.epoch && (XX.loading = !1, this.pending--, null === fX || void 0 === fX || fX())
-         }))
+       unfreeze() {
+         this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
```

#### 283. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5146-L5154` → after: `L7434-L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7434-L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7434-L7435) · [Before (L5146-L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5146-L5154)

```diff
-       uploadCube(XX, RX) {
-         const CX = XX.images;
-         XX.images = null;
-         const fX = HA(this.engine, this.device, CX, (0, pX.s)(RX), XX.hasMips);
-         XX.view = fX.createView({
-           dimension: "cube"
-         }), XX.destroy = () => {
-           fX.destroy()
-         }
+       isFrozen() {
+         return this.frozen
```

#### 284. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5156-L5165` → after: `L7437-L7438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7437-L7438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7437-L7438) · [Before (L5156-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5156-L5165)

```diff
-       createDynamic(XX, RX) {
-         const {
-           canvas: CX
-         } = XX, fX = (0, DA.d)(this.engine, Math.max(1, CX.width), Math.max(1, CX.height), {
-           mipMaps: RX.hasMips,
-           srgb: !1
-         });
-         RX.dynamic = fX, RX.view = fX.view, RX.destroy = () => {
-           fX.texture.destroy()
-         }, this.pushDynamic(XX, RX)
+       lock() {
+         this.locked = !0, this.canvasManager.lock()
```

#### 285. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5167-L5176` → after: `L7440-L7444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7440-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7440-L7444) · [Before (L5167-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5167-L5176)

```diff
-       pushDynamic(XX, RX) {
-         const CX = RX.dynamicSource,
-           fX = RX.dynamic,
-           {
-             canvas: aX
-           } = XX;
-         if (CX && fX && 0 !== aX.width && 0 !== aX.height) return aX.width !== fX.width || aX.height !== fX.height ? (this.releaseTexture(RX), RX.dynamic = null, RX.view = null, void this.createDynamic(XX, RX)) : void(0, DA.g)(this.engine, fX, aX, {
-           invertY: CX.invertY,
-           premultiplyAlpha: CX.premultiplied
-         })
+       unlock() {
+         this.locked = !1, this.canvasManager.unlock(), this.emit()
+       }
+       reset() {
+         this.shadowDomManager.reset(), this.canvasManager.reset()
```

#### 286. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5181` → after: `L7500-L7591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7500-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7500-L7591) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5181)

```diff
-       return "cube" === XX.kind ? XX.rootUrl : "canvas" === XX.kind ? "canvas" : XX.url
+       let {
+         mouseInteractionCb: DC,
+         doc: lC,
+         mirror: oC,
+         blockClass: aC,
+         blockSelector: PC,
+         sampling: AC
+       } = CC;
+       if (!1 === AC.mouseInteraction) return () => {};
+       const KC = !0 === AC.mouseInteraction || void 0 === AC.mouseInteraction ? {} : AC.mouseInteraction,
+         LC = [];
+       let vC = null;
+       return Object.keys(TA).filter((CC => Number.isNaN(Number(CC)) && !CC.endsWith("_Departed") && !1 !== KC[CC])).forEach((CC => {
+         let AC = sC(CC);
+         const KC = (CC => lC => {
+           const AC = fA(lC);
+ ... (76 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5183-L5184` → after: `L7593-L7594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7593-L7594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7593-L7594) · [Before (L5183-L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5183-L5184)

```diff
-     const no = new Uint8Array(4);
-     var Ao = CX(40362);
+     const YA = ["INPUT", "TEXTAREA", "SELECT"],
+       NA = new WeakMap;
```

#### 288. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5187-L5201` → after: `L7597-L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7597-L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7597-L7608) · [Before (L5187-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5187-L5201)

```diff
-       const RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? "store" : "discard";
-       XX._colorAttachment.storeOp = XX._targetSignature._sampleCount > 1 ? RX : "store";
-       const CX = XX._renderPassDescriptor.depthStencilAttachment;
-       CX && (CX.depthStoreOp = RX, CX.stencilStoreOp && (CX.stencilStoreOp = RX))
-     }
-     var io = CX(39263),
-       Lo = CX(38761),
-       co = CX(38851),
-       ho = CX(41346);
-     const Po = new Float64Array([1, 1, 1]),
-       Go = new Float64Array([0, 1, 0]),
-       No = new Float64Array(4),
-       eo = new Float32Array(16),
-       bo = new Float64Array(3),
-       Qo = new Float64Array(4);
+       return function CC(DC, lC) {
+         if (oK("CSSGroupingRule") && DC.parentRule instanceof CSSGroupingRule || oK("CSSMediaRule") && DC.parentRule instanceof CSSMediaRule || oK("CSSSupportsRule") && DC.parentRule instanceof CSSSupportsRule || oK("CSSConditionRule") && DC.parentRule instanceof CSSConditionRule … [truncated]
+           const oC = Array.from(DC.parentRule.cssRules).indexOf(DC);
+           return lC.unshift(oC), CC(DC.parentRule, lC)
+         }
+         if (DC.parentStyleSheet) {
+           const CC = Array.from(DC.parentStyleSheet.cssRules).indexOf(DC);
+           lC.unshift(CC)
+         }
+         return lC
+       }(CC, [])
+     }
```

#### 289. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5204-L5210` → after: `L7611-L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7611-L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7611-L7615) · [Before (L5204-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5204-L5210)

```diff
-       XX.fov = RX.fov, XX.near = RX.near, XX.far = RX.far, XX.renderWidth = CX.renderWidth, XX.renderHeight = CX.renderHeight, (0, co.r)(RX.holderRotation, 0, No, 0), (0, co.d)(Po, 0, No, 0, RX.holderPosition, 0, eo);
-       const fX = RX.pE;
-       bo[0] = fX[0], bo[1] = fX[1], bo[2] = fX[2] + 1;
-       const aX = XX.viewMatrix;
-       (0, co.k)(fX, bo, Go, aX), (0, co.g)(aX, 0, aX), (0, co.o)(aX, eo, 0, aX), (0, co.g)(aX, 0, aX);
-       const nX = XX.worldMatrix;
-       (0, co.g)(aX, 0, nX), XX.eye[0] = nX[12], XX.eye[1] = nX[13], XX.eye[2] = nX[14], Qo[0] = XX.fov, Qo[1] = XX.renderWidth / XX.renderHeight, Qo[2] = XX.near, Qo[3] = XX.far, (0, co.p)(Qo, XX.projectionMatrix), (0, co.o)(aX, XX.projectionMatrix, 0, XX.viewProjectionMatrix), ( … [truncated]
+       let oC, aC;
+       return CC ? (CC.ownerNode ? oC = DC.getId(CC.ownerNode) : aC = lC.getId(CC), {
+         styleId: aC,
+         id: oC
+       }) : {}
```

#### 290. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5214-L5221` → after: `L7619-L7650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7619-L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7619-L7650) · [Before (L5214-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5214-L5221)

```diff
-       let CX = XX.frustumPlanes;
-       CX || (CX = XX.frustumPlanes = Array.from({
-         length: 6
-       }, (() => new io.b(0, 0, 0, 0))));
-       for (let fX = 0; fX < 6; fX++) {
-         const XX = CX[fX].normal;
-         XX._x = RX[4 * fX], XX._y = RX[4 * fX + 1], XX._z = RX[4 * fX + 2], XX._isDirty = !0, CX[fX].d = RX[4 * fX + 3]
-       }
+       let {
+         mirror: lC,
+         stylesheetManager: oC
+       } = CC;
+       var aC, PC, AC;
+       let KC = null;
+       KC = "#document" === DC.nodeName ? lC.getId(DC) : lC.getId(pP.host(DC));
+       const LC = "#document" === DC.nodeName ? null == (aC = DC.defaultView) ? void 0 : aC.Document : null == (AC = null == (PC = DC.ownerDocument) ? void 0 : PC.defaultView) ? void 0 : AC.ShadowRoot,
+         vC = (null == LC ? void 0 : LC.prototype) ? Object.getOwnPropertyDescriptor(null == LC ? void 0 : LC.prototype, "adoptedStyleSheets") : void 0;
+       return null !== KC && -1 !== KC && LC && vC ? (Object.defineProperty(DC, "adoptedStyleSheets", {
+         configurable: vC.configurable,
+         enumerable: vC.enumerable,
+         get() {
+           var CC;
+           return null == (CC = vC.get) ? void 0 : CC.call(this)
+         },
+ ... (16 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5224-L5228` → after: `L7653-L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7653-L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7653-L8155) · [Before (L5224-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5224-L5228)

```diff
-     function jo(XX, RX) {
-       const CX = RX.clearColor;
-       XX.clearColour[0] = CX.r, XX.clearColour[1] = CX.g, XX.clearColour[2] = CX.b, XX.clearColour[3] = CX.a;
-       const fX = RX.ambientColor;
-       XX.ambientColour[0] = fX.r, XX.ambientColour[1] = fX.g, XX.ambientColour[2] = fX.b, XX.animationRatio = RX.animationRatio, XX.frameId = RX.frameId, XX.version++
+     function lK(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const lC = CC.doc.defaultView;
+       if (!lC) return () => {};
+       let oC;
+       ! function(CC, DC) {
+         const {
+           mutationCb: lC,
+           mousemoveCb: oC,
+           mouseInteractionCb: aC,
+           scrollCb: PC,
+           viewportResizeCb: AC,
+           inputCb: KC,
+           mediaInteractionCb: LC,
+           styleSheetRuleCb: vC,
+           styleDeclarationCb: bC,
+ ... (487 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5232-L5233` → after: `L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8159) · [Before (L5232-L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5232-L5233)

```diff
-       const RX = XX.model.view;
-       return RX.animTick = (0, Lo.f)(), RX.timeMs = performance.now(), jo(RX, XX.fe), XX.model.update(RX.frameId), RX
+       return "undefined" !== typeof window[CC]
```

#### 293. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5237-L5242` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8163) · [Before (L5237-L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5237-L5242)

```diff
-       const RX = XX.fe,
-         {
-           view: CX,
-           ZE: fX
-         } = XX.model;
-       return To(CX, fX, RX.gG()), RX.onBeforeRenderObservable.notifyObservers(RX), uo(RX, CX.frustum), RX.onBeforeCameraRenderObservable.notifyObservers(RX.activeCamera), So(XX)
+       return Boolean("undefined" !== typeof window[CC] && window[CC].prototype && "insertRule" in window[CC].prototype && "deleteRule" in window[CC].prototype)
```

#### 294. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5272-L5319` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8167) · [Before (L5272-L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5272-L5319)

```diff
-         this.units = XX, this.buffer = void 0, this.twin = null, this.bufferReady = !1, this.twinReady = !1
-       }
-       get ready() {
-         return this.bufferReady && (!this.twin || this.twinReady)
-       }
-       destroy() {
-         var XX;
-         this.buffer.destroy(), null === (XX = this.twin) || void 0 === XX || XX.destroy()
-       }
-     }
-     class Mo {
-       constructor(XX, RX) {
-         this.arena = XX, this.Je = void 0, this.buffer = void 0, this.twin = null, this.usable = 0, this.backings = [], this.growable = !0, this.dropped = !1, this.Je = new gA(RX);
-         const CX = new Vo(RX);
-         CX.buffer = this.createBuffer(CX, !1), this.backings.push(CX), this.refresh()
-       }
- ... (32 more removed lines; see GitHub link above)
+         PC(this, "iframeIdToRemoteIdMap", new WeakMap), PC(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = CC
```

#### 295. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5321-L5345` → after: `L8169-L8173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8169-L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8169-L8173) · [Before (L5321-L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5321-L5345)

```diff
-       writeLight(XX, RX) {
-         const {
-           device: CX,
-           twinUnitBytes: fX,
-           verticesPerUnit: aX
-         } = this.arena, {
-           light: nX,
-           count: AX
-         } = this.arena.twinLight(RX, Math.min(RX.length, XX.length * aX));
-         for (const oX of this.backings) {
-           oX.twin || (oX.twin = this.createBuffer(oX, !0));
-           const RX = (oX.units - XX.start) * aX;
-           RX > 0 && CX.queue.writeBuffer(oX.twin, XX.start * fX, nX, 0, Math.min(AX, RX))
-         }
-       }
-       grow(XX) {
- ... (9 more removed lines; see GitHub link above)
+       getId(CC, DC, lC, oC) {
+         const aC = lC || this.getIdToRemoteIdMap(CC),
+           PC = oC || this.getRemoteIdToIdMap(CC);
+         let AC = aC.get(DC);
+         return AC || (AC = this.generateIdFn(), aC.set(DC, AC), PC.set(AC, DC)), AC
```

#### 296. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5347-L5348` → after: `L8175-L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8175-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8175-L8178) · [Before (L5347-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5347-L5348)

```diff
-       retire() {
-         this.dropped = !0, this.refresh()
+       getIds(CC, DC) {
+         const lC = this.getIdToRemoteIdMap(CC),
+           oC = this.getRemoteIdToIdMap(CC);
+         return DC.map((DC => this.getId(CC, DC, lC, oC)))
```

#### 297. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5350-L5355` → after: `L8180-L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8180-L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8180-L8184) · [Before (L5350-L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5350-L5355)

```diff
-       drop() {
-         if (!this.dropped) {
-           this.dropped = !0;
-           for (const XX of this.backings) XX.destroy();
-           this.refresh(), this.arena.remove(this)
-         }
+       getRemoteId(CC, DC, lC) {
+         const oC = lC || this.getRemoteIdToIdMap(CC);
+         if ("number" !== typeof DC) return DC;
+         const aC = oC.get(DC);
+         return aC || -1
```

#### 298. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5357-L5375` → after: `L8186-L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8186-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8186-L8188) · [Before (L5357-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5357-L5375)

```diff
-       createBuffer(XX, RX) {
-         const {
-           device: CX,
-           unitBytes: fX,
-           twinUnitBytes: aX,
-           usage: nX,
-           label: AX
-         } = this.arena;
-         CX.pushErrorScope("out-of-memory");
-         const oX = CX.createBuffer({
-           label: RX ? `${AX}-light` : AX,
-           size: XX.units * (RX ? aX : fX),
-           usage: (RX ? this.arena.twinUsage : nX) | GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC
-         });
-         return this.arena.awaitingVerdict++, CX.popErrorScope().then((CX => {
-           this.arena.awaitingVerdict--, this.settle(XX, RX, !CX, !0)
- ... (3 more removed lines; see GitHub link above)
+       getRemoteIds(CC, DC) {
+         const lC = this.getRemoteIdToIdMap(CC);
+         return DC.map((DC => this.getRemoteId(CC, DC, lC)))
```

#### 299. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5377-L5386` → after: `L8190-L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8190-L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8190-L8192) · [Before (L5377-L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5377-L5386)

```diff
-       settle(XX, RX, CX, fX) {
-         const aX = this.backings.indexOf(XX);
-         if (!(this.dropped || aX < 0)) {
-           if (!CX) {
-             if (fX && this.arena.ranOutOfMemory(XX.units, XX.units * (RX ? this.arena.twinUnitBytes : this.arena.unitBytes)), 0 === aX) return void this.drop();
-             for (const XX of this.backings.splice(aX)) XX.destroy();
-             return this.Je.truncate(this.backings[aX - 1].units), this.growable = !1, void this.promote()
-           }
-           RX ? XX.twinReady = !0 : (XX.bufferReady = !0, this.arena.allocatedBuffer(XX.units)), this.promote()
-         }
+       reset(CC) {
+         if (!CC) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
+         this.iframeIdToRemoteIdMap.delete(CC), this.iframeRemoteIdToIdMap.delete(CC)
```

#### 300. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5388-L5395` → after: `L8194-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8194-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8194-L8196) · [Before (L5388-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5388-L5395)

```diff
-       promote() {
-         const {
-           backings: XX
-         } = this;
-         let RX = 0;
-         for (; RX + 1 < XX.length && XX[RX].ready && XX[RX + 1].ready;) RX++;
-         for (const CX of XX.splice(0, RX)) CX.destroy();
-         this.refresh()
+       getIdToRemoteIdMap(CC) {
+         let DC = this.iframeIdToRemoteIdMap.get(CC);
+         return DC || (DC = new Map, this.iframeIdToRemoteIdMap.set(CC, DC)), DC
```

#### 301. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5397-L5399` → after: `L8198-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8198-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8198-L8200) · [Before (L5397-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5397-L5399)

```diff
-       refresh() {
-         const XX = this.backings[0];
-         this.buffer = XX.buffer, this.twin = XX.twinReady ? XX.twin : null, this.usable = !this.dropped && XX.bufferReady ? XX.units : 0
+       getRemoteIdToIdMap(CC) {
+         let DC = this.iframeRemoteIdToIdMap.get(CC);
+         return DC || (DC = new Map, this.iframeRemoteIdToIdMap.set(CC, DC)), DC
```

#### 302. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5403-L5478` → after: `L8204-L8205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8204-L8205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8204-L8205) · [Before (L5403-L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5403-L5478)

```diff
-       constructor(XX, RX, CX, fX) {
-         let {
-           verticesPerUnit: aX = 1,
-           twinUsage: nX = GPUBufferUsage.VERTEX
-         } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.device = XX, this.unitBytes = RX, this.usage = CX, this.label = fX, this.pages = [], this.vd = !1, this.awaitingVerdict = 0, this.verticesPerUnit = void 0, this.twinUsage = void 0, this.twinValueBytes = void 0, this.twinUnitBytes = void 0, this.limit = -1, this.c … [truncated]
-         this.verticesPerUnit = aX, this.twinUsage = nX, this.twinValueBytes = aX > 1 ? 2 : 4, this.twinUnitBytes = this.twinValueBytes * aX
-       }
-       twinLight(XX, RX) {
-         if (4 === this.twinValueBytes) return this.widened.length < RX && (this.widened = new Float32Array(Math.max(RX, 2 * this.widened.length))), this.widened.set(XX.subarray(0, RX)), {
-           light: this.widened,
-           count: RX
-         };
-         const CX = RX % this.verticesPerUnit;
-         if (0 === CX) return {
-           light: XX,
- ... (60 more removed lines; see GitHub link above)
+       constructor(CC) {
+         PC(this, "iframes", new WeakMap), PC(this, "crossOriginIframeMap", new WeakMap), PC(this, "crossOriginIframeMirror", new PK(mC)), PC(this, "crossOriginIframeStyleMirror"), PC(this, "crossOriginIframeRootIdMap", new WeakMap), PC(this, "mirror"), PC(this, "mutationCb"), PC( … [truncated]
```

#### 303. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5480-L5492` → after: `L8207-L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8207-L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8207-L8208) · [Before (L5480-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5480-L5492)

```diff
-       stats() {
-         let XX = 0,
-           RX = 0,
-           CX = 0,
-           fX = 0;
-         for (const aX of this.pages) XX += aX.dh, RX += aX.Je.used, CX += aX.hasTwin ? aX.dh * this.twinUnitBytes : 0, fX += aX.allocatedBytes;
-         return {
-           pages: this.pages.length,
-           capacityBytes: XX * this.unitBytes,
-           usedBytes: RX * this.unitBytes,
-           twinBytes: CX,
-           allocatedBytes: fX
-         }
+       addIframe(CC) {
+         this.iframes.set(CC, !0), CC.contentWindow && this.crossOriginIframeMap.set(CC.contentWindow, CC)
```

#### 304. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5494-L5501` → after: `L8210-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8210-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8210-L8211) · [Before (L5494-L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5494-L5501)

```diff
-       assertNotDrawing() {}
-       pageLimit() {
-         const {
-           maxBufferSize: XX,
-           maxStorageBufferBindingSize: RX
-         } = this.device.limits;
-         let CX = Math.floor(Math.min(67108864, XX) / this.unitBytes);
-         return this.usage & GPUBufferUsage.STORAGE && (CX = Math.min(CX, Math.floor(RX / this.unitBytes))), this.twinUsage & GPUBufferUsage.STORAGE && (CX = Math.min(CX, Math.floor(RX / this.twinUnitBytes))), CX
+       addLoadListener(CC) {
+         this.loadListener = CC
```

#### 305. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5503-L5541` → after: `L8213-L8234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8213-L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8213-L8234) · [Before (L5503-L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5503-L5541)

```diff
-     }
-     const Fo = 16383;
- 
-     function xo(XX, RX, CX, fX, aX) {
-       let nX = 0;
-       for (let AX = CX; AX < fX; AX += Fo) XX.drawIndexed(6 * Math.min(Fo, fX - AX), 1, 0, RX + 4 * AX, aX), nX++;
-       return nX
-     }
-     class yo {
-       constructor(XX, RX) {
-         this.recordsGroup = RX, this.vertexArena = void 0, this.quadArena = void 0, this.quadPattern = void 0, this.fullSky = new Uint16Array(0), this.boundVertices = null, this.boundLight = null, this.boundRecords = null, this.boundRecordsLight = null, this.boundPattern = !1;
-         const CX = sR.g.strideWithoutAtlas;
-         this.vertexArena = new Uo(XX, CX, GPUBufferUsage.VERTEX, `terrain-vertices-${CX}`), this.quadArena = new Uo(XX, Zo.c, GPUBufferUsage.STORAGE, "terrain-quads", {
-           verticesPerUnit: 4,
-           twinUsage: GPUBufferUsage.STORAGE
-         });
- ... (23 more removed lines; see GitHub link above)
+       attachIframe(CC, DC) {
+         var lC, oC;
+         this.mutationCb({
+           adds: [{
+             parentId: this.mirror.getId(CC),
+             nextId: null,
+             node: DC
+           }],
+           removes: [],
+           texts: [],
+           attributes: [],
+           isAttachIframe: !0
+         }), this.recordCrossOriginIframes && (null == (lC = CC.contentWindow) || lC.addEventListener("message", this.handleMessage.bind(this))), null == (oC = this.loadListener) || oC.call(this, CC), CC.contentDocument && CC.contentDocument.adoptedStyleSheets && CC.contentDocumen … [truncated]
+       }
+       handleMessage(CC) {
+         const DC = CC;
+ ... (6 more added lines; see GitHub link above)
```

#### 306. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5543-L5547` → after: `L8236-L8308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8236-L8308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8236-L8308) · [Before (L5543-L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5543-L5547)

```diff
-       lightFullSky(XX, RX) {
-         this.fullSky.length < RX && (this.fullSky = new Uint16Array(Math.max(RX, 4096)).fill(Bo.k));
-         for (const CX of XX) {
-           const XX = CX.vertices;
-           XX.page.live && (XX.page.writeLight(XX, this.fullSky), CX.lit = !0)
+       transformCrossOriginEvent(CC, DC) {
+         var lC;
+         switch (DC.type) {
+           case ZA.FullSnapshot: {
+             this.crossOriginIframeMirror.reset(CC), this.crossOriginIframeStyleMirror.reset(CC), this.replaceIdOnNode(DC.data.node, CC);
+             const lC = DC.data.node.id;
+             return this.crossOriginIframeRootIdMap.set(CC, lC), this.patchRootIdOnNode(DC.data.node, lC), {
+               timestamp: DC.timestamp,
+               type: ZA.IncrementalSnapshot,
+               data: {
+                 source: UA.Mutation,
+                 adds: [{
+                   parentId: this.mirror.getId(CC),
+                   nextId: null,
+                   node: DC.data.node
+                 }],
+ ... (57 more added lines; see GitHub link above)
```

#### 307. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5550-L5560` → after: `L8312-L8314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8312-L8314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8312-L8314) · [Before (L5550-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5550-L5560)

```diff
-       backed(XX) {
-         const {
-           vertices: RX
-         } = XX;
-         return !!RX && RX.page.holds(RX)
-       }
-       lost(XX) {
-         const {
-           vertices: RX
-         } = XX;
-         return !!RX && RX.page.lost(RX)
+       replace(CC, DC, lC, oC) {
+         for (const aC of oC)(Array.isArray(DC[aC]) || "number" === typeof DC[aC]) && (Array.isArray(DC[aC]) ? DC[aC] = CC.getIds(lC, DC[aC]) : DC[aC] = CC.getId(lC, DC[aC]));
+         return DC
```

#### 308. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5562-L5563` → after: `L8316-L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8316-L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8316-L8317) · [Before (L5562-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5562-L5563)

```diff
-       release(XX) {
-         XX.vertices && XX.vertices.page.arena.free(XX.vertices), XX.vertices = null, XX.lit = !1
+       replaceIds(CC, DC, lC) {
+         return this.replace(this.crossOriginIframeMirror, CC, DC, lC)
```

#### 309. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5565-L5566` → after: `L8319-L8320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8319-L8320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8319-L8320) · [Before (L5565-L5566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5565-L5566)

```diff
-       setDrawing(XX) {
-         this.forgetBound()
+       replaceStyleIds(CC, DC, lC) {
+         return this.replace(this.crossOriginIframeStyleMirror, CC, DC, lC)
```

#### 310. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5568-L5591` → after: `L8322-L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8322-L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8322-L8325) · [Before (L5568-L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5568-L5591)

```diff
-       draw(XX, RX, CX) {
-         let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : RX.faceCount;
-         const nX = RX.vertices,
-           AX = nX.page,
-           oX = CX ? AX.twin : null;
-         if (!AX.holds(nX) || CX && !oX) return 0;
-         const {
-           verticesPerUnit: iX
-         } = AX.arena;
-         let LX = nX.start * iX;
-         this.boundPattern || (XX.setIndexBuffer(this.quadPattern, "uint16"), this.boundPattern = !0);
-         const cX = fX + aX;
-         if (iX > 1) return AX.buffer === this.boundRecords && oX === this.boundRecordsLight || (XX.setBindGroup(1, this.recordsGroup(AX.buffer, oX)), this.boundRecords = AX.buffer, this.boundRecordsLight = oX), xo(XX, LX, fX, cX, RX.slot);
-         AX.buffer !== this.boundVertices && (XX.setVertexBuffer(0, AX.buffer), this.boundVertices = AX.buffer), oX && oX !== this.boundLight && (XX.setVertexBuffer(1, oX), this.boundLight = oX);
-         const dX = RX.faceCount;
- ... (8 more removed lines; see GitHub link above)
+       replaceIdOnNode(CC, DC) {
+         this.replaceIds(CC, DC, ["id", "rootId"]), "childNodes" in CC && CC.childNodes.forEach((CC => {
+           this.replaceIdOnNode(CC, DC)
+         }))
```

#### 311. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5593-L5594` → after: `L8327-L8330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8327-L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8327-L8330) · [Before (L5593-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5593-L5594)

```diff
-       forgetBound() {
-         this.boundVertices = this.boundLight = this.boundRecords = this.boundRecordsLight = null, this.boundPattern = !1
+       patchRootIdOnNode(CC, DC) {
+         CC.type === qA.Document || CC.rootId || (CC.rootId = DC), "childNodes" in CC && CC.childNodes.forEach((CC => {
+           this.patchRootIdOnNode(CC, DC)
+         }))
```

#### 312. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5598-L5621` → after: `L8334-L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8334-L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8334-L8372) · [Before (L5598-L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5598-L5621)

```diff
-       constructor(XX, RX, CX, fX) {
-         this.device = XX, this.splitBefore = RX, this.wanted = !1, this.pipeline = null, this.building = !0, this.unprojectBuffer = void 0, this.unproject = new Float32Array(2), this.near = 0, this.far = 0, this.copy = null, this.retired = null, this.unprojectBuffer = XX.createBu … [truncated]
-           label: "scene-depth-unproject",
-           size: 8,
-           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-         });
-         const aX = XX.createShaderModule({
-           label: "scene-depth-copy",
-           code: (nX = CX._targetSignature._sampleCount > 1, `\n@group(0) @binding(0) var depth: ${nX?"texture_depth_multisampled_2d":"texture_depth_2d"};\n@group(0) @binding(1) var<uniform> unproject: vec2f;\n\n@vertex\nfn copyVertex(@builtin(vertex_index) i: u32) -> @builtin(pos … [truncated]
-         });
-         var nX;
-         XX.createRenderPipelineAsync({
-           label: "scene-depth-copy",
-           layout: "auto",
-           vertex: {
-             module: aX,
- ... (8 more removed lines; see GitHub link above)
+       constructor(CC) {
+         PC(this, "shadowDoms", new WeakSet), PC(this, "mutationCb"), PC(this, "scrollCb"), PC(this, "bypassOptions"), PC(this, "mirror"), PC(this, "restoreHandlers", []), this.mutationCb = CC.mutationCb, this.scrollCb = CC.scrollCb, this.bypassOptions = CC.bypassOptions, this.mir … [truncated]
+       }
+       init() {
+         this.reset(), this.patchAttachShadow(Element, document)
+       }
+       addShadowRoot(CC, DC) {
+         if (!nC(CC)) return;
+         if (this.shadowDoms.has(CC)) return;
+         this.shadowDoms.add(CC);
+         const [lC] = GA({
+           ...this.bypassOptions,
+           doc: DC,
+           mutationCb: this.mutationCb,
+           mirror: this.mirror,
+           shadowDomManager: this
+ ... (23 more added lines; see GitHub link above)
```

#### 313. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5623-L5627` → after: `L8374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8374) · [Before (L5623-L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5623-L5627)

```diff
-         }).then((XX => {
-           this.pipeline = XX, this.building = !1
-         }), (XX => {
-           this.building = !1, console.error("Lite: the scene depth copy failed to build, so liquids find nothing behind them", XX)
-         })), CX._executeWithTransmission = () => this.execute(CX, fX)
+         })))
```

#### 314. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5629-L5630` → after: `L8376-L8381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8376-L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8376-L8381) · [Before (L5629-L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5629-L5630)

```diff
-       get compiling() {
-         return this.building
+       reset() {
+         this.restoreHandlers.forEach((CC => {
+           try {
+             CC()
+           } catch (DC) {}
+         })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
```

#### 315. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5632-L5633` → after: `L8383-L8403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8383-L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8383-L8403) · [Before (L5632-L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5632-L5633)

```diff
-       setWanted(XX) {
-         this.wanted = XX
+     }
+     for (var LK = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", vK = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), bK = 0; bK < 64; bK++) vK[LK.charCodeAt(bK)] = bK;
+     const cK = new Map;
+     const hK = (CC, DC, lC) => {
+       if (!CC || !rK(CC, DC) && "object" !== typeof CC) return;
+       const oC = function(CC, DC) {
+         let lC = cK.get(CC);
+         return lC || (lC = new Map, cK.set(CC, lC)), lC.has(DC) || lC.set(DC, []), lC.get(DC)
+       }(lC, CC.constructor.name);
+       let aC = oC.indexOf(CC);
+       return -1 === aC && (aC = oC.length, oC.push(CC)), aC
+     };
+ 
+     function kK(CC, DC, lC) {
+       if (CC instanceof Array) return CC.map((CC => kK(CC, DC, lC)));
+       if (null === CC) return CC;
+ ... (5 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5635-L5636` → after: `L8405-L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8405-L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8405-L8415) · [Before (L5635-L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5635-L5636)

```diff
-       setPlanes(XX, RX) {
-         XX === this.near && RX === this.far || (this.near = XX, this.far = RX, this.unproject[0] = XX / (RX - XX), this.unproject[1] = RX * XX / (RX - XX), this.device.queue.writeBuffer(this.unprojectBuffer, 0, this.unproject))
+       if (CC instanceof ArrayBuffer) {
+         return {
+           rr_type: CC.constructor.name,
+           base64: function(CC) {
+             var DC, lC = new Uint8Array(CC),
+               oC = lC.length,
+               aC = "";
+             for (DC = 0; DC < oC; DC += 3) aC += LK[lC[DC] >> 2], aC += LK[(3 & lC[DC]) << 4 | lC[DC + 1] >> 4], aC += LK[(15 & lC[DC + 1]) << 2 | lC[DC + 2] >> 6], aC += LK[63 & lC[DC + 2]];
+             return oC % 3 === 2 ? aC = aC.substring(0, aC.length - 1) + "=" : oC % 3 === 1 && (aC = aC.substring(0, aC.length - 2) + "=="), aC
+           }(CC)
+         }
```

#### 317. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5638-L5640` → after: `L8417-L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8417-L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8417-L8421) · [Before (L5638-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5638-L5640)

```diff
-       get view() {
-         var XX, RX;
-         return null !== (XX = null === (RX = this.copy) || void 0 === RX ? void 0 : RX.view) && void 0 !== XX ? XX : null
+       if (CC instanceof DataView) {
+         return {
+           rr_type: CC.constructor.name,
+           args: [kK(CC.buffer, DC, lC), CC.byteOffset, CC.byteLength]
+         }
```

#### 318. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5642-L5656` → after: `L8423-L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8423-L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8423-L8424) · [Before (L5642-L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5642-L5656)

```diff
-       execute(XX, RX) {
-         var CX;
-         null === (CX = this.retired) || void 0 === CX || CX.destroy(), this.retired = null;
-         const fX = SR(RX),
-           aX = XX._transparentBindings,
-           nX = this.wanted && this.pipeline ? this.splitIndex(aX) : -1,
-           AX = XX._colorAttachment,
-           oX = AX.resolveTarget;
-         nX >= 0 && (AX.resolveTarget = void 0, oo(XX, !0));
-         let iX = fX.beginRenderPass(XX._renderPassDescriptor);
-         iX.setBindGroup(0, XX._sceneBG);
-         let LX = this.drawList(iX, RX, XX._opaqueBindings, 0, XX._opaqueBindings.length);
-         if (LX += this.drawList(iX, RX, XX._directBindings, 0, XX._directBindings.length), LX += this.drawList(iX, RX, aX, 0, nX >= 0 ? nX : aX.length), iX.end(), nX < 0) return LX;
-         oo(XX);
-         const cX = XX._renderPassDescriptor.depthStencilAttachment,
+       if (CC instanceof HTMLImageElement) {
+         const DC = CC.constructor.name,
```

#### 319. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5658-L5666` → after: `L8426-L8430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8426-L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8426-L8430) · [Before (L5658-L5666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5658-L5666)

```diff
-             depthLoadOp: dX,
-             stencilLoadOp: hX
-           } = cX,
-           PX = AX.loadOp;
-         AX.resolveTarget = oX;
-         try {
-           this.copyDepth(fX, XX), AX.loadOp = "load", cX.depthLoadOp = "load", hX && (cX.stencilLoadOp = "load"), iX = fX.beginRenderPass(XX._renderPassDescriptor), iX.setBindGroup(0, XX._sceneBG), LX += this.drawList(iX, RX, aX, nX, aX.length), iX.end()
-         } finally {
-           AX.loadOp = PX, cX.depthLoadOp = dX, cX.stencilLoadOp = hX
+             src: lC
+           } = CC;
+         return {
+           rr_type: DC,
+           src: lC
```

#### 320. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5670-L5681` → after: `L8433-L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8433-L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8433-L8436) · [Before (L5670-L5681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5670-L5681)

```diff
-       splitIndex(XX) {
-         for (let RX = 0; RX < XX.length; RX++)
-           if (XX[RX].renderable === this.splitBefore) return RX;
-         return -1
-       }
-       drawList(XX, RX, CX, fX, aX) {
-         let nX = null,
-           AX = 0;
-         for (let oX = fX; oX < aX; oX++) {
-           const fX = CX[oX],
-             aX = fX.renderable.mesh;
-           aX && !1 === aX.visible || (fX.pipeline !== nX && (XX.setPipeline(fX.pipeline), nX = fX.pipeline), AX += fX.draw(XX, RX))
+       if (CC instanceof HTMLCanvasElement) {
+         return {
+           rr_type: "HTMLImageElement",
+           src: CC.toDataURL()
```

#### 321. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5685-L5690` → after: `L8439-L8443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8439-L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8439-L8443) · [Before (L5685-L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5685-L5690)

```diff
-       copyDepth(XX, RX) {
-         var CX, fX;
-         const aX = (null !== (CX = RX._config.depth) && void 0 !== CX ? CX : RX._config.rt)._depthTexture,
-           nX = (null === (fX = this.copy) || void 0 === fX ? void 0 : fX.source) === aX ? this.copy : this.remakeCopy(aX),
-           AX = XX.beginRenderPass(nX.pass);
-         AX.setPipeline(this.pipeline), AX.setBindGroup(0, nX.bindGroup), AX.draw(3), AX.end()
+       if (CC instanceof ImageData) {
+         return {
+           rr_type: CC.constructor.name,
+           args: [kK(CC.data, DC, lC), CC.width, CC.height]
+         }
```

#### 322. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5692-L5732` → after: `L8445-L8449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8445-L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8445-L8449) · [Before (L5692-L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5692-L5732)

```diff
-       remakeCopy(XX) {
-         var RX, CX;
-         this.retired = null !== (RX = null === (CX = this.copy) || void 0 === CX ? void 0 : CX.texture) && void 0 !== RX ? RX : null;
-         const fX = this.device.createTexture({
-             label: "scene-depth",
-             size: [XX.width, XX.height],
-             format: "r32float",
-             usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
-           }),
-           aX = fX.createView(),
-           nX = this.device.createBindGroup({
-             label: "scene-depth-copy",
-             layout: this.pipeline.getBindGroupLayout(0),
-             entries: [{
-               binding: 0,
-               resource: XX.createView({
- ... (25 more removed lines; see GitHub link above)
+       if (rK(CC, DC) || "object" === typeof CC) {
+         return {
+           rr_type: CC.constructor.name,
+           index: hK(CC, DC, lC)
+         }
```

#### 323. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5735` → after: `L8453-L8457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8453-L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8453-L8457) · [Before (L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5735)

```diff
-     const mo = "rgba8unorm";
+     const QK = (CC, DC, lC) => CC.map((CC => kK(CC, DC, lC))),
+       rK = (CC, DC) => {
+         const lC = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((CC => "function" ===  … [truncated]
+         return Boolean(lC.find((lC => CC instanceof DC[lC])))
+       };
```

#### 324. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5737-L5764` → after: `L8459-L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8459-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8459-L8475) · [Before (L5737-L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5737-L5764)

```diff
-     function vo(XX) {
-       return XX ? 15 : 1
-     }
-     class Ko {
-       constructor(XX, RX, CX, fX) {
-         this.device = XX, this.terrain = fX, this.pipeline = null, this.building = !0, this.edge = void 0, this.layout = void 0, this.empty = void 0, this.cameraBuffer = void 0, this.camera = new Float32Array(16), this.targets = null, this.retired = null, this.edge = RX._targetSi … [truncated]
-           label: "sun-shadow-mask-camera",
-           size: 64,
-           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-         }), this.layout = XX.createBindGroupLayout({
-           label: "sun-shadow-mask",
-           entries: [{
-             binding: 0,
-             visibility: GPUShaderStage.FRAGMENT,
-             texture: {
-               sampleType: "unfilterable-float"
- ... (12 more removed lines; see GitHub link above)
+     function yK(CC, DC, lC, oC) {
+       const aC = [];
+       try {
+         const PC = NP(CC.HTMLCanvasElement.prototype, "getContext", (function(CC) {
+           return function(aC) {
+             for (var PC = arguments.length, AC = new Array(PC > 1 ? PC - 1 : 0), KC = 1; KC < PC; KC++) AC[KC - 1] = arguments[KC];
+             if (!vA(this, DC, lC, !0)) {
+               const CC = function(CC) {
+                 return "experimental-webgl" === CC ? "webgl" : CC
+               }(aC);
+               if ("__context" in this || (this.__context = CC), oC && ["webgl", "webgl2"].includes(CC))
+                 if (AC[0] && "object" === typeof AC[0]) {
+                   const CC = AC[0];
+                   CC.preserveDrawingBuffer || (CC.preserveDrawingBuffer = !0)
+                 } else AC.splice(0, 1, {
+                   preserveDrawingBuffer: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5766-L5799` → after: `L8477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8477) · [Before (L5766-L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5766-L5799)

```diff
-           }]
-         });
-         const aX = XX.createBindGroupLayout({
-           label: "sun-shadow-mask-empty",
-           entries: []
-         });
-         this.empty = XX.createBindGroup({
-           label: "sun-shadow-mask-empty",
-           layout: aX,
-           entries: []
-         });
-         const nX = XX.createShaderModule({
-           label: "sun-shadow-mask",
-           code: (AX = this.edge, `${(0,gR.z)()}${of({sunShadow:!0,airShadow:!1},!0,"lit")}\n@group(0) @binding(0) var bloxdSmDepth: texture_2d<f32>;\nstruct BloxdSmCamera {\n\teye: vec3f,\n\ttolerance: f32,\n\tright: vec3f,\n\tdepthScale: f32,\n\tup: vec3f,\n\tdepthBias: f32,\n\t … [truncated]
-         });
-         var AX;
- ... (18 more removed lines; see GitHub link above)
+             return CC.apply(this, [aC, ...AC])
```

#### 326. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5806-L5867` → after: `L8480-L8482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8480-L8482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8480-L8482) · [Before (L5806-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5806-L5867)

```diff
-         const oX = RX._executeWithTransmission;
-         RX._executeWithTransmission = XX => this.execute(RX, CX, (() => oX ? oX(XX) : function(XX, RX) {
-           const CX = SR(RX).beginRenderPass(XX._renderPassDescriptor);
-           CX.setBindGroup(0, XX._sceneBG);
-           let fX = qo(CX, RX, XX._opaqueBindings);
-           return fX += qo(CX, RX, XX._directBindings), fX += qo(CX, RX, XX._transparentBindings), CX.end(), fX
-         }(RX, CX)))
-       }
-       get compiling() {
-         return this.building
-       }
-       get view() {
-         var XX, RX;
-         return null !== (XX = null === (RX = this.targets) || void 0 === RX ? void 0 : RX.maskView) && void 0 !== XX ? XX : null
-       }
-       get maskFormat() {
- ... (46 more removed lines; see GitHub link above)
+         aC.push(PC)
+       } catch {
+         console.error("failed to patch HTMLCanvasElement.prototype.getContext")
```

#### 327. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5869-L5950` → after: `L8484-L8485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8484-L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8484-L8485) · [Before (L5869-L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5869-L5950)

```diff
-       remake(XX, RX) {
-         var CX;
-         this.retired = this.targets;
-         const fX = [RX.width, RX.height],
-           aX = this.device.createTexture({
-             label: "sun-shadow-mask",
-             size: fX,
-             format: this.maskFormat,
-             usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
-           }),
-           nX = this.device.createTexture({
-             label: "sun-shadow-prepass-normals",
-             size: fX,
-             format: mo,
-             usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING
-           }),
- ... (66 more removed lines; see GitHub link above)
+       return () => {
+         aC.forEach((CC => CC()))
```

#### 328. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5954-L5982` → after: `L8489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8489) · [Before (L5954-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5954-L5982)

```diff
-     function qo(XX, RX, CX) {
-       let fX = null,
-         aX = 0;
-       for (const nX of CX) {
-         const CX = nX.renderable.mesh;
-         CX && !1 === CX.visible || (nX.pipeline !== fX && (XX.setPipeline(nX.pipeline), fX = nX.pipeline), aX += nX.draw(XX, RX))
-       }
-       return aX
-     }
-     const Yo = 6e4,
-       Do = {
-         status: "ok"
-       },
-       Io = {
-         status: "skipped"
-       };
- ... (13 more removed lines; see GitHub link above)
+     function iK(CC, DC, lC, oC, aC, PC) {
```

#### 329. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L5984-L6018` → after: `L8491-L8506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8491-L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8491-L8506) · [Before (L5984-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L5984-L6018)

```diff
-         nX = Promise.all(Array.from(new Set(XX.materials), (async CX => {
-           aX.push(await async function(XX, RX, CX, fX) {
-             const aX = {
-               lighting: XX.lighting,
-               dirLightCount: Math.min(XX.dirLightCount, 4),
-               VG: XX.runtime
-             };
-             try {
-               const nX = RX.material(fX);
-               return nX && xf(RX.programKey(nX, !1, aX)) ? (await nX.ready, XX.isCancelled() ? Do : nX.bindGroupLayout ? await async function(XX, RX, CX, fX) {
-                 const {
-                   device: aX
-                 } = XX;
-                 let nX, AX;
-                 aX.pushErrorScope("validation");
-                 try {
- ... (19 more removed lines; see GitHub link above)
+         KC = Object.getOwnPropertyNames(CC);
+       for (const LC of KC)
+         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(LC)) try {
+           if ("function" !== typeof CC[LC]) continue;
+           const KC = NP(CC, LC, (function(CC) {
+             return function() {
+               for (var AC = arguments.length, KC = new Array(AC), vC = 0; vC < AC; vC++) KC[vC] = arguments[vC];
+               const bC = CC.apply(this, KC);
+               if (hK(bC, PC, this), "tagName" in this.canvas && !vA(this.canvas, oC, aC, !0)) {
+                 const CC = QK(KC, PC, this),
+                   oC = {
+                     type: DC,
+                     property: LC,
+                     args: CC
+                   };
+                 lC(this.canvas, oC)
```

#### 330. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6035-L6039` → after: `L8511-L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8511-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8511-L8520) · [Before (L6035-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6035-L6039)

```diff
-           return {
-             signal: nX,
-             lost: () => aX,
-             dispose: () => {
-               clearTimeout(CX), clearInterval(fX)
+           AC.push(KC)
+         } catch {
+           const oC = aA(CC, LC, {
+             set(CC) {
+               lC(this.canvas, {
+                 type: DC,
+                 property: LC,
+                 args: [CC],
+                 setter: !0
+               })
```

#### 331. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6041-L6127` → after: `L8522-L8525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8522-L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8522-L8525) · [Before (L6041-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6041-L6127)

```diff
-           }
-         }(RX.device, XX);
-       let oX;
-       try {
-         oX = await Promise.race([nX.then((() => "done")), AX.signal])
-       } finally {
-         AX.dispose()
-       }
-       if ("MX" === oX || CX()) return {
-         status: "MX"
-       };
-       const iX = aX.find((XX => "failed" === XX.status));
-       return iX && "lost" !== oX && !AX.lost() && await new Promise((XX => {
-         setTimeout(XX, 0)
-       })), "lost" === oX || AX.lost() ? (console.warn("Shader pack: skipped the compile check, as the GPU device was lost"), {
-         status: "skipped"
- ... (71 more removed lines; see GitHub link above)
+           });
+           AC.push(oC)
+         }
+       return AC
```

#### 332. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6130-L6131` → after: `L8532-L8548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8532-L8548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8532-L8548) · [Before (L6130-L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6130-L6131)

```diff
-     function Ri(XX, RX) {
-       return XX.group - RX.group || XX.nearest - RX.nearest
+     function EK(CC) {
+       let DC;
+       try {
+         if (DC = RK && (self.URL || self.webkitURL).createObjectURL(RK), !DC) throw "";
+         const lC = new Worker(DC, {
+           name: null == CC ? void 0 : CC.name
+         });
+         return lC.addEventListener("error", (() => {
+           (self.URL || self.webkitURL).revokeObjectURL(DC)
+         })), lC
+       } catch (lC) {
+         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(XK), {
+           name: null == CC ? void 0 : CC.name
+         })
+       } finally {
+         DC && (self.URL || self.webkitURL).revokeObjectURL(DC)
+ ... (1 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6134-L6141` → after: `L8551-L8567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8551-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8551-L8567) · [Before (L6134-L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6134-L6141)

```diff
-       constructor(XX, RX) {
-         this.device = XX, this.kS = RX, this.data = new Float32Array(2048), this.words = new Uint32Array(this.data.buffer), this.buffer = void 0, this.free = [], this.next = 0, this.dirtyMin = 1 / 0, this.dirtyMax = -1, this.buffer = this.createBuffer()
-       }
-       createBuffer() {
-         return this.device.createBuffer({
-           label: "terrain-chunk-slots",
-           size: this.data.byteLength,
-           usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
+       constructor(CC) {
+         PC(this, "pendingCanvasMutations", new Map), PC(this, "rafStamps", {
+           latestId: 0,
+           invokeId: null
+         }), PC(this, "mirror"), PC(this, "mutationCb"), PC(this, "resetObservers"), PC(this, "frozen", !1), PC(this, "locked", !1), PC(this, "processMutation", ((CC, DC) => {
+           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(CC) || this.pendingCanvasMutations.set(CC, []), this.pendingCanvasMutatio … [truncated]
+         }));
+         const {
+           sampling: DC = "all",
+           win: lC,
+           blockClass: oC,
+           blockSelector: aC,
+           recordCanvas: AC,
+           dataURLOptions: KC
+         } = CC;
+         this.mutationCb = CC.mutationCb, this.mirror = CC.mirror, AC && "all" === DC && this.initCanvasMutationObserver(lC, oC, aC), AC && "number" === typeof DC && this.initCanvasFPSObserver(DC, lC, oC, aC, {
+ ... (1 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6144-L6158` → after: `L8570-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8570-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8570-L8571) · [Before (L6144-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6144-L6158)

```diff
-       allocate() {
-         var XX;
-         const RX = null !== (XX = this.free.pop()) && void 0 !== XX ? XX : this.next++;
-         if (8 * RX >= this.data.length) {
-           const XX = new Float32Array(2 * this.data.length);
-           XX.set(this.data), this.data = XX, this.words = new Uint32Array(XX.buffer), this.buffer.destroy(), this.buffer = this.createBuffer(), this.markDirty(0, this.next - 1), this.kS()
-         }
-         return RX
-       }
-       release(XX) {
-         this.free.push(XX)
-       }
-       set(XX, RX, CX, fX, aX) {
-         const nX = 8 * XX + If;
-         this.data[nX] = RX, this.data[nX + 1] = CX, this.data[nX + 2] = fX, this.setVisibility(XX, aX)
+       reset() {
+         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
```

#### 335. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6160-L6161` → after: `L8573-L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8573-L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8573-L8574) · [Before (L6160-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6160-L6161)

```diff
-       setVisibility(XX, RX) {
-         this.data[8 * XX + wf] = RX, this.markDirty(XX, XX)
+       freeze() {
+         this.frozen = !0
```

#### 336. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6163-L6165` → after: `L8576-L8577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8576-L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8576-L8577) · [Before (L6163-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6163-L6165)

```diff
-       setFaces(XX, RX, CX) {
-         const fX = 8 * XX;
-         this.words[fX + Hf] = RX, this.words[fX + sf] = CX, this.markDirty(XX, XX)
+       unfreeze() {
+         this.frozen = !1
```

#### 337. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6167-L6168` → after: `L8579-L8580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8579-L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8579-L8580) · [Before (L6167-L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6167-L6168)

```diff
-       markDirty(XX, RX) {
-         this.dirtyMin = Math.min(this.dirtyMin, XX), this.dirtyMax = Math.max(this.dirtyMax, RX)
+       lock() {
+         this.locked = !0
```

#### 338. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6170-L6172` → after: `L8582-L8583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8582-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8582-L8583) · [Before (L6170-L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6170-L6172)

```diff
-       flush() {
-         if (this.dirtyMax < this.dirtyMin) return;
-         this.device.queue.writeBuffer(this.buffer, 8 * this.dirtyMin * 4, this.data, 8 * this.dirtyMin, 8 * (this.dirtyMax - this.dirtyMin + 1)), this.dirtyMin = 1 / 0, this.dirtyMax = -1
+       unlock() {
+         this.locked = !1
```

#### 339. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6174-L6260` → after: `L8585-L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8585-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8585-L8637) · [Before (L6174-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6174-L6260)

```diff
-     }
-     const fi = Df,
-       ai = !0;
-     const ni = {
-         arrayStride: 4,
-         stepMode: "vertex",
-         attributes: [{
-           shaderLocation: fi.packedLight,
-           offset: 0,
-           format: "float32"
-         }]
-       },
-       Ai = {
-         srcFactor: "src-alpha",
-         dstFactor: "one-minus-src-alpha",
-         operation: "add"
- ... (71 more removed lines; see GitHub link above)
+       initCanvasFPSObserver(CC, DC, lC, oC, aC) {
+         const PC = yK(DC, lC, oC, !0),
+           AC = new Map,
+           KC = new EK;
+         KC.onmessage = CC => {
+           const {
+             id: DC
+           } = CC.data;
+           if (AC.set(DC, !1), !("base64" in CC.data)) return;
+           const {
+             base64: lC,
+             type: oC,
+             width: aC,
+             height: PC
+           } = CC.data;
+           this.mutationCb({
+ ... (37 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6262-L6265` → after: `L8639-L8686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8639-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8639-L8686) · [Before (L6262-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6262-L6265)

```diff
-           }, {
-             binding: 1,
-             resource: {
-               buffer: this.slots.buffer
+             const oC = await createImageBitmap(CC);
+             KC.postMessage({
+               id: lC,
+               bitmap: oC,
+               width: CC.width,
+               height: CC.height,
+               dataURLOptions: aC.dataURLOptions
+             }, [oC])
+           }))), vC = requestAnimationFrame(cC)
+         };
+         vC = requestAnimationFrame(cC), this.resetObservers = () => {
+           PC(), cancelAnimationFrame(vC)
+         }
+       }
+       initCanvasMutationObserver(CC, DC, lC) {
+         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
+ ... (32 more added lines; see GitHub link above)
```

#### 341. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6267-L6270` → after: `L8688-L8689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8688-L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L8688-L8689) · [Before (L6267-L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6267-L6270)

```diff
-           }, {
-             binding: 2,
-             resource: {
-               buffer: null !== XX && void 0 !== XX ? XX : this.slots.buffer
+             return () => {
+               aC.forEach((CC => CC()))
```
