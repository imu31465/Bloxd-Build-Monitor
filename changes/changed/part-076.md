# Changed — Bundle Modifications Report (Part 076 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `76 / 85` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 075](part-075.md) · [Part 077 →](part-077.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1083 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5437-L5438` → after: `L5434-L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5434-L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5434-L5435) · [Before (L5437-L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5437-L5438)

```diff
-       let qL = hQ[IS[146]][IS[166]];
-       const uL = () => eL !== hQ[IS[146]][IS[166]] ? eL : qL;
+       let dJ = kR[qS[148]][qS[163]];
+       const KJ = () => iJ !== kR[qS[148]][qS[163]] ? iJ : dJ;
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5445` → after: `L5442-L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5442-L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5442-L5443) · [Before (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5445)

```diff
-         checkEvent: bb => {
+         checkEvent: (...PP) => {
+           PP[qS[0]] = qS[4];
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5448-L5449` → after: `L5446-L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5446-L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5446-L5447) · [Before (L5448-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5448-L5449)

```diff
-             if (typeof Lb === IS[104] + IS[105] && !(bb instanceof Lb) && !(0, vV.E)(bb)) return eL = hQ[IS[146]].NotEvent, IS[1];
-             if (bb.isTrusted === IS[37]) return IS[1];
+             if (typeof JP === qS[103] + qS[104] && !(PP[qS[1]] instanceof JP) && !(0, Ps.I)(PP[qS[1]])) return iJ = kR[qS[148]].NotEvent, qS[1];
+             if (PP[qS[1]].isTrusted === qS[5]) return qS[1];
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5451-L5452` → after: `L5449-L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5449-L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5449-L5450) · [Before (L5451-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5451-L5452)

```diff
-             for (const Yb in bb) Qb++;
-             return Qb < IS[47] ? (eL = hQ[IS[146]]["FewPropertie" + IS[9]], IS[1]) : pL()
+             for (const AP in PP[qS[1]]) RP++;
+             return RP < qS[43] ? (iJ = kR[qS[148]]["FewPropertie" + qS[91]], qS[1]) : mJ()
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5465` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5463) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5465)

```diff
-           OS(bb[IS[0]] = IS[3], bb[IS[4]] = IS[7]);
+           dS(PP[qS[0]] = qS[3], PP[qS[75]] = qS[6]);
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5467` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5465) · [Before (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5467)

```diff
-             bb[IS[4]] = bb[IS[2]]()
+             PP[qS[75]] = PP[qS[4]]()
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5469` → after: `L5467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5467) · [Before (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5469)

```diff
-           BL[tL++] = [bb[IS[1]], () => !Lb || bb[IS[2]]() !== bb[IS[4]]]
+           FJ[qJ++] = [PP[qS[1]], () => !JP || PP[qS[4]]() !== PP[qS[75]]]
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5471` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5469) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5471)

```diff
-         pF: (...bb) => {
+         cg: (...PP) => {
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5475-L5477` → after: `L5473-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5473-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5473-L5475) · [Before (L5475-L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5475-L5477)

```diff
-             if (OS(bb[IS[0]] = IS[2], bb[IS[2]] = IS[7], bb[-IS[168]] = IS[7]), Qb !== IS[8]) {
-               const Lb = zb(Qb.VA),
-                 Yb = "v3" === Lb ? IS[5] : "v5" === Lb ? IS[15] : "v6" === Lb ? IS[14] : IS[3];
+             if (dS(PP[qS[0]] = qS[4], PP[-qS[165]] = qS[6], PP[qS[166]] = qS[6]), RP !== qS[7]) {
+               const JP = TP(RP.rS),
+                 AP = "v3" === JP ? qS[2] : "v5" === JP ? qS[24] : "v6" === JP ? qS[46] : qS[3];
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5479-L5480` → after: `L5477-L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5477-L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5477-L5478) · [Before (L5479-L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5479-L5480)

```diff
-               const Vb = zb(Qb["inbuil" + IS[171] + IS[172]]);
-               typeof Vb === IS[160] && Vb >= IS[1] && Vb <= IS[167] && (Vb | IS[1]) === Vb && (WL = Vb), OS(bb[IS[2]] = zb(Qb.reflectApplyHit), bb[-IS[168]] = zb(Qb.definerHit))
+               const fP = TP(RP["inbuil" + qS[169] + qS[170]]);
+               typeof fP === qS[158] && fP >= qS[1] && fP <= qS[164] && (fP | qS[1]) === fP && (CJ = fP), dS(PP[-qS[165]] = TP(RP.reflectApplyHit), PP[qS[166]] = TP(RP.definerHit))
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5482` → after: `L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5480) · [Before (L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5482)

```diff
-             const Lb = bb[IS[1]] ? IS[62] : "11" === bb[-IS[168]] ? IS[167] : "13" === bb[-IS[168]] ? IS[169] : bb[IS[2]] !== IS[7] && bb[IS[2]] !== IS[8] ? IS[3] : "10" === bb[-IS[168]] ? IS[47] : "12" === bb[-IS[168]] ? IS[51] : IS[1];
+             const JP = PP[qS[1]] ? qS[60] : "11" === PP[qS[166]] ? qS[164] : "13" === PP[qS[166]] ? qS[167] : PP[-qS[165]] !== qS[6] && PP[-qS[165]] !== qS[7] ? qS[3] : "10" === PP[qS[166]] ? qS[43] : "12" === PP[qS[166]] ? qS[47] : qS[1];
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5484-L5485` → after: `L5482-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5482-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5482-L5483) · [Before (L5484-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5484-L5485)

```diff
-           })(Lb), cL++ % 10 === IS[1] && (gL(), gS((() => !PS(Vb[Hb][IS[161]][IS[161]](), Ab))) && (qL = qL === hQ[IS[146]][IS[170]] ? hQ[IS[146]][IS[170]] : hQ[IS[146]].Fr), gS((() => !PS(Vb[Hb][IS[161]](), Ab))) && (qL = hQ[IS[146]][IS[170]])), {
-             flags: Lb ? hQ[IS[147]].Butto : IS[1],
+           })(JP), BJ++ % 10 === qS[1] && (aJ(), OS((() => !mS(fP[sP][qS[159]][qS[159]](), IP))) && (dJ = dJ === kR[qS[148]][qS[168]] ? kR[qS[148]][qS[168]] : kR[qS[148]].Fr), OS((() => !mS(fP[sP][qS[159]](), IP))) && (dJ = kR[qS[148]][qS[168]])), {
+             flags: JP ? kR[qS[29]].Butto : qS[1],
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5487-L5490` → after: `L5485-L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5485-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5485-L5488) · [Before (L5487-L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5487-L5490)

```diff
-               [hQ[IS[165]].PhysicsVersion, yL],
-               [hQ[IS[165]]["Inbuil" + IS[171] + IS[172]], WL],
-               [hQ[IS[165]]["AltCom" + IS[173]], DL],
-               [hQ[IS[165]]["ProbeUsedPro" + IS[174]], uL()]
+               [kR[qS[55]].PhysicsVersion, QJ],
+               [kR[qS[55]]["Inbuil" + qS[169] + qS[170]], CJ],
+               [kR[qS[55]]["AltCom" + qS[171]], MJ],
+               [kR[qS[55]]["ProbeUsedPro" + qS[172]], KJ()]
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5497` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5495) · [Before (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5497)

```diff
-     (0, MQ.n)(OH.E);
+     (0, OR.n)(ds.G);
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5499` → after: `L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5497) · [Before (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5499)

```diff
-       tS = dQ.c,
+       QS = uR.d,
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5588` → after: `L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5586) · [Before (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5588)

```diff
-         if (this.stopped) return oQ.b;
+         if (this.stopped) return rR.d;
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5618` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5616) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5618)

```diff
-               Vb = jQ(Yb > 0 ? Lb / Yb : Lb > 0 ? fb.volume : 0),
+               fP = XR(AP > 0 ? JP / AP : JP > 0 ? lP.volume : 0),
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5649` → after: `L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5647) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5649)

```diff
-     }((0, YQ.e)(), !0);
+     }((0, AR.b)(), !0);
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5652` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5650) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5652)

```diff
-         client: String(pL.e)
+         client: String(mJ.c)
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5698` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5696) · [Before (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5698)

```diff
-           return 0 === Hb.size ? Lb : Lb.catch((() => Sb(bb, "join")))
+           return 0 === sP.size ? JP : JP.catch((() => SP(PP, "join")))
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5705` → after: `L5703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5703) · [Before (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5705)

```diff
-       markLoaded: Gb.v
+       markLoaded: yP.l
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5738` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5736) · [Before (L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5738)

```diff
-           console.error(`${BS} a startup listener threw`, Lb)
+           console.error(`${KS} a startup listener threw`, JP)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5781` → after: `L5779-L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5779-L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5779-L5788) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5781)

```diff
-     let of = 0, jf = 0, If = 0, Ef = null, Of = null, Bf = null, hf = null, tf = -1 / 0, Cf = -1 / 0, qf = null;
+     let cl = 0,
+       Fl = 0,
+       kl = 0,
+       ql = null,
+       el = null,
+       dl = null,
+       Kl = null,
+       Bl = -1 / 0,
+       Ql = -1 / 0,
+       Cl = null;
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5797` → after: `L5804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5804) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5797)

```diff
-       bm = bb => (bb[0] !== QS.b.Board && bb[0] !== QS.b.Leaderboard || (df = !0), [0, 0]),
+       Aw = PP => (PP[0] !== GS.e.Board && PP[0] !== GS.e.Leaderboard || (Rw = !0), [0, 0]),
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5813` → after: `L5820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5820) · [Before (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5813)

```diff
-       console.warn(`${BS} chunk cancels from the server this session: ${bb}`)
+       console.warn(`${KS} chunk cancels from the server this session: ${PP}`)
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5837` → after: `L5844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5844) · [Before (L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5837)

```diff
-         if (null !== Qb && Qb !== this.join && (this.join = Qb, this.marked = 0), null === this.join || (null === Yb ? !Vb : Yb !== this.join)) return 0;
+         if (null !== RP && RP !== this.join && (this.join = RP, this.marked = 0), null === this.join || (null === AP ? !fP : AP !== this.join)) return 0;
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5846` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5853) · [Before (L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5846)

```diff
-     const zm = new BY.b(new QY.c);
+     const Yw = new FA.e(new RA.c);
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5862` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5869) · [Before (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5862)

```diff
-           const Lb = tQ.U.PlayerBound | tQ.V.PlayerChunk;
+           const JP = qR.V.PlayerBound | qR.X.PlayerChunk;
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5871` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5878) · [Before (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5871)

```diff
-         this.YF = bb, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.zA = !1
+         this.lg = PP, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5880` → after: `L5887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5887) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5880)

```diff
-         (0, AQ.e)(bb) && (this.lossPending = !1);
+         (0, IR.c)(PP) && (this.lossPending = !1);
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5882` → after: `L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5889) · [Before (L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5882)

```diff
-         this.lastFrameMs = Qb, this.lossPending && Lb && (0, AQ.j)(bb) ? (null === this.undrawnSinceMs || Yb > 1e3) && (this.undrawnSinceMs = Qb) : this.undrawnSinceMs = null, this.show(this.zA || null !== this.undrawnSinceMs && Qb - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = RP, this.lossPending && JP && (0, IR.k)(PP) ? (null === this.undrawnSinceMs || AP > 1e3) && (this.undrawnSinceMs = RP) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && RP - this.undrawnSinceMs >= 2e3)
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5885` → after: `L5892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5892) · [Before (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5885)

```diff
-         this.zA = bb, this.show(bb || this.shown)
+         this.held = PP, this.show(PP || this.shown)
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5888` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5895) · [Before (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5888)

```diff
-         this.zA = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5891` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5898) · [Before (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5891)

```diff
-         bb !== this.shown && (this.shown = bb, this.YF(bb))
+         PP !== this.shown && (this.shown = PP, this.lg(PP))
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5894` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5901) · [Before (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5894)

```diff
-       fb.i.YF(Gb.r, bb)
+       lP.m.lg(yP.k, PP)
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5899-L5900` → after: `L5906-L5907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5906-L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5906-L5907) · [Before (L5899-L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5899-L5900)

```diff
-           let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zQ.k;
-           this.YF = bb, this.hidden = Lb, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TR.i;
+           this.lg = PP, this.hidden = JP, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5915` → after: `L5922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5922) · [Before (L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5915)

```diff
-           bb !== this.stuck && (this.stuck = bb, this.YF(bb))
+           PP !== this.stuck && (this.stuck = PP, this.lg(PP))
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5918` → after: `L5925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5925) · [Before (L5918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5918)

```diff
-         fb.i.YF(Gb.h, bb)
+         lP.m.lg(yP.f, PP)
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5923` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5930) · [Before (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5923)

```diff
-           this.FF = bb, this.now = Lb, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.xg = PP, this.now = JP, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5933` → after: `L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5940) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5933)

```diff
-           (0, AQ.j)(bb) && Lb && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, IR.k)(PP) && JP && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5940` → after: `L5947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5947) · [Before (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5940)

```diff
-           return null !== Lb && bb - Lb.atMs < 3e4 ? Lb : null
+           return null !== JP && PP - JP.atMs < 3e4 ? JP : null
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5950` → after: `L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5957) · [Before (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5950)

```diff
-               firstLostAtMs: null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.firstLostAtMs) && void 0 !== Lb ? Lb : bb.lostAtMs,
+               firstLostAtMs: null !== (JP = null === AP || void 0 === AP ? void 0 : AP.firstLostAtMs) && void 0 !== JP ? JP : PP.lostAtMs,
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5954` → after: `L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5961) · [Before (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5954)

```diff
-             this.FF(`webgl_restored_${Vb}_${bb.delay}`, `WebGL2 context restored (${Vb}, wasm)`)
+             this.xg(`webgl_restored_${fP}_${PP.delay}`, `WebGL2 context restored (${fP}, wasm)`)
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5962` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5969) · [Before (L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5962)

```diff
-               Yb = null === Qb ? bb.delay : (0, FQ.m)(this.now() - Qb.firstLostAtMs),
+               AP = null === RP ? PP.delay : (0, gR.h)(this.now() - RP.firstLostAtMs),
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5964` → after: `L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5971) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5964)

```diff
-             this.FF(`webgl_rejoin_${Vb}_${Yb}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.xg(`webgl_rejoin_${fP}_${AP}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5972` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5979) · [Before (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5972)

```diff
-             delay: (0, FQ.m)(this.now() - bb),
+             delay: (0, gR.h)(this.now() - PP),
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5980` → after: `L5987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5987) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5980)

```diff
-           this.deps = bb, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = PP, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6015` → after: `L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6022) · [Before (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6015)

```diff
-             Yb = () => this.lastLostAtMs + SQ.e + 5e3,
+             AP = () => this.lastLostAtMs + SR.b + 5e3,
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6033` → after: `L6040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6040) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6033)

```diff
-           const Lb = (0, wQ.i)(this.storage);
+           const JP = (0, jR.e)(this.storage);
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6051-L6052` → after: `L6058-L6059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6058-L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6058-L6059) · [Before (L6051-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6051-L6052)

```diff
-             } = (0, wQ.m)(bb, Lb - Qb);
-             this.deps.FF(Yb, Vb)
+             } = (0, jR.i)(PP, JP - RP);
+             this.deps.xg(AP, fP)
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6056` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6063) · [Before (L6056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6056)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(wQ.e)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(jR.d)
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6059` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6066) · [Before (L6059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6059)

```diff
-           this.storage.setItem(wQ.e, bb)
+           this.storage.setItem(jR.d, PP)
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6062-L6063` → after: `L6069-L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6069-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6069-L6070) · [Before (L6062-L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6062-L6063)

```diff
-         FF: NY.reportRenderRecovery,
-         probe: () => GQ("rust_webgl1" === (0, OH.E)()),
+         xg: ZA.reportRenderRecovery,
+         probe: () => yR("rust_webgl1" === (0, ds.G)()),
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6084` → after: `L6091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6091) · [Before (L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6084)

```diff
-       return bb === Lb ? Yb : {
+       return PP === JP ? AP : {
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6093` → after: `L6100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6100) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6093)

```diff
-       return Ar ??= Promise.all([Qb.e(180), Qb.e(100), Qb.e(245), Qb.e(273), Qb.e(104), Qb.e(269), Qb.e(164), Qb.e(103), Qb.e(165), Qb.e(244), Qb.e(55), Qb.e(307), Qb.e(80)]).then((() => Qb(56735))).then((bb => (mr = bb, Object.assign(globalThis, {
+       return zG ??= Promise.all([RP.e(181), RP.e(101), RP.e(246), RP.e(274), RP.e(105), RP.e(270), RP.e(165), RP.e(104), RP.e(166), RP.e(245), RP.e(55), RP.e(308), RP.e(81)]).then((() => RP(57179))).then((PP => (yG = PP, Object.assign(globalThis, {
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6101` → after: `L6108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6108) · [Before (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6101)

```diff
-       return fr ??= Qb.e(78).then((() => Qb(58173))).catch((bb => {
+       return vG ??= RP.e(79).then((() => RP(58603))).catch((PP => {
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6127-L6128` → after: `L6134-L6135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6134-L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6134-L6135) · [Before (L6127-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6127-L6128)

```diff
-       rr || (rr = !0, pH.f.setHost(new cm), (0, PY.o)(), gH.f.setFollower(YF), Object.assign(globalThis, {
-         bloxdPreviews: pH.f
+       jG || (jG = !0, Ns.e.setHost(new Uw), (0, hA.m)(), Os.d.setFollower(Sg), Object.assign(globalThis, {
+         bloxdPreviews: Ns.e
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6141` → after: `L6148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6148) · [Before (L6141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6141)

```diff
-       Sr = !0, Em = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Om = !Em, console.info(`${BS} starting`), Hr || (Hr = !0, (0, Gb.pb)(new JQ(iA, gA, Cm)), (0, wb.p)(new eQ), (0, Gb.mb)(new KQ((() => performance.now() - bf))), (0, Gb.gb)() … [truncated]
+       gG = !0, qw = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), ew = !qw, console.info(`${KS} starting`), IG || (IG = !0, (0, yP.ab)(new YR(ZI, WI, Qw)), (0, jP.o)(new iR), (0, yP._)(new WR((() => performance.now() - sl))), (0, yP.Q)()), … [truncated]
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6144` → after: `L6151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6151) · [Before (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6144)

```diff
-         Lb = jS("8s2qj58942p", (() => {
+         JP = kS("bpck7n1kju7", (() => {
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6146-L6147` → after: `L6153-L6154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6153-L6154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6153-L6154) · [Before (L6146-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6146-L6147)

```diff
-           return null !== (bb = null === (Lb = Pr) || void 0 === Lb ? void 0 : Lb.ws) && void 0 !== bb ? bb : null
-         }), bb, "nozyjtewvr")
+           return null !== (PP = null === (JP = mG) || void 0 === JP ? void 0 : JP.ws) && void 0 !== PP ? PP : null
+         }), PP, "eultvdprzs")
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6149` → after: `L6156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6156) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6149)

```diff
-         console.error(`${BS} probes`, Vb)
+         console.error(`${KS} probes`, fP)
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6152` → after: `L6159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6159) · [Before (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6152)

```diff
-         const bb = (0, UV.n)(),
+         const PP = (0, Vf.k)(),
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6166` → after: `L6173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6173) · [Before (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6166)

```diff
-             lobby: null !== (Lb = Qb.get("lobby")) && void 0 !== Lb ? Lb : null
+             lobby: null !== (JP = RP.get("lobby")) && void 0 !== JP ? JP : null
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6169` → after: `L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6176) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6169)

```diff
-         if (bb) return (0, ML.l)(bb.game) && HF().request(), void nm(bb.game, bb.lobby);
+         if (PP) return (0, OJ.o)(PP.game) && lg().request(), void PI(PP.game, PP.lobby);
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6175` → after: `L6182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6182) · [Before (L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6175)

```diff
-               await (0, yb.g)(bb), zf = MA(new WebSocket(Lb)), null !== zf && JH.c.setGame(null), Um()
+               await (0, QP.i)(PP), il = oI(new WebSocket(JP)), null !== il && rs.e.setGame(null), Ew()
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6177` → after: `L6184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6184) · [Before (L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6177)

```diff
-               console.error(`${BS} ?ws=${Lb} did not attach`, Vb)
+               console.error(`${KS} ?ws=${JP} did not attach`, fP)
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6184-L6185` → after: `L6191-L6192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6191-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6191-L6192) · [Before (L6184-L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6184-L6185)

```diff
-         const Ab = (0, OH.U)();
-         let wb = await (0, OH.L)();
+         const IP = (0, ds.Z)();
+         let jP = await (0, ds.Q)();
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6188` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6195) · [Before (L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6188)

```diff
-             return !(0, uL.t)((0, uL.v)(), nA, bb, uL.d) && (0, uL.q)(nA, bb, uL.d)
+             return !(0, KJ.w)((0, KJ.x)(), uI, PP, KJ.c) && (0, KJ.s)(uI, PP, KJ.c)
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6197` → after: `L6204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6204) · [Before (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6197)

```diff
-               console.warn(`${BS} ${Qb}: waiting for a WebGL context`);
+               console.warn(`${KS} ${RP}: waiting for a WebGL context`);
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6200` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6207) · [Before (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6200)

```diff
-                   sleep: (bb, Lb) => (0, dL.e)(bb, Lb).catch((() => {})),
+                   sleep: (PP, JP) => (0, uJ.b)(PP, JP).catch((() => {})),
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6202` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6209) · [Before (L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6202)

```diff
-                     const bb = await (0, OH.W)();
+                     const PP = await (0, ds.ab)();
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6204` → after: `L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6211) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6204)

```diff
-                       wX: bb
+                       pv: PP
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6208` → after: `L6215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6215) · [Before (L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6208)

```diff
-                     const Qb = (0, zL.f)("blockedAfterLoss" === Lb ? "graphicsLost" : "noContext");
+                     const RP = (0, TJ.m)("blockedAfterLoss" === JP ? "graphicsLost" : "noContext");
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6222` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6229) · [Before (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6222)

```diff
-                   detail: `${Qb}; ${bb}`,
+                   detail: `${RP}; ${PP}`,
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6229` → after: `L6236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6236) · [Before (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6229)

```diff
-                 } : ((0, FL.e)("/"), null)
+                 } : ((0, gJ.d)("/"), null)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6232` → after: `L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6239) · [Before (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6232)

```diff
-                 wX: rb
+                 pv: GP
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6234` → after: `L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6241) · [Before (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6234)

```diff
-               if (!(0, dQ.k)(rb)) {
+               if (!(0, uR.l)(GP)) {
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6236` → after: `L6243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6243) · [Before (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6236)

```diff
-                 const bb = null !== (fb = null === rb || void 0 === rb ? void 0 : rb.backend) && void 0 !== fb ? fb : "none";
+                 const PP = null !== (lP = null === GP || void 0 === GP ? void 0 : GP.backend) && void 0 !== lP ? lP : "none";
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6247` → after: `L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6254) · [Before (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6247)

```diff
-                 }), null !== rb && (0, OH.Q)(rb.backend)
+                 }), null !== GP && (0, ds.Y)(GP.backend)
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6256` → after: `L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6263) · [Before (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6256)

```diff
-           wb = Lb.wX
+           jP = JP.pv
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6259` → after: `L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6266) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6259)

```diff
-           const Qb = (0, dQ.k)(bb) ? vA(bb, Lb) : null;
+           const RP = (0, uR.l)(PP) ? Pg(PP, JP) : null;
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6261` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6268) · [Before (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6261)

```diff
-           console.warn(`${BS} ${Qb.detail}: picking again in ${UA} ms`), await new Promise((bb => {
+           console.warn(`${KS} ${RP.detail}: picking again in ${VI} ms`), await new Promise((PP => {
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6264-L6265` → after: `L6271-L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6271-L6272) · [Before (L6264-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6264-L6265)

```diff
-           const Yb = await (0, OH.W)();
-           if (!(0, dQ.k)(Yb)) {
+           const AP = await (0, ds.ab)();
+           if (!(0, uR.l)(AP)) {
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6269-L6270` → after: `L6276-L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6276-L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6276-L6277) · [Before (L6269-L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6269-L6270)

```diff
-               backend: null !== (Vb = null === Yb || void 0 === Yb ? void 0 : Yb.backend) && void 0 !== Vb ? Vb : "none"
-             }), null !== Yb && (0, OH.Q)(Yb.backend)
+               backend: null !== (fP = null === AP || void 0 === AP ? void 0 : AP.backend) && void 0 !== fP ? fP : "none"
+             }), null !== AP && (0, ds.Y)(AP.backend)
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6274` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6281) · [Before (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6274)

```diff
-         if ((0, NY.setCrashBackend)((0, dQ.k)(Xb) ? "unsupported" : null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.backend) && void 0 !== Lb ? Lb : "none"), (0, dQ.k)(Xb)) return function(bb) {
+         if ((0, ZA.setCrashBackend)((0, uR.l)(vP) ? "unsupported" : null !== (JP = null === vP || void 0 === vP ? void 0 : vP.backend) && void 0 !== JP ? JP : "none"), (0, uR.l)(vP)) return function(PP) {
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6281` → after: `L6288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6288) · [Before (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6281)

```diff
-           if (Vb && (0, qL.q)()) return (0, NY.reportNoBackendRetry)("reload", Lb, Qb, Yb), void RA(`${Qb}, again after ${UA} ms`);
+           if (fP && (0, dJ.n)()) return (0, ZA.reportNoBackendRetry)("reload", JP, RP, AP), void Jg(`${RP}, again after ${VI} ms`);
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6284` → after: `L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6291) · [Before (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6284)

```diff
-             afterReload: String(qL.C)
+             afterReload: String(dJ.y)
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6287` → after: `L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6294) · [Before (L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6287)

```diff
-         if ((0, vY.p)("render")) try {
+         if ((0, EA.h)("render")) try {
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6290` → after: `L6297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6297) · [Before (L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6290)

```diff
-           } = await Promise.all([Qb.e(100), Qb.e(63)]).then((() => Qb(6638)));
+           } = await Promise.all([RP.e(101), RP.e(63)]).then((() => RP(6671)));
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6295` → after: `L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6302) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6295)

```diff
-         if ((0, vY.p)("renderlite")) try {
+         if ((0, EA.h)("renderlite")) try {
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6298` → after: `L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6305) · [Before (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6298)

```diff
-           } = await Promise.all([Qb.e(340), Qb.e(64)]).then((() => Qb(58189)));
+           } = await Promise.all([RP.e(342), RP.e(64)]).then((() => RP(58618)));
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6303` → after: `L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6310) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6303)

```diff
-         if ((0, vY.p)("stall")) try {
+         if ((0, EA.h)("stall")) try {
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6306` → after: `L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6313) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6306)

```diff
-           } = await Qb.e(73).then((() => Qb(58196)));
+           } = await RP.e(73).then((() => RP(58623)));
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6311` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6318) · [Before (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6311)

```diff
-         if ((0, vY.p)("spawn")) try {
+         if ((0, EA.h)("spawn")) try {
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6314` → after: `L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6321) · [Before (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6314)

```diff
-           } = await Qb.e(72).then((() => Qb(57368)));
+           } = await RP.e(72).then((() => RP(57792)));
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6317` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6324) · [Before (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6317)

```diff
-               const Lb = (0, yb.e)();
+               const JP = (0, QP.h)();
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6322` → after: `L6329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6329) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6322)

```diff
-               return null !== (Yb = null === (Vb = (0, yb.e)()) || void 0 === Vb ? void 0 : Vb.chunks.isLoaded(bb, Lb, Qb)) && void 0 !== Yb && Yb
+               return null !== (AP = null === (fP = (0, QP.h)()) || void 0 === fP ? void 0 : fP.chunks.isLoaded(PP, JP, RP)) && void 0 !== AP && AP
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6328` → after: `L6335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6335) · [Before (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6328)

```diff
-         if ((0, vY.p)("playercount")) try {
+         if ((0, EA.h)("playercount")) try {
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6331` → after: `L6338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6338) · [Before (L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6331)

```diff
-           } = await Promise.all([Qb.e(341), Qb.e(61)]).then((() => Qb(58201)));
+           } = await Promise.all([RP.e(343), RP.e(61)]).then((() => RP(58626)));
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6336` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6343) · [Before (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6336)

```diff
-         if ((0, vY.p)("renderprobe")) try {
+         if ((0, EA.h)("renderprobe")) try {
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6339` → after: `L6346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6346) · [Before (L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6339)

```diff
-           } = await Qb.e(65).then((() => Qb(58208)));
+           } = await RP.e(65).then((() => RP(58629)));
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6344-L6346` → after: `L6351-L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6351-L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6351-L6353) · [Before (L6344-L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6344-L6346)

```diff
-         if ("webgl" === (null === Xb || void 0 === Xb ? void 0 : Xb.backend) && Em && "address" !== qL.x.reason) {
-           const bb = (0, yV.e)(Xb);
-           null !== bb && (0, cL.h)(bb)
+         if ("webgl" === (null === vP || void 0 === vP ? void 0 : vP.backend) && qw && "address" !== dJ.v.reason) {
+           const PP = (0, Uf.b)(vP);
+           null !== PP && (0, BJ.j)(PP)
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6348-L6353` → after: `L6355-L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6355-L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6355-L6360) · [Before (L6348-L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6348-L6353)

```diff
-         const Tb = null !== (Yb = null === Xb || void 0 === Xb ? void 0 : Xb.backend) && void 0 !== Yb ? Yb : null;
-         vf.adapter = null !== (Hb = null === Xb || void 0 === Xb ? void 0 : Xb.adapter) && void 0 !== Hb ? Hb : null, vf.boundAtMs = null, vf.indirectHangs = null, vf.restoresSkipped = null;
-         const kb = !(0, dQ.nb)();
-         null === Xb || (0, dQ.D)(Xb.reason) || console.info(`${BS} drawing with ${Xb.backend}: ${Xb.reason}`);
-         const ib = (0, OH.C)();
-         Kb("previews"), sr(!0), (0, yb.q)((bb => {
+         const zP = null !== (AP = null === vP || void 0 === vP ? void 0 : vP.backend) && void 0 !== AP ? AP : null;
+         Pw.adapter = null !== (sP = null === vP || void 0 === vP ? void 0 : vP.adapter) && void 0 !== sP ? sP : null, Pw.boundAtMs = null, Pw.indirectHangs = null, Pw.restoresSkipped = null;
+         const pP = !(0, uR.cb)();
+         null === vP || (0, uR.D)(vP.reason) || console.info(`${KS} drawing with ${vP.backend}: ${vP.reason}`);
+         const xP = (0, ds.F)();
+         WP("previews"), YG(!0), (0, QP.t)((PP => {
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6357` → after: `L6364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6364) · [Before (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6357)

```diff
-               bm = bb.rasterText, gf = bb.setTextLocalPlayer, bb.setTextLocalPlayer(null !== (Lb = null === (Qb = Pf) || void 0 === Qb ? void 0 : Qb.info.playerDbId) && void 0 !== Lb ? Lb : null), Lm = bb.drainTextRerasters, Qm = bb.loadTextIcons, bb.warmText((() => Tm)), bb.text … [truncated]
+               Aw = PP.rasterText, ml = PP.setTextLocalPlayer, PP.setTextLocalPlayer(null !== (JP = null === (RP = Wl) || void 0 === RP ? void 0 : RP.info.playerDbId) && void 0 !== JP ? JP : null), fw = PP.drainTextRerasters, sw = PP.loadTextIcons, PP.warmText((() => Lw)), PP.text … [truncated]
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6367-L6368` → after: `L6374-L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6374-L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6374-L6375) · [Before (L6367-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6367-L6368)

```diff
-         })), (0, yb.k)(Tr).catch((bb => {
-           console.warn(`${BS} the game code did not load: a join asks again`, bb)
+         })), (0, QP.j)(ZG).catch((PP => {
+           console.warn(`${KS} the game code did not load: a join asks again`, PP)
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6373-L6374` → after: `L6380-L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6380-L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6380-L6381) · [Before (L6373-L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6373-L6374)

```diff
-         const xb = (0, jY.c)();
-         "loading" === (0, IL.C)() && (Mb(), Kb("load"));
+         const DP = (0, XA.e)();
+         "loading" === (0, oJ.B)() && (OP(), WP("load"));
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6378-L6382` → after: `L6385-L6389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6385-L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6385-L6389) · [Before (L6378-L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6378-L6382)

```diff
-               const Lb = null !== bb && void 0 !== bb ? bb : document.createElement("canvas");
-               Lb.id = "wasm-game-canvas", (0, UH.j)();
-               const Qb = (0, gQ.e)(),
-                 Yb = (0, gQ.f)(Qb);
-               Lb.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, DH.f)(Lb, Yb), (0, gQ.b)(Lb, Qb), Lb.width = Yb.bufferWidth, Lb.height = Yb.bufferHeight;
+               const JP = null !== PP && void 0 !== PP ? PP : document.createElement("canvas");
+               JP.id = "wasm-game-canvas", (0, us.k)();
+               const RP = (0, aR.g)(),
+                 AP = (0, aR.h)(RP);
+               JP.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Es.f)(JP, AP), (0, aR.c)(JP, RP), JP.width = AP.bufferWidth, JP.height = AP.bufferHeight;
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6385` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6392) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6385)

```diff
-             }(bb), Nb = rV(lb, xb, "webgl" === Tb, null === bb && null === (0, OH.I)()), jm.watch(Nb, hF), Im.watch(Nb, hF),
+             }(PP), ZP = lf(HP, DP, "webgl" === zP, null === PP && null === (0, ds.L)()), Fw.watch(ZP, dg), kw.watch(ZP, dg),
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6394` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6401) · [Before (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6394)

```diff
-                   null === (bb = Am) || void 0 === bb || bb.glContextLost(Lb, Qb, null !== (Yb = null !== (Vb = !1 === (null === (Hb = Fr) || void 0 === Hb ? void 0 : Hb.isStopped) ? Fr.addDistanceInUse() : null) && void 0 !== Vb ? Vb : null === (Sb = yF()) || void 0 === Sb ? voi … [truncated]
+                   null === (PP = vw) || void 0 === PP || PP.glContextLost(JP, RP, null !== (AP = null !== (fP = !1 === (null === (sP = pG) || void 0 === sP ? void 0 : sP.isStopped) ? pG.addDistanceInUse() : null) && void 0 !== fP ? fP : null === (SP = Ug()) || void 0 === SP ? voi … [truncated]
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6403` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6410) · [Before (L6403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6403)

```diff
-             (0, NY.showUnsupported)((0, zL.n)("fetch"), FS.g.fetch, `the previews did not load: ${String(Vb)}`)
+             (0, ZA.showUnsupported)((0, TJ.t)("fetch"), pS.f.fetch, `the previews did not load: ${String(fP)}`)
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6407` → after: `L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6414) · [Before (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6407)

```diff
-         Mb(), Kb("loading" === (0, IL.C)() ? "load" : "build");
+         OP(), WP("loading" === (0, oJ.B)() ? "load" : "build");
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6415` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6422) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6415)

```diff
-             (0, NY.showUnsupported)((0, zL.n)("fetch"), FS.g.fetch, `the ${null!==Tb&&void 0!==Tb?Tb:"client"} build did not load: ${String(Vb)}`)
+             (0, ZA.showUnsupported)((0, TJ.t)("fetch"), pS.f.fetch, `the ${null!==zP&&void 0!==zP?zP:"client"} build did not load: ${String(fP)}`)
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6418-L6421` → after: `L6425-L6428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6425-L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6425-L6428) · [Before (L6418-L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6418-L6421)

```diff
-         const Pb = (0, OH.g)(),
-           gb = !Pb && !0 !== XQ.m.getItem(hS),
-           Jb = !Pb && "loading" === (0, IL.C)();
-         Kb("load"), await (0, BH.c)(zb, {
+         const hP = (0, ds.h)(),
+           aP = !hP && !0 !== vR.j.getItem(BS),
+           YP = !hP && "loading" === (0, oJ.B)();
+         WP("load"), await (0, Ks.e)(TP, {
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6423` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6430) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6423)

```diff
-         }), Jb && !(0, IL.R)() && await (0, BH.c)(zb, {
+         }), YP && !(0, oJ.T)() && await (0, Ks.e)(TP, {
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6428-L6431` → after: `L6435-L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6435-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6435-L6438) · [Before (L6428-L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6428-L6431)

```diff
-         const Ib = (0, IL.p)();
-         if (!(0, IL.R)() && ("compile" === Ib || "instantiate" === Ib) && (0, IL.O)()) {
-           const bb = (0, IL.h)();
-           console.warn(`${BS} the wasm client did not ${Ib} here (${bb}): loading it again`);
+         const oP = (0, oJ.o)();
+         if (!(0, oJ.T)() && ("compile" === oP || "instantiate" === oP) && (0, oJ.M)()) {
+           const PP = (0, oJ.i)();
+           console.warn(`${KS} the wasm client did not ${oP} here (${PP}): loading it again`);
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6458-L6462` → after: `L6465-L6469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6465-L6469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6465-L6469) · [Before (L6458-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6458-L6462)

```diff
-             sleep: bb => (0, dL.e)(bb),
-             outOfMemory: () => (0, qQ.e)((0, IL.n)()),
-             retryable: IL.O,
-             stepDownMemory: () => "instantiate" !== (0, IL.p)() || !dA() || (0, kY.s)() ? "none" : "halve" === (0, kY.q)() ? "halved" : "spent",
-             retry: BH.g
+             sleep: PP => (0, uJ.b)(PP),
+             outOfMemory: () => (0, dR.c)((0, oJ.l)()),
+             retryable: oJ.M,
+             stepDownMemory: () => "instantiate" !== (0, oJ.o)() || !Rg() || (0, pA.r)() ? "none" : "halve" === (0, pA.n)() ? "halved" : "spent",
+             retry: Ks.f
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6468` → after: `L6475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6475) · [Before (L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6468)

```diff
-           } = Lb, Vb = Yb ? bb : (0, IL.h)();
+           } = JP, fP = AP ? PP : (0, oJ.i)();
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6480-L6485` → after: `L6487-L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6487-L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6487-L6492) · [Before (L6480-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6480-L6485)

```diff
-         if (!(0, IL.R)()) {
-           (0, IL.Q)() && "compile" !== Ib && "instantiate" !== Ib && XQ.m.setItem(hS, !0);
-           const bb = (0, IL.p)();
-           if (ob("instantiate" === bb || null === bb ? `instantiate_${pb((0,IL.n)())}` : bb), "call" === bb) CF({
-             site: LY.x,
-             error: (0, IL.n)(),
+         if (!(0, oJ.T)()) {
+           (0, oJ.Q)() && "compile" !== oP && "instantiate" !== oP && vR.j.setItem(BS, !0);
+           const PP = (0, oJ.o)();
+           if (rP("instantiate" === PP || null === PP ? `instantiate_${mP((0,oJ.l)())}` : PP), "call" === PP) Bg({
+             site: JA.B,
+             error: (0, oJ.l)(),
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6489` → after: `L6496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6496) · [Before (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6489)

```diff
-             const Lb = null !== bb && void 0 !== bb ? bb : "instantiate",
+             const JP = null !== PP && void 0 !== PP ? PP : "instantiate",
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6491` → after: `L6498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6498) · [Before (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6491)

```diff
-                 (0, NY.showUnsupported)((0, zL.n)(Lb), FS.g[Lb], (0, IL.h)())
+                 (0, ZA.showUnsupported)((0, TJ.t)(JP), pS.f[JP], (0, oJ.i)())
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6493` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6500) · [Before (L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6493)

```diff
-               Yb = "compile" === Ib || "instantiate" === Ib ? Ib : bb;
+               AP = "compile" === oP || "instantiate" === oP ? oP : PP;
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6495-L6499` → after: `L6502-L6506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6502-L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6502-L6506) · [Before (L6495-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6495-L6499)

```diff
-               const bb = eb || (0, qQ.e)((0, IL.n)());
-               if (Em && (bb && dA() ? !jb && "spent" !== (0, kY.q)(Date.now(), !0) : (0, qL.q)())) {
-                 const Lb = (0, IL.h)();
-                 return (0, NY.reportLoadReload)((0, zL.n)(Yb), FS.g[Yb], Lb), RA(`the wasm client ${bb?"ran out of memory to":"did not"} ${Yb} here (${Lb})`), null
-               }(0, NY.showUnsupported)(bb ? "memory" : (0, zL.n)(Yb), FS.g[Yb], (0, IL.h)())
+               const PP = iP || (0, dR.c)((0, oJ.l)());
+               if (qw && (PP && Rg() ? !XP && "spent" !== (0, pA.n)(Date.now(), !0) : (0, dJ.n)())) {
+                 const JP = (0, oJ.i)();
+                 return (0, ZA.reportLoadReload)((0, TJ.t)(AP), pS.f[AP], JP), Jg(`the wasm client ${PP?"ran out of memory to":"did not"} ${AP} here (${JP})`), null
+               }(0, ZA.showUnsupported)(PP ? "memory" : (0, TJ.t)(AP), pS.f[AP], (0, oJ.i)())
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6504` → after: `L6511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6511) · [Before (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6504)

```diff
-                 error: (0, IL.h)(),
+                 error: (0, oJ.i)(),
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6512` → after: `L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6519) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6512)

```diff
-         }(0, OL.Q)(zb.url()) && (0, NY.reportUnstreamedCoreLoad)();
+         }(0, cJ.K)(TP.url()) && (0, ZA.reportUnstreamedCoreLoad)();
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6519` → after: `L6526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6526) · [Before (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6519)

```diff
-             wasm: Ob.WF()
+             wasm: cP.bg()
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6522-L6524` → after: `L6529-L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6529-L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6529-L6531) · [Before (L6522-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6522-L6524)

```diff
-             Li: bb
-           } = zb.bindings, Lb = bb.Grb();
-           if (Lb !== hQ.u) return ob("core_other"), CF({
+             Gx: PP
+           } = TP.bindings, JP = PP.kSP();
+           if (JP !== kR.v) return rP("core_other"), Bg({
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6526` → after: `L6533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6533) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6526)

```diff
-             error: `core ABI ${Lb}, page ABI ${hQ.u}`,
+             error: `core ABI ${JP}, page ABI ${kR.v}`,
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6529` → after: `L6536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6536) · [Before (L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6529)

```diff
-           const [Qb, Yb] = (0, hQ.Ee)();
+           const [RP, AP] = (0, kR.te)();
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6532` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6539) · [Before (L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6532)

```diff
-           return ob(`core_${pb(Vb)}`), CF({
+           return rP(`core_${mP(fP)}`), Bg({
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6539` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6546) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6539)

```diff
-         const tb = new LY.j(Bb, IL.w, {
+         const qP = new JA.k(FP, oJ.w, {
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6544` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6551) · [Before (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6544)

```diff
-                 if ("webgpu" !== Lb || (0, OH.e)()) return !1;
+                 if ("webgpu" !== JP || (0, ds.d)()) return !1;
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6546-L6547` → after: `L6553-L6554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6553-L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6553-L6554) · [Before (L6546-L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6546-L6547)

```diff
-                   if (bb.site === LY.i && (0, dQ.n)(bb.error)) return "frames_refused";
-                   return bb.site === tS && (0, dQ.o)(bb.error) ? "start_failed" : null
+                   if (PP.site === JA.g && (0, uR.p)(PP.error)) return "frames_refused";
+                   return PP.site === QS && (0, uR.q)(PP.error) ? "start_failed" : null
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6550-L6551` → after: `L6557-L6558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6557-L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6557-L6558) · [Before (L6550-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6550-L6551)

```diff
-                 if (null !== (0, dQ.jb)(Vb, Yb, (0, bY.d)(bb.error))) return (0, NY.countRenderLost)(Vb, bb.error, vf), !1;
-                 return SQ.N.reloaded(null, !1), (0, NY.reportRenderReload)("webgpu", "start_failed" === Vb ? 0 : 1, Qb, {
+                 if (null !== (0, uR.$)(fP, AP, (0, PA.d)(PP.error))) return (0, ZA.countRenderLost)(fP, PP.error, Pw), !1;
+                 return SR.D.reloaded(null, !1), (0, ZA.reportRenderReload)("webgpu", "start_failed" === fP ? 0 : 1, RP, {
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6568-L6569` → after: `L6575-L6576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6575-L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6575-L6576) · [Before (L6568-L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6568-L6569)

```diff
-               return Lb === hQ.D.RenderDeviceLost
-             })) && ((0, OH.x)(), (0, rQ.d)(), pm.deviceLost(), "webgpu" === Tb && ((0, bY.e)(Rf), SQ.N.lost())), null === (Qb = Am) || void 0 === Qb || Qb.coreErrors(bb);
+               return JP === kR.B.RenderDeviceLost
+             })) && ((0, ds.z)(), (0, GR.f)(), Xw.deviceLost(), "webgpu" === zP && ((0, PA.f)(Jw), SR.D.lost())), null === (RP = vw) || void 0 === RP || RP.coreErrors(PP);
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6573` → after: `L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6580) · [Before (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6573)

```diff
-                 return bb === hQ.D.EnvUnknownSky ? (0, NY.unknownSkyWords)(yL.b.get("skyBox")) : bb === hQ.D.RenderDeviceLost ? (0, NY.deviceLossWords)(Lb, vf.boundAtMs) : null === (Qb = Rf) || void 0 === Qb ? void 0 : Qb.Trb(bb, Lb)
+                 return PP === kR.B.EnvUnknownSky ? (0, ZA.unknownSkyWords)(QJ.b.get("skyBox")) : PP === kR.B.RenderDeviceLost ? (0, ZA.deviceLossWords)(JP, Pw.boundAtMs) : null === (RP = Jw) || void 0 === RP ? void 0 : RP.qSP(PP, JP)
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6580` → after: `L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6587) · [Before (L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6580)

```diff
-               return Lb === hQ.D.EnvUnknownSky
+               return JP === kR.B.EnvUnknownSky
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6586-L6591` → after: `L6593-L6598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6593-L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6593-L6598) · [Before (L6586-L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6586-L6591)

```diff
-               if ((0, OH.e)()) return;
-               const rb = Lb === hQ.ed.WEBGPU,
-                 fb = Yb === hQ.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-                 mb = Yb === hQ.ed.RESTORE_LOST,
-                 Ab = rb && (0, SQ.s)(vf.adapter, Qb, "lost" === fb, mb),
-                 wb = (0, bY.k)(Rf);
+               if ((0, ds.d)()) return;
+               const GP = JP === kR.Vc.WEBGPU,
+                 lP = AP === kR.Vc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+                 wP = AP === kR.Vc.RESTORE_LOST,
+                 IP = GP && (0, SR.p)(Pw.adapter, RP, "lost" === lP, wP),
+                 jP = (0, PA.i)(Jw);
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6593` → after: `L6600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6600) · [Before (L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6593)

```diff
-               const Xb = rb ? (0, dQ.jb)(fb, Vb, wb) : null;
+               const vP = GP ? (0, uR.$)(lP, fP, jP) : null;
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6596-L6597` → after: `L6603-L6604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6603-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6603-L6604) · [Before (L6596-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6596-L6597)

```diff
-                 const Lb = void 0 === wb ? "" : ` (${wb.message})`;
-                 return void bb.crash(NY.RENDER_RELOAD_SITE, new Error(`${(0,NY.renderReloadMessage)("webgpu",fb,Qb)} and ${Xb}${Lb}`))
+                 const JP = void 0 === jP ? "" : ` (${jP.message})`;
+                 return void PP.crash(ZA.RENDER_RELOAD_SITE, new Error(`${(0,ZA.renderReloadMessage)("webgpu",lP,RP)} and ${vP}${JP}`))
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6600` → after: `L6607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6607) · [Before (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6600)

```diff
-               "lost" === fb && (0, OH.x)();
+               "lost" === lP && (0, ds.z)();
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6602` → after: `L6609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6609) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6602)

```diff
-                 if (jm.gaveUp(), !(0, qL.q)()) {
+                 if (Fw.gaveUp(), !(0, dJ.n)()) {
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6604-L6605` → after: `L6611-L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6611-L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6611-L6612) · [Before (L6604-L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6604-L6605)

```diff
-                   const Lb = void 0 === wb ? "" : ` (${wb.message})`;
-                   return void bb.crash(NY.RENDER_RELOAD_SITE, new NY.GraphicsLostError(`${(0,NY.renderReloadMessage)(Gb,fb,Qb)} and ${qL.e}${Lb}`))
+                   const JP = void 0 === jP ? "" : ` (${jP.message})`;
+                   return void PP.crash(ZA.RENDER_RELOAD_SITE, new ZA.GraphicsLostError(`${(0,ZA.renderReloadMessage)(yP,lP,RP)} and ${dJ.g}${JP}`))
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6607` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6614) · [Before (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6607)

```diff
-                 console.warn(`${BS} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+                 console.warn(`${KS} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6616-L6617` → after: `L6623-L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6623-L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6623-L6624) · [Before (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6616-L6617)

```diff
-               }), (0, OH.p)();
-               const Tb = (0, Fb.g)();
+               }), (0, ds.q)();
+               const zP = (0, gP.h)();
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6623` → after: `L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6630) · [Before (L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6623)

```diff
-               const lb = (0, Fb.s)((() => {
+               const HP = (0, gP.p)((() => {
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6655` → after: `L6662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6662) · [Before (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6655)

```diff
-                   !1 !== Lb || bb.isStopped ? !0 === Lb && console.info(`${BS} terrain textures handed over again after the renderer lost them`) : console.warn(`${BS} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== JP || PP.isStopped ? !0 === JP && console.info(`${KS} terrain textures handed over again after the renderer lost them`) : console.warn(`${KS} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6678` → after: `L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6685) · [Before (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6678)

```diff
-         if (Fr = tb, null === (Sb = PQ.d.wasmNetReady) || void 0 === Sb || Sb.call(PQ.d, (() => tb.isStopped ? 0 : tb.netKeptFrames)), null !== bb) {
+         if (pG = qP, null === (SP = hR.b.wasmNetReady) || void 0 === SP || SP.call(hR.b, (() => qP.isStopped ? 0 : qP.netKeptFrames)), null !== PP) {
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6683` → after: `L6690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6690) · [Before (L6683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6683)

```diff
-             Qb.pF(bb.pF());
+             RP.cg(PP.cg());
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6685` → after: `L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6692) · [Before (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6685)

```diff
-               Qb.pF(bb.pF())
+               RP.cg(PP.cg())
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6687` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6694) · [Before (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6687)

```diff
-             let Hb = 6 * (0, vV.R)() | 0;
+             let sP = 6 * (0, Ps.S)() | 0;
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6691` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6698) · [Before (L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6691)

```diff
-             (0, sS.i)(Sb);
+             (0, YS.k)(SP);
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6696` → after: `L6703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6703) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6696)

```diff
-             return (0, NS.j)(rb), {
+             return (0, aS.m)(GP), {
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6703` → after: `L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6710) · [Before (L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6703)

```diff
-                 Qb.value(hQ.j.ProbeUsedProp, bb.usedProp()), 0 !== Yb && Qb.setFlags(Yb)
+                 RP.value(kR.e.ProbeUsedProp, PP.usedProp()), 0 !== AP && RP.setFlags(AP)
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6706` → after: `L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6713) · [Before (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6706)

```diff
-                 (0, vV.bb)(Vb), (0, sS.f)(Sb), (0, NS.i)(rb)
+                 (0, Ps.cb)(fP), (0, YS.h)(SP), (0, aS.i)(GP)
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6712` → after: `L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6719) · [Before (L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6712)

```diff
-               Yb = tb.rings.input.writeRecord(hQ.nb.AntiCheat, bb, Lb, Qb, 0)
+               AP = qP.rings.input.writeRecord(kR.qb.AntiCheat, PP, JP, RP, 0)
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6717` → after: `L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6724) · [Before (L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6717)

```diff
-         Yr = (bb, Lb, Qb) => tb.rings.cmd.writeCmd(bb, Lb, Qb), Vr = bb => tb.rings.cmd.growForCmd(bb), Af = !1, LF(), (0, yb.u)(tb, {
+         lG = (PP, JP, RP) => qP.rings.cmd.writeCmd(PP, JP, RP), wG = PP => qP.rings.cmd.growForCmd(PP), zl = !1, fg(), (0, QP.x)(qP, {
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6744` → after: `L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6751) · [Before (L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6744)

```diff
-             return null !== (null !== (Lb = null === (Qb = QF()) || void 0 === Qb ? void 0 : Qb.modelUrl(bb)) && void 0 !== Lb ? Lb : null)
+             return null !== (null !== (JP = null === (RP = sg()) || void 0 === RP ? void 0 : RP.modelUrl(PP)) && void 0 !== JP ? JP : null)
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6752` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6759) · [Before (L6752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6752)

```diff
-         }), (0, cb.G)({
+         }), (0, BP.H)({
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6769` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6776) · [Before (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6769)

```diff
-         }), hr = (0, cb.w)((() => {
+         }), BG = (0, BP.u)((() => {
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6771-L6772` → after: `L6778-L6779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6778-L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6778-L6779) · [Before (L6771-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6771-L6772)

```diff
-           const Lb = (0, yb.e)();
-           null === (bb = (0, yb.n)()) || void 0 === bb || bb.followCursorAim(!0 === (null === Lb || void 0 === Lb ? void 0 : Lb.isSessionLive) ? Lb : null)
+           const JP = (0, QP.h)();
+           null === (PP = (0, QP.q)()) || void 0 === PP || PP.followCursorAim(!0 === (null === JP || void 0 === JP ? void 0 : JP.isSessionLive) ? JP : null)
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6778` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6785) · [Before (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6778)

```diff
-         const qb = (0, kY.m)(),
+         const dP = (0, pA.i)(),
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6780-L6781` → after: `L6787-L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6787-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6787-L6788) · [Before (L6780-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6780-L6781)

```diff
-         Er = qb.basis, (0, IY.g)((0, gY.e)(null === ub ? null : (0, TY.k)(ub), (0, gY.j)())), Ir = ub;
-         const Wb = (0, BL.c)();
+         eG = dP.basis, (0, oA.m)((0, aA.e)(null === KP ? null : (0, zA.r)(KP), (0, aA.k)())), qG = KP;
+         const CP = (0, FJ.d)();
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6785` → after: `L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6792) · [Before (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6785)

```diff
-         const nb = new XH.c(Wb, (() => Bb.ki()), (bb => {
+         const bP = new Ls.d(CP, (() => FP.hx()), (PP => {
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6788` → after: `L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6795) · [Before (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6788)

```diff
-         or = nb, jr = nb, (0, eY.j)(nF), null !== ub && nb.setCeiling(Math.min((0, XH.q)(ub), Db, (0, kY.p)()));
+         FG = bP, kG = bP, (0, iA.n)(ug), null !== KP && bP.setCeiling(Math.min((0, Ls.s)(KP), MP, (0, pA.l)()));
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6792` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6799) · [Before (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6792)

```diff
-             return null !== Lb && (null === Ir || Lb < Ir) && (Ir = Lb, (0, IY.g)((0, gY.e)((0, TY.k)(Lb), (0, gY.j)()))), Lb
+             return null !== JP && (null === qG || JP < qG) && (qG = JP, (0, oA.m)((0, aA.e)((0, zA.r)(JP), (0, aA.k)()))), JP
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6794` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6801) · [Before (L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6794)

```diff
-             1 === Lb ? (0, NY.reportMemoryShed)(bb, Qb, kr) : console.warn(`${BS} wasm memory: shed again (${bb}): shed ${Lb}`, Qb.wasmMemoryShed)
+             1 === JP ? (0, ZA.reportMemoryShed)(PP, RP, nG) : console.warn(`${KS} wasm memory: shed again (${PP}): shed ${JP}`, RP.wasmMemoryShed)
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6796-L6798` → after: `L6803-L6805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6803-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6803-L6805) · [Before (L6796-L6798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6796-L6798)

```diff
-           const bb = (0, dQ.Y)(Ob);
-           nb.setFootprint(new YS.c(Zb, {
-             storedChunks: () => Bb.krb(),
+           const PP = (0, uR.P)(cP);
+           bP.setFootprint(new lS.d(tP, {
+             storedChunks: () => FP.eSP(),
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6801` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6808) · [Before (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6801)

```diff
-               return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.irb()) && void 0 !== Lb ? Lb : 0
+               return null !== (JP = null === PP || void 0 === PP ? void 0 : PP.dSP()) && void 0 !== JP ? JP : 0
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6803-L6805` → after: `L6810-L6812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6810-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6810-L6812) · [Before (L6803-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6803-L6805)

```diff
-             jsHeapBytes: YS.l,
-             jsHeapFloorBytes: (0, YS.k)((0, MY.c)())
-           })), (0, oY.f)("wasm", nb, (() => {
+             jsHeapBytes: lS.m,
+             jsHeapFloorBytes: (0, lS.k)((0, OA.d)())
+           })), (0, rA.j)("wasm", bP, (() => {
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6812-L6814` → after: `L6819-L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6819-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6819-L6821) · [Before (L6812-L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6812-L6814)

```diff
-         const [vb, Rb] = (0, zY.g)();
-         Gm = (0, gY.n)((bb => {
-           const Lb = (0, gY.q)(bb, (0, gY.j)());
+         const [VP, EP] = (0, TA.f)();
+         xw = (0, aA.l)((PP => {
+           const JP = (0, aA.q)(PP, (0, aA.k)());
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6819` → after: `L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6826) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6819)

```diff
-         }), tb.setAmbientOcclusion(!0 !== XQ.j.getItem("disableAmbientOcclusion")), tb.setPoseLod(!0 !== XQ.j.getItem(jL.S)), tb.setDebugLog(hQ.H.Look, !0), tb.setDebugLog(hQ.H.CameraSet, !0), (0, HS.startLookDebug)("wasm", {
+         }), qP.setAmbientOcclusion(!0 !== vR.h.getItem("disableAmbientOcclusion")), qP.setPoseLod(!0 !== vR.h.getItem(XJ.Z)), qP.setDebugLog(kR.H.Look, !0), qP.setDebugLog(kR.H.CameraSet, !0), (0, IS.startLookDebug)("wasm", {
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6822` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6829) · [Before (L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6822)

```diff
-         }), (0, vY.p)("remesh") && (tb.setDebugLog(hQ.H.Remesh, !0), db = () => tb.takeDebugLog(hQ.H.Remesh), AS = new mS((0, SS.n)(), db));
+         }), (0, EA.h)("remesh") && (qP.setDebugLog(kR.H.Remesh, !0), uP = () => qP.takeDebugLog(kR.H.Remesh), zS = new yS((0, gS.k)(), uP));
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6826` → after: `L6833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6833) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6826)

```diff
-             Hb = bb => XQ.j.getItem(bb);
+             sP = PP => vR.h.getItem(PP);
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6828` → after: `L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6835) · [Before (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6828)

```diff
-           const Sb = (0, fb.j)("customBindingsChanged", (() => {
+           const SP = (0, lP.o)("customBindingsChanged", (() => {
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6831` → after: `L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6838) · [Before (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6831)

```diff
-           (0, CY.l)(Lb);
+           (0, eA.n)(JP);
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6833` → after: `L6840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6840) · [Before (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6833)

```diff
-             mb = (0, cb.w)((() => {
+             wP = (0, BP.u)((() => {
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6835` → after: `L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6842) · [Before (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6835)

```diff
-               rb.size > 0 && hV() && !0 === (null === (bb = (0, yb.e)()) || void 0 === bb ? void 0 : bb.localPlayerAlive()) && fb.i.YF("usedKeyboard")
+               GP.size > 0 && df() && !0 === (null === (PP = (0, QP.h)()) || void 0 === PP ? void 0 : PP.localPlayerAlive()) && lP.m.lg("usedKeyboard")
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6837` → after: `L6844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6844) · [Before (L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6837)

```diff
-             Ab = PV.b.heldSizer((() => (0, gQ.m)(bb))),
+             IP = af.d.heldSizer((() => (0, aR.o)(PP))),
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6839` → after: `L6846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6846) · [Before (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6839)

```diff
-               prevents: bb => Vb.prevents(bb) && !(0, qY.w)(),
+               prevents: PP => fP.prevents(PP) && !(0, dA.y)(),
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6841` → after: `L6848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6848) · [Before (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6841)

```diff
-                 Vb.moves(bb) && (rb.add(bb), hV() ? fb.i.YF("usedKeyboard") : tY.i && (0, wL.f)(wL.c.get("gameState")) && !(0, qY.p)() && fb.i.YF(Gb.W))
+                 fP.moves(PP) && (GP.add(PP), df() ? lP.m.lg("usedKeyboard") : qA.i && (0, jJ.j)(jJ.e.get("gameState")) && !(0, dA.p)() && lP.m.lg(yP.H))
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6850` → after: `L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6857) · [Before (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6850)

```diff
-                 OV.g.measure(bb.getBoundingClientRect()), (0, gV.m)()
+                 qf.h.measure(PP.getBoundingClientRect()), (0, Yf.m)()
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6854-L6856` → after: `L6861-L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6861-L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6861-L6863) · [Before (L6854-L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6854-L6856)

```diff
-                 const Qb = (0, gQ.p)(bb, Lb),
-                   Yb = PV.b.onRelease(Lb),
-                   Vb = zV.b.onRelease(Lb);
+                 const RP = (0, aR.s)(PP, JP),
+                   AP = af.d.onRelease(JP),
+                   fP = hf.e.onRelease(JP);
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6861` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6868) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6861)

```diff
-               coverHeld: () => zV.b.isHeld(),
+               coverHeld: () => hf.e.isHeld(),
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6863` → after: `L6870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6870) · [Before (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6863)

```diff
-                 OV.g.measure(bb.getBoundingClientRect())
+                 qf.h.measure(PP.getBoundingClientRect())
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6866` → after: `L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6873) · [Before (L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6866)

```diff
-               touchUiShown: () => wL.c.get("isTouchScreen"),
+               touchUiShown: () => jJ.e.get("isTouchScreen"),
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6875` → after: `L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6882) · [Before (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6875)

```diff
-             Sb(), mb(), (0, CY.l)(null), wb(), Fb()
+             SP(), wP(), (0, eA.n)(null), jP(), gP()
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6892` → after: `L6899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6899) · [Before (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6892)

```diff
-           "call" === (0, IL.p)() && tb.crash(LY.x, (0, IL.n)())
+           "call" === (0, oJ.o)() && qP.crash(JA.B, (0, oJ.l)())
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6894` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6901) · [Before (L6894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6894)

```diff
-         const QL = (0, LY.V)(tb.rings.worker, (() => {
+         const RJ = (0, JA.U)(qP.rings.worker, (() => {
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6906` → after: `L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6913) · [Before (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6906)

```diff
-               const Lb = (0, yb.n)();
+               const JP = (0, QP.q)();
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6925` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6932) · [Before (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6925)

```diff
-                 if (!Yb || Lb) return void Qb.FF(Yb);
+                 if (!AP || JP) return void RP.xg(AP);
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6927` → after: `L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6934) · [Before (L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6927)

```diff
-                   Qb.FF(!0)
+                   RP.xg(!0)
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6936-L6937` → after: `L6943-L6944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6943-L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6943-L6944) · [Before (L6936-L6937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6936-L6937)

```diff
-                   site: LY.K,
-                   error: new Error(`a world-gen worker's load failed (${bb}): ${Hb}`),
+                   site: JA.I,
+                   error: new Error(`a world-gen worker's load failed (${PP}): ${sP}`),
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6950` → after: `L6957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6957) · [Before (L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6950)

```diff
-                 FF: Lb => {
+                 xg: JP => {
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6953` → after: `L6960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6960) · [Before (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6953)

```diff
-                     ageMs: (0, JY.w)()
+                     ageMs: (0, YA.u)()
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6959` → after: `L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6966) · [Before (L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6959)

```diff
-               (0, NY.reportWorkerStartTimeout)(LY.K, bb, kr)
+               (0, ZA.reportWorkerStartTimeout)(JA.I, PP, nG)
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6974` → after: `L6981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6981) · [Before (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6974)

```diff
-                 bb.rings.worker.writeWorkerRecord(Qb, Yb, Vb, 0, Hb, Sb) || bb.crash(LY.K, `a world-gen record of kind ${Yb} did not fit the worker-in ring`)
+                 PP.rings.worker.writeWorkerRecord(RP, AP, fP, 0, sP, SP) || PP.crash(JA.I, `a world-gen record of kind ${AP} did not fit the worker-in ring`)
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6984` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6991) · [Before (L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6984)

```diff
-               }, Lb] = await Promise.all([Qb.e(54).then((() => Qb(58249))), Promise.resolve().then((() => Qb(111))).then((bb => {
+               }, JP] = await Promise.all([RP.e(54).then((() => RP(58665))), Promise.resolve().then((() => RP(115))).then((PP => {
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6992-L6993` → after: `L6999-L7000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6999-L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6999-L7000) · [Before (L6992-L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6992-L6993)

```diff
-                 count: (0, LQ.g)(Lb),
-                 maxKeptLightStates: Lb || (0, bQ.i)() ? 1 : void 0
+                 count: (0, JR.f)(JP),
+                 maxKeptLightStates: JP || (0, PR.h)() ? 1 : void 0
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6997-L6998` → after: `L7004-L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7004-L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7004-L7005) · [Before (L6997-L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6997-L6998)

```diff
-               (0, gV.l)(), RF(bb, (() => {
-                 bb.rings.worker.writeWorkerRecord(Qb, Yb, Vb, Hb, Sb, rb) || bb.crash(LY.t, `a meshing record of kind ${Yb} did not fit the worker-in ring`)
+               (0, Yf.k)(), Jj(PP, (() => {
+                 PP.rings.worker.writeWorkerRecord(RP, AP, fP, sP, SP, GP) || PP.crash(JA.w, `a meshing record of kind ${AP} did not fit the worker-in ring`)
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7002` → after: `L7009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7009) · [Before (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7002)

```diff
-               (0, NY.reportWorkerLost)(LY.t, bb, kr)
+               (0, ZA.reportWorkerLost)(JA.w, PP, nG)
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7008` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7015) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7008)

```diff
-               (0, NY.reportWorkerStartTimeout)(LY.t, bb, kr)
+               (0, ZA.reportWorkerStartTimeout)(JA.w, PP, nG)
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7020` → after: `L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7027) · [Before (L7020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7020)

```diff
-                 bb.crash(LY.t, void 0 === Qb ? Lb : new Error(Lb, {
+                 PP.crash(JA.w, void 0 === RP ? JP : new Error(JP, {
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7025` → after: `L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7032) · [Before (L7025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7025)

```diff
-                 site: LY.t,
+                 site: JA.w,
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7031` → after: `L7038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7038) · [Before (L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7031)

```diff
-         const YL = (0, eH.n)(vL.clientSideServerUrls.staticUrl, {
+         const AJ = (0, Xs.r)(VJ.clientSideServerUrls.staticUrl, {
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7042` → after: `L7049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7049) · [Before (L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7042)

```diff
-               return null !== (Lb = null === (Qb = QF()) || void 0 === Qb ? void 0 : Qb.modelUrl(bb)) && void 0 !== Lb ? Lb : null
+               return null !== (JP = null === (RP = sg()) || void 0 === RP ? void 0 : RP.modelUrl(PP)) && void 0 !== JP ? JP : null
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7048` → after: `L7055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7055) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7048)

```diff
-               return null !== (Yb = null === (Vb = Lb()) || void 0 === Vb ? void 0 : Vb.drawnUrl(Qb)) && void 0 !== Yb ? Yb : bb.url(Qb)
+               return null !== (AP = null === (fP = JP()) || void 0 === fP ? void 0 : fP.drawnUrl(RP)) && void 0 !== AP ? AP : PP.url(RP)
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7050` → after: `L7057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7057) · [Before (L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7050)

```diff
-             return (0, gH.m)((0, TH.l)(Yb), Qb)
+             return (0, Os.k)((0, Zs.r)(AP), RP)
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7052-L7053` → after: `L7059-L7060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7059-L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7059-L7060) · [Before (L7052-L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7052-L7053)

```diff
-           HL = new TH.f(VL, (bb => {
-             console.warn(`${BS} image ${bb.key.kind}:${bb.key.index}:${bb.key.word} failed`, bb.error)
+           sJ = new Zs.g(fJ, (PP => {
+             console.warn(`${KS} image ${PP.key.kind}:${PP.key.index}:${PP.key.word} failed`, PP.error)
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7056` → after: `L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7063) · [Before (L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7056)

```diff
-           void 0 === Lb ? console.warn(`${BS} ${bb}`) : VF(bb, Lb)
+           void 0 === JP ? console.warn(`${KS} ${PP}`) : Gg(PP, JP)
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7058` → after: `L7065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7065) · [Before (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7058)

```diff
-         const SL = new PH.h(YL, function(bb, Lb) {
+         const SJ = new ms.k(AJ, function(PP, JP) {
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7081` → after: `L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7088) · [Before (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7081)

```diff
-             rb = Qb.e(56).then((() => Qb(58258))).then((bb => {
+             GP = RP.e(56).then((() => RP(58670))).then((PP => {
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7094` → after: `L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7101) · [Before (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7094)

```diff
-             return null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.build(bb, Lb)) && void 0 !== Yb ? Yb : (0, KH.r)(bb, "the model workers did not load")
+             return null !== (AP = null === RP || void 0 === RP ? void 0 : RP.build(PP, JP)) && void 0 !== AP ? AP : (0, os.v)(PP, "the model workers did not load")
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7112` → after: `L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7119) · [Before (L7112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7112)

```diff
-             console.warn(`${BS} the texture pack's model file ${bb} failed: the shipped one loads`, Lb)
+             console.warn(`${KS} the texture pack's model file ${PP} failed: the shipped one loads`, JP)
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7116` → after: `L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7123) · [Before (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7116)

```diff
-         const rL = new lH.e(tb);
+         const GJ = new hs.h(qP);
```

#### 784. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7132` → after: `L7139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7139) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7132)

```diff
-           null !== bb && (bb || tb.isStopped || console.warn(`${BS} the core refused the terrain textures: terrain draws untextured`), Rr(tb))
+           null !== PP && (PP || qP.isStopped || console.warn(`${KS} the core refused the terrain textures: terrain draws untextured`), Al(qP))
```

#### 785. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7135` → after: `L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7142) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7135)

```diff
-           console.warn(`${BS} ${bb}`, ...void 0 === Lb ? [] : [Lb])
+           console.warn(`${KS} ${PP}`, ...void 0 === JP ? [] : [JP])
```

#### 786. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7145` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7152) · [Before (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7145)

```diff
-               Ab = !0, null === (bb = mb) || void 0 === bb || bb(), null === (Lb = rb) || void 0 === Lb || Lb(), JH.c.setSettled(null), null !== ir && Zm.clear(ir)
+               IP = !0, null === (PP = wP) || void 0 === PP || PP(), null === (JP = GP) || void 0 === JP || JP(), rs.e.setSettled(null), null !== DG && uw.clear(DG)
```

#### 787. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7149` → after: `L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7156) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7149)

```diff
-             null !== mb && Promise.all([Qb.e(259), Qb.e(59)]).then((() => Qb(58216))).then((Qb => {
+             null !== wP && Promise.all([RP.e(260), RP.e(59)]).then((() => RP(58635))).then((RP => {
```

#### 788. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7163` → after: `L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7170) · [Before (L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7163)

```diff
-                   (0, gH.i)(Vb), Sb.feed((() => async function(bb) {
+                   (0, Os.h)(fP), SP.feed((() => async function(PP) {
```

#### 789. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7166-L7167` → after: `L7173-L7174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7173-L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7173-L7174) · [Before (L7166-L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7166-L7167)

```diff
-                   }(Xb.assets))), (0, zH.l)(Xb.files()), Hb.refresh().then((bb => {
-                     null !== bb && console.info(`${BS} texture pack models: ${bb.resent} of ${bb.delivered} files written again, ${bb.refetched} refetched`)
+                   }(vP.assets))), (0, Ws.o)(vP.files()), sP.refresh().then((PP => {
+                     null !== PP && console.info(`${KS} texture pack models: ${PP.resent} of ${PP.delivered} files written again, ${PP.refetched} refetched`)
```

#### 790. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7172` → after: `L7179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7179) · [Before (L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7172)

```diff
-                   (JH.c.setSettled({
+                   (rs.e.setSettled({
```

#### 791. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7176` → after: `L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7183) · [Before (L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7176)

```diff
-                     const Yb = null === bb.gameSource && (0, sY.h)(bb.pack);
+                     const AP = null === PP.gameSource && (0, nA.f)(PP.pack);
```

#### 792. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7178` → after: `L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7185) · [Before (L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7178)

```diff
-                     const Vb = (0, lY.f)(Lb.error),
+                     const fP = (0, HA.h)(JP.error),
```

#### 793. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7180` → after: `L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7187) · [Before (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7180)

```diff
-                     fb.i.YF(lY.c, {
+                     lP.m.lg(HA.e, {
```

#### 794. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7188` → after: `L7195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7195) · [Before (L7188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7188)

```diff
-                       Lb && bb && console.info(`${BS} the texture pack's animations are in (${Object.keys(bb).length} files)`)
+                       JP && PP && console.info(`${KS} the texture pack's animations are in (${Object.keys(PP).length} files)`)
```

#### 795. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7193` → after: `L7200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7200) · [Before (L7193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7193)

```diff
-                   JH.c.setSettled(null)
+                   rs.e.setSettled(null)
```

#### 796. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7196` → after: `L7203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7203) · [Before (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7196)

```diff
-                 maxTextureSize: () => Promise.resolve((0, dQ.sb)(document.createElement("canvas")))
+                 maxTextureSize: () => Promise.resolve((0, uR.jb)(document.createElement("canvas")))
```

#### 797. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7200` → after: `L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7207) · [Before (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7200)

```diff
-               console.warn(`${BS} the texture pack's terrain didn't load: the built atlas stays`, bb)
+               console.warn(`${KS} the texture pack's terrain didn't load: the built atlas stays`, PP)
```

#### 798. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7208` → after: `L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7215) · [Before (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7208)

```diff
-             (nL ??= Qb.e(74).then((() => Qb(58265))).then((bb => {
+             (bJ ??= RP.e(74).then((() => RP(58678))).then((PP => {
```

#### 799. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7216` → after: `L7223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7223) · [Before (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7216)

```diff
-               tb.setTextureLayers(bb) || tb.isStopped || (console.warn(`${BS} the core refused the texture names: textured Boxes draw textureNotFound`), mL())
+               qP.setTextureLayers(PP) || qP.isStopped || (console.warn(`${KS} the core refused the texture names: textured Boxes draw textureNotFound`), wJ())
```

#### 800. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7224` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7231) · [Before (L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7224)

```diff
-                 console.warn(`${BS} the texture names didn't load, so textured Boxes draw textureNotFound`, Lb), mL()
+                 console.warn(`${KS} the texture names didn't load, so textured Boxes draw textureNotFound`, JP), wJ()
```

#### 801. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7234-L7235` → after: `L7241-L7242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7241-L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7241-L7242) · [Before (L7234-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7234-L7235)

```diff
-             const fb = (0, dQ.Y)(Qb);
-             if (null === fb) return bb.crash(tS, new Error(`this ${Yb} build has no openRenderer`)), !1;
+             const lP = (0, uR.P)(RP);
+             if (null === lP) return PP.crash(QS, new Error(`this ${AP} build has no openRenderer`)), !1;
```

#### 802. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7240-L7241` → after: `L7247-L7248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7247-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7247-L7248) · [Before (L7240-L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7240-L7241)

```diff
-               const Vb = null !== (Ab = null === (Fb = mr) || void 0 === Fb ? void 0 : Fb.pagePreviews()) && void 0 !== Ab ? Ab : null,
-                 rb = null !== (wb = null === (Xb = mr) || void 0 === Xb ? void 0 : Xb.previewModule(Qb)) && void 0 !== wb ? wb : null;
+               const fP = null !== (IP = null === (gP = yG) || void 0 === gP ? void 0 : gP.pagePreviews()) && void 0 !== IP ? IP : null,
+                 GP = null !== (jP = null === (vP = yG) || void 0 === vP ? void 0 : vP.previewModule(RP)) && void 0 !== jP ? jP : null;
```

#### 803. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7243` → after: `L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7250) · [Before (L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7243)

```diff
-                 null === Vb || void 0 === Vb || Vb.endSession(!1), mb = (0, gQ.e)().sampleCount, await (0, dQ.f)(Lb, fb, Sb, bF, mb, await Hb), HQ.b.noteOpened();
+                 null === fP || void 0 === fP || fP.endSession(!1), wP = (0, aR.g)().sampleCount, await (0, uR.g)(JP, lP, SP, Ag, wP, await sP), sR.c.noteOpened();
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7245` → after: `L7252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7252) · [Before (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7245)

```diff
-                 null === bb && console.warn(`${BS} this ${Yb} build has no image registry: sky and model images won't show`), (0, aH.f)(bb)
+                 null === PP && console.warn(`${KS} this ${AP} build has no image registry: sky and model images won't show`), (0, Ts.g)(PP)
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7247-L7248` → after: `L7254-L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7254-L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7254-L7255) · [Before (L7247-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7247-L7248)

```diff
-                 (0, OH.e)() && await (0, FL.i)();
-                 const Qb = (0, OH.F)();
+                 (0, ds.d)() && await (0, gJ.i)();
+                 const RP = (0, ds.H)();
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7250-L7251` → after: `L7257-L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7257-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7257-L7258) · [Before (L7250-L7251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7250-L7251)

```diff
-                   const Lb = (0, bY.k)(fb),
-                     Yb = `${Qb.why}${void 0===Lb?"":` (${Lb.message})`}`;
+                   const JP = (0, PA.i)(lP),
+                     AP = `${RP.why}${void 0===JP?"":` (${JP.message})`}`;
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7254` → after: `L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7261) · [Before (L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7254)

```diff
-                 mb = await Vb.bindSession(rb, Lb, (async bb => (0, dQ.s)(fb, tS, Sb, bb, bF, await Hb)))
+                 wP = await fP.bindSession(GP, JP, (async PP => (0, uR.t)(lP, QS, SP, PP, Ag, await sP)))
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7271` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7278) · [Before (L7271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7271)

```diff
-                   return null !== (bb = Vb.call(Qb)) && void 0 !== bb ? bb : null
+                   return null !== (PP = fP.call(RP)) && void 0 !== PP ? PP : null
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7277` → after: `L7284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7284) · [Before (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7277)

```diff
-             return vf.boundAtMs = null !== (rb = (0, OH.I)()) && void 0 !== rb ? rb : Gb, vf.indirectHangs = (0, OH.B)(), vf.restoresSkipped = (0, OH.K)(), console.info(`${BS} ${Yb} renderer bound at ${Math.round(Gb)} ms`), !bb.isStopped
+             return Pw.boundAtMs = null !== (GP = (0, ds.L)()) && void 0 !== GP ? GP : yP, Pw.indirectHangs = (0, ds.B)(), Pw.restoresSkipped = (0, ds.O)(), console.info(`${KS} ${AP} renderer bound at ${Math.round(yP)} ms`), !PP.isStopped
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7281` → after: `L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7288) · [Before (L7281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7281)

```diff
-           midRefusal: bb => tm || rf ? Lf : tb.midRefusal(bb),
+           midRefusal: PP => Bw || jl ? Sl : qP.midRefusal(PP),
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7286` → after: `L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7293) · [Before (L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7286)

```diff
-           (0, hL.G)(Tb);
+           (0, kJ.J)(zP);
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7291` → after: `L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7298) · [Before (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7291)

```diff
-               zF: Qb,
+               mg: RP,
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7293` → after: `L7300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7300) · [Before (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7293)

```diff
-                 (0, CY.s)(hQ.nb.Resize, 0, bb / Qb, Lb / Qb, (0, CY.h)(Qb))
+                 (0, eA.y)(kR.qb.Resize, 0, PP / RP, JP / RP, (0, eA.j)(RP))
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7296-L7297` → after: `L7303-L7304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7303-L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7303-L7304) · [Before (L7296-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7296-L7297)

```diff
-                 const Lb = (0, gQ.m)(bb);
-                 null !== Lb && (0, CY.s)(hQ.nb.Resize, 0, Lb.cssWidth, Lb.cssHeight, (0, CY.h)(Lb.renderScale))
+                 const JP = (0, aR.o)(PP);
+                 null !== JP && (0, eA.y)(kR.qb.Resize, 0, JP.cssWidth, JP.cssHeight, (0, eA.j)(JP.renderScale))
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7304` → after: `L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7311) · [Before (L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7304)

```diff
-           nf = bb, Qb.e(240).then((() => Qb(36647))).then((Lb => {
+           ul = PP, RP.e(241).then((() => RP(36940))).then((JP => {
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7317` → after: `L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7324) · [Before (L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7317)

```diff
-                   "screenshot" === Lb && null === Hb ? await (0, oH.e)(bb, Yb, Vb) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
+                   "screenshot" === JP && null === sP ? await (0, Fs.g)(PP, AP, fP) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7320-L7321` → after: `L7327-L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7327-L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7327-L7328) · [Before (L7320-L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7320-L7321)

```diff
-                 capturePhoto: (Lb, Qb, Yb) => (0, oH.d)(bb, Lb, Qb, Yb),
-                 snapshotNextFrame: () => (0, oH.i)(bb)
+                 capturePhoto: (JP, RP, AP) => (0, Fs.e)(PP, JP, RP, AP),
+                 snapshotNextFrame: () => (0, Fs.k)(PP)
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7325` → after: `L7332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7332) · [Before (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7325)

```diff
-             console.warn(`${BS} the developer tools didn't load: no captures this session`, bb)
+             console.warn(`${KS} the developer tools didn't load: no captures this session`, PP)
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7327` → after: `L7334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7334) · [Before (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7327)

```diff
-           const Lb = "webgpu" === Tb && null !== (GL = null === Xb || void 0 === Xb || null === (TL = Xb.adapter) || void 0 === TL ? void 0 : TL.vendor) && void 0 !== GL ? GL : null;
+           const JP = "webgpu" === zP && null !== (yJ = null === vP || void 0 === vP || null === (zJ = vP.adapter) || void 0 === zJ ? void 0 : zJ.vendor) && void 0 !== yJ ? yJ : null;
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7332` → after: `L7339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7339) · [Before (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7332)

```diff
-             fallbackReason: null !== (kL = null === Xb || void 0 === Xb ? void 0 : Xb.reason) && void 0 !== kL ? kL : null,
+             fallbackReason: null !== (pJ = null === vP || void 0 === vP ? void 0 : vP.reason) && void 0 !== pJ ? pJ : null,
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7336` → after: `L7343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7343) · [Before (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7336)

```diff
-             (0, gV.v)(Tb, Nb, Lb)
+             (0, Yf.t)(zP, ZP, JP)
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7338` → after: `L7345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7345) · [Before (L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7338)

```diff
-             (0, gV.w)(), console.error(`${BS} the quality steps didn't start`, Vb)
+             (0, Yf.x)(), console.error(`${KS} the quality steps didn't start`, fP)
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7345` → after: `L7352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7352) · [Before (L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7345)

```diff
-         aL && console.warn(`${BS} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
+         LJ && console.warn(`${KS} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7348` → after: `L7355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7355) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7348)

```diff
-           const Vb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.reason) && void 0 !== Yb ? Yb : "none";
+           const fP = null !== (AP = null === PP || void 0 === PP ? void 0 : PP.reason) && void 0 !== AP ? AP : "none";
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7359-L7360` → after: `L7366-L7367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7366-L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7366-L7367) · [Before (L7359-L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7359-L7360)

```diff
-         }(Xb, (0, SQ.m)(), (0, fQ.f)());
-         if ((0, vY.p)("webgpuloss")) {
+         }(vP, (0, SR.m)(), (0, lR.e)());
+         if ((0, EA.h)("webgpuloss")) {
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7364-L7365` → after: `L7371-L7372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7371-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7371-L7372) · [Before (L7364-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7364-L7365)

```diff
-             reason: null !== (NL = null === Xb || void 0 === Xb ? void 0 : Xb.reason) && void 0 !== NL ? NL : null,
-             source: null !== (sL = null === Xb || void 0 === Xb ? void 0 : Xb.source) && void 0 !== sL ? sL : null,
+             reason: null !== (ZJ = null === vP || void 0 === vP ? void 0 : vP.reason) && void 0 !== ZJ ? ZJ : null,
+             source: null !== (nJ = null === vP || void 0 === vP ? void 0 : vP.source) && void 0 !== nJ ? nJ : null,
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7369` → after: `L7376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7376) · [Before (L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7369)

```diff
-           (0, VS.e)((Lb => {
+           (0, wS.d)((JP => {
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7374-L7375` → after: `L7381-L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7381-L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7381-L7382) · [Before (L7374-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7374-L7375)

```diff
-         if (Ur = (0, AL.f)(PL ? tb : null, PL && null !== (rb = null === (mb = mr) || void 0 === mb ? void 0 : mb.pagePreviews().FG) && void 0 !== rb ? rb : null, lL, VF), tm) return null;
-         if (nb.reserveAtJoin((0, XH.o)(null !== ub && void 0 !== ub ? ub : TY.h)), tb.isStopped) return null;
+         if (uG = (0, IJ.e)(hJ ? qP : null, hJ && null !== (GP = null === (wP = yG) || void 0 === wP ? void 0 : wP.pagePreviews().xy) && void 0 !== GP ? GP : null, HJ, Gg), Bw) return null;
+         if (bP.reserveAtJoin((0, Ls.q)(null !== KP && void 0 !== KP ? KP : zA.j)), qP.isStopped) return null;
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7377` → after: `L7384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7384) · [Before (L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7377)

```diff
-             const bb = (0, ZH.j)();
+             const PP = (0, PS.h)();
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7393` → after: `L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7400) · [Before (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7393)

```diff
-                 if (zm.animationFrame(Yf, "paced", Om), tb.writePendingInput(), (0, cb.f)(bb, xF), wF(!1, bb), null !== fm) try {
+                 if (Yw.animationFrame(ll, "paced", ew), qP.writePendingInput(), (0, BP.c)(PP, ag), zg(!1, PP), null !== gw) try {
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7400` → after: `L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7407) · [Before (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7400)

```diff
-               sF(tb, Om, "budget") && (zm.animationFrame(Yf, tb.lastFrameKind, Om), (0, AQ.j)(tb.lastFrameKind) && jF() && (0, cb.f)(bb, xF), wF(Om && Km, bb), pm.frame(tb.lastFrameKind, Om && jF(), bb), jm.frame(tb.lastFrameKind, Om && jF()), (0, AQ.e)(tb.lastFrameKind) && SQ.N. … [truncated]
+               hg(qP, ew, "budget") && (Yw.animationFrame(ll, qP.lastFrameKind, ew), (0, IR.k)(qP.lastFrameKind) && cg() && (0, BP.c)(PP, ag), zg(ew && rw, PP), Xw.frame(qP.lastFrameKind, ew && cg(), PP), Fw.frame(qP.lastFrameKind, ew && cg()), (0, IR.c)(qP.lastFrameKind) && SR.D. … [truncated]
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7409-L7410` → after: `L7416-L7417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7416-L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7416-L7417) · [Before (L7409-L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7409-L7410)

```diff
-           }(bb, Lb, UL.c.wasm_boot_after_matchmake_v1)
-         }(Em, Tb) ? KL(): (0, DL.e)(Qr).then((() => {
+           }(PP, JP, UJ.e.wasm_boot_after_matchmake_v1)
+         }(qw, zP) ? WJ(): (0, MJ.h)(GG).then((() => {
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7414` → after: `L7421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7421) · [Before (L7414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7414)

```diff
-           if (bb.has("inputLog") && (0, EV.k)((bb => {
+           if (PP.has("inputLog") && (0, kf.g)((PP => {
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7420` → after: `L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7427) · [Before (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7420)

```diff
-               console.info(`${BV} input ${Lb} ${Qb?"down":"up"} press ${Yb} at ${performance.now().toFixed(1)}`)
+               console.info(`${ef} input ${JP} ${RP?"down":"up"} press ${AP} at ${performance.now().toFixed(1)}`)
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7443` → after: `L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7450) · [Before (L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7443)

```diff
-         (Yb(kr), sr(null !== bb), null !== bb && (xb = performance.now()), lr(bb), null === bb) ? null === (Lb = mr) || void 0 === Lb || Lb.pagePreviews().endSession(null === (0, IL.p)()): vr("booted")
+         (AP(nG), YG(null !== PP), null !== PP && (DP = performance.now()), hG(PP), null === PP) ? null === (JP = yG) || void 0 === JP || JP.pagePreviews().endSession(null === (0, oJ.o)()): Rl("booted")
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7461` → after: `L7468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7468) · [Before (L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7461)

```diff
-         console.warn(`${BS} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, bb)
+         console.warn(`${KS} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, PP)
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7466` → after: `L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7473) · [Before (L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7466)

```diff
-         this.deps = bb, this.latest = 0, this.zA = null
+         this.deps = PP, this.latest = 0, this.held = null
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7476` → after: `L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7483) · [Before (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7476)

```diff
-         if ((null === (Yb = this.zA) || void 0 === Yb ? void 0 : Yb.module) === bb && (0, UQ.de)(this.zA.files, Lb)) return !1;
+         if ((null === (AP = this.held) || void 0 === AP ? void 0 : AP.module) === PP && (0, UR.Fe)(this.held.files, JP)) return !1;
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7486` → after: `L7493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7493) · [Before (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7486)

```diff
-           return this.zA = {
+           return this.held = {
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7492` → after: `L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7499) · [Before (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7492)

```diff
-                 ("error" === bb[Lb] ? console.error : console.warn)(`Animation for the texture pack: ${bb[Lb+1]}: ${bb[Lb+2]}`)
+                 ("error" === PP[JP] ? console.error : console.warn)(`Animation for the texture pack: ${PP[JP+1]}: ${PP[JP+2]}`)
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7499-L7500` → after: `L7506-L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7506-L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7506-L7507) · [Before (L7499-L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7499-L7500)

```diff
-           const Yb = (null !== (Sb = this.deps.retryAfterMs) && void 0 !== Sb ? Sb : nQ)[Qb];
-           return void 0 === Yb || rb instanceof vQ || (0, ZQ.f)(bb) || setTimeout((() => {
+           const AP = (null !== (SP = this.deps.retryAfterMs) && void 0 !== SP ? SP : bR)[RP];
+           return void 0 === AP || GP instanceof VR || (0, tR.i)(PP) || setTimeout((() => {
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7507` → after: `L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7514) · [Before (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7507)

```diff
-           return bb.Xrb(Lb)
+           return PP.FSP(JP)
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7509` → after: `L7516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7516) · [Before (L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7509)

```diff
-           throw (0, ZQ.i)(bb, Qb), Qb
+           throw (0, tR.j)(PP, RP), RP
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7516-L7517` → after: `L7523-L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7523-L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7523-L7524) · [Before (L7516-L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7516-L7517)

```diff
-         const Lb = this.zA;
-         if (this.zA = null, (null === Lb || void 0 === Lb ? void 0 : Lb.module) === bb && !(0, ZQ.f)(bb)) try {
+         const JP = this.held;
+         if (this.held = null, (null === JP || void 0 === JP ? void 0 : JP.module) === PP && !(0, tR.i)(PP)) try {
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7522` → after: `L7529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7529) · [Before (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7522)

```diff
-       compiler: cQ.e,
+       compiler: BR.b,
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7538` → after: `L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7545) · [Before (L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7538)

```diff
-           } = await Qb.e(138).then((() => Qb(58182)));
+           } = await RP.e(139).then((() => RP(58610)));
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7559-L7561` → after: `L7566-L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7566-L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7566-L7568) · [Before (L7559-L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7559-L7561)

```diff
-       const Ab = JH.c.rejoinHold();
-       sf = null, (0, pY.h)();
-       const Fb = (0, JY.S)("wasm", ZF);
+       const IP = rs.e.rejoinHold();
+       al = null, (0, mA.f)();
+       const gP = (0, YA.O)("wasm", Eg);
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7569` → after: `L7576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7576) · [Before (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7569)

```diff
-           kind: "Hb"
+           kind: "NR"
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7574` → after: `L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7581) · [Before (L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7574)

```diff
-         if (Xb = performance.now(), !fb()) UF(null !== (Tb = null === (kb = bb.target.session) || void 0 === kb ? void 0 : kb.gameNameWithVariation) && void 0 !== Tb ? Tb : null);
+         if (vP = performance.now(), !lP()) Vg(null !== (zP = null === (pP = PP.target.session) || void 0 === pP ? void 0 : pP.gameNameWithVariation) && void 0 !== zP ? zP : null);
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7583` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7590) · [Before (L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7583)

```diff
-           jb(), bb || Jb || null !== gb && "ok" !== gb || (Jb = !0, (0, Gb.V)("wasm_boot_wait", performance.now(), `${Pb}:${Lb()}:${(0,ib.l)()}`)), eb++;
+           XP(), PP || YP || null !== aP && "ok" !== aP || (YP = !0, (0, yP.D)("wasm_boot_wait", performance.now(), `${hP}:${JP()}:${(0,xP.q)()}`)), iP++;
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7588` → after: `L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7595) · [Before (L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7588)

```diff
-         }(ar, EL.k), null === rb || void 0 === rb || rb.addEventListener("abort", Ab, {
+         }(TG, NJ.f), null === GP || void 0 === GP || GP.addEventListener("abort", IP, {
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7598` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7605) · [Before (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7598)

```diff
-             if (ab.d.markGameEngineConstructed(), zb) return;
+             if (LP.c.markGameEngineConstructed(), TP) return;
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7600-L7602` → after: `L7607-L7609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7607-L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7607-L7609) · [Before (L7600-L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7600-L7602)

```diff
-             const Yb = Math.max(bb, null !== (Lb = Nb) && void 0 !== Lb ? Lb : bb);
-             (0, lb.i)("ready", Math.max(0, (null !== (Qb = sb) && void 0 !== Qb ? Qb : Yb) - Yb) / 1e3)
-           }(Hb), fb() || (null !== sb && null !== xb ? (0, Gb.V)("wasm_core_ready", xb) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), bb.target.session && pr(bb.target.session.gameNameWithVariation)), await Yb, !Qb() && !fb()) null ===  … [truncated]
+             const AP = Math.max(PP, null !== (JP = ZP) && void 0 !== JP ? JP : PP);
+             (0, HP.h)("ready", Math.max(0, (null !== (RP = nP) && void 0 !== RP ? RP : AP) - AP) / 1e3)
+           }(sP), lP() || (null !== nP && null !== DP ? (0, yP.D)("wasm_core_ready", DP) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), PP.target.session && NG(PP.target.session.gameNameWithVariation)), await AP, !RP() && !lP()) null ===  … [truncated]
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7604` → after: `L7611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7611) · [Before (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7604)

```diff
-           kind: "Hb"
+           kind: "NR"
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7619` → after: `L7626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7626) · [Before (L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7619)

```diff
-             wb = null !== (Lb = null === (Qb = bb.session) || void 0 === Qb ? void 0 : Qb.gameNameWithVariation) && void 0 !== Lb ? Lb : null;
+             jP = null !== (JP = null === (RP = PP.session) || void 0 === RP ? void 0 : RP.gameNameWithVariation) && void 0 !== JP ? JP : null;
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7625` → after: `L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7632) · [Before (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7625)

```diff
-             (0, RL.j)(Fb, (0, RL.e)(Vb))
+             (0, EJ.l)(gP, (0, EJ.f)(fP))
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7634` → after: `L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7641) · [Before (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7634)

```diff
-             if (Lb.warmBeforeJoin((0, ZV.c)(null !== (Tb = null === (kb = bb.session) || void 0 === kb ? void 0 : kb.gameNameWithVariation) && void 0 !== Tb ? Tb : null), LY.o.Play), bb.session && null !== Ur) {
+             if (JP.warmBeforeJoin((0, Ef.c)(null !== (zP = null === (pP = PP.session) || void 0 === pP ? void 0 : pP.gameNameWithVariation) && void 0 !== zP ? zP : null), JA.o.Play), PP.session && null !== uG) {
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7636` → after: `L7643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7643) · [Before (L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7636)

```diff
-               if ((0, vY.p)("webgpuloss")) {
+               if ((0, EA.h)("webgpuloss")) {
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7639` → after: `L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7646) · [Before (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7639)

```diff
-                 (0, VS.e)((bb => bb.noteWasmJoin(Qb, Lb, Yb)))
+                 (0, wS.d)((PP => PP.noteWasmJoin(RP, JP, AP)))
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7645` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7652) · [Before (L7645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7645)

```diff
-             }] = await QA(Promise.all([(0, yb.g)(Lb), bA(bb), null === rb || void 0 === rb ? void 0 : rb(), um()]), Fb.signal), Yb = bb.session, Vb = Yb ? {
+             }] = await sI(Promise.all([(0, QP.i)(JP), AI(PP), null === GP || void 0 === GP ? void 0 : GP(), Mw()]), gP.signal), AP = PP.session, fP = AP ? {
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7661-L7662` → after: `L7668-L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7668-L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7668-L7669) · [Before (L7661-L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7661-L7662)

```diff
-                 if (!(bb instanceof LL.c)) return bb;
-                 if ("roomError" === bb.stage && null !== Wf) return dm(new LL.c(bb.message, bb.stage, bb.code, Wf), bb);
+                 if (!(PP instanceof JJ.d)) return PP;
+                 if ("roomError" === PP.stage && null !== tl) return RI(new JJ.d(PP.message, PP.stage, PP.code, tl), PP);
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7664` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7671) · [Before (L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7664)

```diff
-                 return void 0 === Lb ? bb : dm(new LL.c(bb.message, bb.stage, Lb.code, null, bb.socketOpened), bb)
+                 return void 0 === JP ? PP : RI(new JJ.d(PP.message, PP.stage, JP.code, null, PP.socketOpened), PP)
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7676-L7677` → after: `L7683-L7684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7683-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7683-L7684) · [Before (L7676-L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7676-L7677)

```diff
-                 game: null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.gameNameWithVariation) && void 0 !== Qb ? Qb : bb.roomName,
-                 lobby: String(null !== Hb && void 0 !== Hb ? Hb : null),
+                 game: null !== (RP = null === fP || void 0 === fP ? void 0 : fP.gameNameWithVariation) && void 0 !== RP ? RP : PP.roomName,
+                 lobby: String(null !== sP && void 0 !== sP ? sP : null),
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7679` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7686) · [Before (L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7679)

```diff
-                 postCookies: null !== (Yb = bb.postCookies) && void 0 !== Yb ? Yb : null
+                 postCookies: null !== (AP = PP.postCookies) && void 0 !== AP ? AP : null
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7687` → after: `L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7694) · [Before (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7687)

```diff
-                 game: null !== (ab = null === (lb = bb.session) || void 0 === lb ? void 0 : lb.gameNameWithVariation) && void 0 !== ab ? ab : "",
+                 game: null !== (LP = null === (HP = PP.session) || void 0 === HP ? void 0 : HP.gameNameWithVariation) && void 0 !== LP ? LP : "",
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7689` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7696) · [Before (L7689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7689)

```diff
-                 rejoinedAt: fb ? wb : null,
+                 rejoinedAt: lP ? jP : null,
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7731` → after: `L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7738) · [Before (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7731)

```diff
-                           console.warn(`${BS} the held seat of a game left while it reconnected couldn't be released`, Vb)
+                           console.warn(`${KS} the held seat of a game left while it reconnected couldn't be released`, fP)
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7736` → after: `L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7743) · [Before (L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7736)

```diff
-                     rU: bb => {
+                     mq: PP => {
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7755-L7756` → after: `L7762-L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7762-L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7762-L7763) · [Before (L7755-L7756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7755-L7756)

```diff
-                         console.warn(`${BS} gave up reconnecting (${Qb.reason}, ${Qb.attempts} attempts)`, Qb.lastError), (0, NY.reportReconnectGaveUp)(Qb, kr);
-                         const Hb = null !== (Yb = null === (Vb = Jf) || void 0 === Vb ? void 0 : Vb.rejoin) && void 0 !== Yb ? Yb : null;
+                         console.warn(`${KS} gave up reconnecting (${RP.reason}, ${RP.attempts} attempts)`, RP.lastError), (0, ZA.reportReconnectGaveUp)(RP, nG);
+                         const sP = null !== (AP = null === (fP = Ol) || void 0 === fP ? void 0 : fP.rejoin) && void 0 !== AP ? AP : null;
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7775-L7777` → after: `L7782-L7784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7782-L7784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7782-L7784) · [Before (L7775-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7775-L7777)

```diff
-               }(mb, bb.endpoint), performance.mark(WH.h), null === (Nb = Fm) || void 0 === Nb || Nb.joined(), null === (sb = wm) || void 0 === sb || sb.joined(), (0, Gb.V)("wasm_joined", wb), Lb.warmBeforeJoin(new Uint32Array, LY.o.Joined), setTimeout((() => {
-                 af === mb && (0, Gb.z)()
-               }), 0), Um(), console.info(`${BS} joined ${bb.roomName} as ${mb.seat.sessionId} at ${Math.round(performance.now())} ms`);
+               }(wP, PP.endpoint), performance.mark(Vs.f), null === (ZP = yw) || void 0 === ZP || ZP.joined(), null === (nP = zw) || void 0 === nP || nP.joined(), (0, yP.D)("wasm_joined", jP), JP.warmBeforeJoin(new Uint32Array, JA.o.Joined), setTimeout((() => {
+                 Dl === wP && (0, yP.n)()
+               }), 0), Ew(), console.info(`${KS} joined ${PP.roomName} as ${wP.seat.sessionId} at ${Math.round(performance.now())} ms`);
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7798` → after: `L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7805) · [Before (L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7798)

```diff
-           kind: "Hb"
+           kind: "NR"
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7804` → after: `L7811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7811) · [Before (L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7804)

```diff
-             console.warn(`${BS} the cached traffic code could not be dropped`, bb)
+             console.warn(`${KS} the cached traffic code could not be dropped`, PP)
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7813-L7814` → after: `L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7820) · [Before (L7813-L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7813-L7814)

```diff
-         const bb = Mb instanceof LL.c && Mb.code === Yb.d.wasmClientNotAllowed.code,
-           Lb = Mb instanceof LL.c && Mb.code === Yb.d.outdatedVersion.code,
+         const PP = OP instanceof JJ.d && OP.code === AP.b.outdatedVersion.code,
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7821` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7827) · [Before (L7821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7821)

```diff
-             bb && (0, qL.F)(), Qb(Mb, performance.now() - Xb)
+             RP(OP, performance.now() - vP)
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7832` → after: `L7838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7838) · [Before (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7832)

```diff
-         wb || Fb.end(), JH.c.releaseHold(Ab);
+         jP || gP.end(), rs.e.releaseHold(IP);
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7851` → after: `L7857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7857) · [Before (L7851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7851)

```diff
-       return (0, RL.t)(Lb), new Promise(((Qb, Yb) => {
+       return (0, EJ.u)(JP), new Promise(((RP, AP) => {
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7853` → after: `L7859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7859) · [Before (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7853)

```diff
-           Yb((0, RL.e)(Lb))
+           AP((0, EJ.f)(JP))
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7874` → after: `L7880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7880) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7874)

```diff
-       }(), null === Pr || Pr.left) || (Pr.left = !0, null === (Vb = (0, yb.e)()) || void 0 === Vb || Vb.socketLeft(), (0, wb.s)({
+       }(), null === mG || mG.left) || (mG.left = !0, null === (fP = (0, QP.h)()) || void 0 === fP || fP.socketLeft(), (0, jP.r)({
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7877` → after: `L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7883) · [Before (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7877)

```diff
-       Nf && (0, RL.j)(Nf, new DOMException("the join was left", "AbortError")), wA(null !== bb), null === (Qb = Ur) || void 0 === Qb || Qb.leave();
+       hl && (0, EJ.l)(hl, new DOMException("the join was left", "AbortError")), zI(null !== PP), null === (RP = uG) || void 0 === RP || RP.leave();
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7879` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7885) · [Before (L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7879)

```diff
-       null !== bb && JH.c.setGame(bb.game), mA(null, null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.controller) && void 0 !== Yb ? Yb : null), null === Hb || void 0 === Hb || Hb.leave(), null === bb && (rA = !0, fA()), FA(0), (0, WL.e)()
+       null !== PP && rs.e.setGame(PP.game), jI(null, null !== (AP = null === PP || void 0 === PP ? void 0 : PP.controller) && void 0 !== AP ? AP : null), null === sP || void 0 === sP || sP.leave(), null === PP && (II = !0, gI()), yI(0), (0, CJ.h)()
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7883` → after: `L7889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7889) · [Before (L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7883)

```diff
-       return null !== Fr && 0 !== (Fr.headerWord(tQ.I.LoadSteps) & tQ.U.PlayerBound) && IF() && !pm.isShown()
+       return null !== pG && 0 !== (pG.headerWord(qR.K.LoadSteps) & qR.V.PlayerBound) && Fg() && !Xw.isShown()
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7889` → after: `L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7895) · [Before (L7889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7889)

```diff
-       return (0, HY.g)(bb, Lb - tf, Lb - Cf)
+       return (0, sA.j)(PP, JP - Bl, JP - Ql)
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7899` → after: `L7905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7905) · [Before (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7899)

```diff
-       null !== Lb && Lb !== Nf && (Mm = document.hidden), null === bb ? om.end() : null === af && om.join(HA), af = bb, Nf = Lb, Jm.joined(bb), null === af && null === Nf || (rA = !1), null === af && null === Nf && JH.c.setGame(void 0)
+       null !== JP && JP !== hl && (ow = document.hidden), null === PP ? Nw.end() : null === Dl && Nw.join(lI), Dl = PP, hl = JP, mw.joined(PP), null === Dl && null === hl || (II = !1), null === Dl && null === hl && rs.e.setGame(void 0)
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7908` → after: `L7914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7914) · [Before (L7908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7908)

```diff
-       return null !== Yr && !tm && null !== Lb && !Lb.isStopped && (!!Yr(LL.h, 0, (0, LL.z)(bb)) && (Af = !0, 0 === bb || rf || sF(Lb, !1, "all"), !0))
+       return null !== lG && !Bw && null !== JP && !JP.isStopped && (!!lG(JJ.f, 0, (0, JJ.v)(PP)) && (zl = !0, 0 === PP || jl || hg(JP, !1, "all"), !0))
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7914` → after: `L7920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7920) · [Before (L7914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7914)

```diff
-       const Qb = null !== (bb = null === (Lb = Jf) || void 0 === Lb ? void 0 : Lb.overflow) && void 0 !== bb ? bb : null;
+       const RP = null !== (PP = null === (JP = Ol) || void 0 === JP ? void 0 : JP.overflow) && void 0 !== PP ? PP : null;
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7923` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7929) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7923)

```diff
-       console.warn(`${BS} the event buffer refused records in ${Lb} frames (categories ${bb})`), tm || (null !== Jf ? TA(Jf, bb, Lb) : null !== Nf && function(bb, Lb, Qb) {
+       console.warn(`${KS} the event buffer refused records in ${JP} frames (categories ${PP})`), Bw || (null !== Ol ? LI(Ol, PP, JP) : null !== hl && function(PP, JP, RP) {
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7926-L7927` → after: `L7932-L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7932-L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7932-L7933) · [Before (L7926-L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7926-L7927)

```diff
-           return null === bb ? "drop" : bb.activated ? "keep" : 0 !== (Lb & tQ.x.NetSession) ? "fail" : "drop"
-         }((null === (Yb = hf) || void 0 === Yb ? void 0 : Yb.join) === bb ? hf : null, Lb);
+           return null === PP ? "drop" : PP.activated ? "keep" : 0 !== (JP & qR.w.NetSession) ? "fail" : "drop"
+         }((null === (AP = Kl) || void 0 === AP ? void 0 : AP.join) === PP ? Kl : null, JP);
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7931` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7937) · [Before (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7931)

```diff
-         } : "fail" === Vb && (0, RL.j)(bb, new Error("the join's net session was lost to an event overflow"))
+         } : "fail" === fP && (0, EJ.l)(PP, new Error("the join's net session was lost to an event overflow"))
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7944` → after: `L7950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7950) · [Before (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7944)

```diff
-         if (0 === (bb & tQ.x.NetSession)) return "none";
+         if (0 === (PP & qR.w.NetSession)) return "none";
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7971` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7977) · [Before (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7971)

```diff
-         "landingPage" === Lb ? (null === Qb || void 0 === Qb || Qb.stopWorkers(), null === Yb || void 0 === Yb || Yb.stopWorker(), null === Vb || void 0 === Vb || Vb.stopWorkers()) : ((0, wL.f)(Lb) || "inGame" === Lb) && (null === Qb || void 0 === Qb || Qb.restartWorkers(), null  … [truncated]
+         "landingPage" === JP ? (null === RP || void 0 === RP || RP.stopWorkers(), null === AP || void 0 === AP || AP.stopWorker(), null === fP || void 0 === fP || fP.stopWorkers()) : ((0, jJ.j)(JP) || "inGame" === JP) && (null === RP || void 0 === RP || RP.restartWorkers(), null  … [truncated]
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7976` → after: `L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7982) · [Before (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7976)

```diff
-       }, wL.c.get("gameState"))
+       }, jJ.e.get("gameState"))
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7990` → after: `L7996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7996) · [Before (L7990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7990)

```diff
-         Yb = null !== (Lb = bb.joinOptions.lobbyName) && void 0 !== Lb ? Lb : null;
+         AP = null !== (JP = PP.joinOptions.lobbyName) && void 0 !== JP ? JP : null;
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7997` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8003) · [Before (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7997)

```diff
-       return Qb.e(138).then((() => Qb(58182))).then((bb => {
+       return RP.e(139).then((() => RP(58610))).then((PP => {
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8003` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8009) · [Before (L8003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8003)

```diff
-         console.warn(`${BS} the cached traffic code could not be dropped`, bb)
+         console.warn(`${KS} the cached traffic code could not be dropped`, PP)
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8023-L8024` → after: `L8029-L8030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8029-L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8029-L8030) · [Before (L8023-L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8023-L8024)

```diff
-       const wb = (0, bL.f)(Lb, (0, nV.g)(bb));
-       if (console.info(`${BS} the game's connection closed with code ${Lb} (${null!==(Sb=wb.name)&&void 0!==Sb?Sb:"unrecognised"})`), Lb === Yb.d.gameOrPluginKick.code || rb || (0, NY.reportDisconnect)(wb, kr, {
+       const jP = (0, PJ.f)(JP, (0, uf.h)(PP));
+       if (console.info(`${KS} the game's connection closed with code ${JP} (${null!==(SP=jP.name)&&void 0!==SP?SP:"unrecognised"})`), JP === AP.b.gameOrPluginKick.code || GP || (0, ZA.reportDisconnect)(jP, nG, {
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8030` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8036) · [Before (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8030)

```diff
-           Qb = new Error(`the game's connection closed with code ${Lb}`),
+           RP = new Error(`the game's connection closed with code ${JP}`),
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8042` → after: `L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8048) · [Before (L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8042)

```diff
-       const Xb = wb.canReconnect ? mb : null,
+       const vP = jP.canReconnect ? wP : null,
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8054` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8060) · [Before (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8054)

```diff
-       JH.c.unwantedLeave(Qb && null !== Lb && 0 === uf.size), null === (Vb = qf) || void 0 === Vb || Vb.abort();
+       rs.e.unwantedLeave(RP && null !== JP && 0 === Ml.size), null === (fP = Cl) || void 0 === fP || fP.abort();
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8061` → after: `L8067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8067) · [Before (L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8061)

```diff
-         const Lb = bb.code === Yb.d.roomOutOfMemory.code;
+         const JP = PP.code === AP.b.roomOutOfMemory.code;
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8063` → after: `L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8069) · [Before (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8063)

```diff
-         const Qb = new zQ.d(HY.c, (() => {
+         const RP = new TR.d(sA.e, (() => {
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8084-L8085` → after: `L8090-L8091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8090-L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8090-L8091) · [Before (L8084-L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8084-L8085)

```diff
-           console.error(`${BS} an unwanted-leave listener threw`, mb)
-         } else eL((0, zL.e)(bb, null !== rb, Qb), Sb.signal).then((Lb => {
+           console.error(`${KS} an unwanted-leave listener threw`, wP)
+         } else iJ((0, TJ.k)(PP, null !== GP, RP), SP.signal).then((JP => {
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8120` → after: `L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8126) · [Before (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8120)

```diff
-           aux: hQ.dc.AdEnd,
+           aux: kR.bc.AdEnd,
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8149` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8155) · [Before (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8149)

```diff
-       if (bb.readyState === WebSocket.CLOSING || bb.readyState === WebSocket.CLOSED) return console.warn(`${BS} a closing or closed socket can't be attached`), null;
+       if (PP.readyState === WebSocket.CLOSING || PP.readyState === WebSocket.CLOSED) return console.warn(`${KS} a closing or closed socket can't be attached`), null;
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8151-L8153` → after: `L8157-L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8157-L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8157-L8159) · [Before (L8151-L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8151-L8153)

```diff
-       if (!Vb || Vb.isStopped) return console.warn(`${BS} no core is running to attach a socket to`), bb.close(), null;
-       if (null === (0, yb.e)()) return console.warn(`${BS} the game has not started to attach a socket to`), bb.close(), null;
-       if (dr > hQ.t) return console.warn(`${BS} this core has attached all the sockets it can; reload to play on`), bb.close(), null;
+       if (!fP || fP.isStopped) return console.warn(`${KS} no core is running to attach a socket to`), PP.close(), null;
+       if (null === (0, QP.h)()) return console.warn(`${KS} the game has not started to attach a socket to`), PP.close(), null;
+       if (fl > kR.s) return console.warn(`${KS} this core has attached all the sockets it can; reload to play on`), PP.close(), null;
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8157` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8163) · [Before (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8157)

```diff
-       if (!WA(Vb, "open", Hb, Yb ? hQ.cc.Resume : 0)) return bb.close(), null;
+       if (!tI(fP, "open", sP, AP ? kR.ac.Resume : 0)) return PP.close(), null;
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8163` → after: `L8169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8169) · [Before (L8163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8163)

```diff
-       const Sb = new XY.c((() => {
+       const SP = new vA.b((() => {
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8185` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8191) · [Before (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8185)

```diff
-             Sb.heard(), rb.token = null !== (Lb = (0, GY.e)(Qb)) && void 0 !== Lb ? Lb : rb.token,
+             SP.heard(), GP.token = null !== (JP = (0, yA.b)(RP)) && void 0 !== JP ? JP : GP.token,
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8188` → after: `L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8194) · [Before (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8188)

```diff
-                   bb.rings.net.writeFrame(Lb, Qb) || bb.crash(LY.u, `a socket frame of ${Qb.byteLength} bytes did not fit the net-in ring`)
+                   PP.rings.net.writeFrame(JP, RP) || PP.crash(JA.z, `a socket frame of ${RP.byteLength} bytes did not fit the net-in ring`)
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8197` → after: `L8203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8203) · [Before (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8197)

```diff
-           Yb || (0, Gb.V)("wasm_socket_open", performance.now());
+           AP || (0, yP.D)("wasm_socket_open", performance.now());
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8207` → after: `L8213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8213) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8207)

```diff
-       return bb.addEventListener("message", fb), bb.addEventListener("open", mb), bb.addEventListener("close", Ab), Pr = rb, null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.socketAttached(Hb), (0, wb.s)({
+       return PP.addEventListener("message", lP), PP.addEventListener("open", wP), PP.addEventListener("close", IP), mG = GP, null === (JP = (0, QP.h)()) || void 0 === JP || JP.socketAttached(sP), (0, jP.r)({
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8231-L8232` → after: `L8237-L8238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8237-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8237-L8238) · [Before (L8231-L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8231-L8232)

```diff
-         token: `${Yb.roomId}:${Lb.token}`
-       }), WA(bb, "close", Lb.conn), null === (Qb = (0, yb.e)()) || void 0 === Qb || Qb.socketDetached(Lb.conn), !0
+         token: `${AP.roomId}:${JP.token}`
+       }), tI(PP, "close", JP.conn), null === (RP = (0, QP.h)()) || void 0 === RP || RP.socketDetached(JP.conn), !0
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8241` → after: `L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8247) · [Before (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8241)

```diff
-         zA: Sb,
+         held: SP,
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8247` → after: `L8253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8253) · [Before (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8247)

```diff
-       console.warn(`${BS} the game's connection ${Vb?"went silent":`dropped with code ${Qb}`}, holding it`);
+       console.warn(`${KS} the game's connection ${fP?"went silent":`dropped with code ${RP}`}, holding it`);
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8255` → after: `L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8261) · [Before (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8255)

```diff
-         token: `${Sb.roomId}:${rb}`
+         token: `${SP.roomId}:${GP}`
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8263-L8264` → after: `L8269-L8270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8269-L8270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8269-L8270) · [Before (L8263-L8264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8263-L8264)

```diff
-       return null === Qb || null === Vb || tm || bb.left || Vb.conn !== bb.conn || null === Hb || "" === Hb ? null : (0, Yb.g)(Lb) && Qb.resume.canHoldSeat() ? {
-         zA: Qb,
+       return null === RP || null === fP || Bw || PP.left || fP.conn !== PP.conn || null === sP || "" === sP ? null : (0, AP.f)(JP) && RP.resume.canHoldSeat() ? {
+         held: RP,
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8273` → after: `L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8279) · [Before (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8273)

```diff
-       null === (Qb = (0, yb.e)()) || void 0 === Qb || Qb.closeGame(bb), (0, qH.d)().close(bb), Lb || (0, wb.s)({
+       null === (RP = (0, QP.h)()) || void 0 === RP || RP.closeGame(PP), (0, Ms.e)().close(PP), JP || (0, jP.r)({
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8281-L8282` → after: `L8287-L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8287-L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8287-L8288) · [Before (L8281-L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8281-L8282)

```diff
-       const Lb = (0, yb.e)();
-       tm || null === Lb || Lb.rU(bb) ? Ef = null : performance.now() - Ff.pause >= RS && (Ff.pause = performance.now(), console.warn(`${BS} the cmd ring had no room for SetPaused(${bb}): written before the next frame`))
+       const JP = (0, QP.h)();
+       Bw || null === JP || JP.mq(PP) ? ql = null : performance.now() - pl.pause >= AG && (pl.pause = performance.now(), console.warn(`${KS} the cmd ring had no room for SetPaused(${PP}): written before the next frame`))
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8295` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8301) · [Before (L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8295)

```diff
-       bb.heldConn = 0, bb.pendingHold = null, ef === bb && (ef = null), "left" === Lb ? bb.resume.leave() : bb.resume.dispose(), 0 === If || (null === (Qb = Pr) || void 0 === Qb ? void 0 : Qb.conn) !== If || "left" === Lb && (null === (Yb = af) || void 0 === Yb ? void 0 : Yb.conn … [truncated]
+       PP.heldConn = 0, PP.pendingHold = null, rl === PP && (rl = null), "left" === JP ? PP.resume.leave() : PP.resume.dispose(), 0 === kl || (null === (RP = mG) || void 0 === RP ? void 0 : RP.conn) !== kl || "left" === JP && (null === (AP = Dl) || void 0 === AP ? void 0 : AP.conn … [truncated]
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8316` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8322) · [Before (L8316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8316)

```diff
-       of = Qb ? bb.conn : 0, pf = Qb || Mf.has(bb.conn) ? 0 : bb.conn, Ib.admitted(), bb.conn === If && (If = 0);
+       cl = RP ? PP.conn : 0, ol = RP || Nl.has(PP.conn) ? 0 : PP.conn, oP.admitted(), PP.conn === kl && (kl = 0);
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8324` → after: `L8330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8330) · [Before (L8324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8324)

```diff
-       (null === Qb || void 0 === Qb ? void 0 : Qb.conn) === bb && (Qb.left = !0, null === (Lb = (0, yb.e)()) || void 0 === Lb || Lb.socketLeft(), (0, wb.s)({
+       (null === RP || void 0 === RP ? void 0 : RP.conn) === PP && (RP.left = !0, null === (JP = (0, QP.h)()) || void 0 === JP || JP.socketLeft(), (0, jP.r)({
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8328` → after: `L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8334) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8328)

```diff
-       }), LL.g) : oA())
+       }), JJ.e) : NI())
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8338` → after: `L8344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8344) · [Before (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8338)

```diff
-         Vb = "open" === Lb ? Hb.writeOpen(Qb, Yb) : Hb.writeClose(Qb, Yb), Vb || bb.crash(LY.u, `a socket ${Lb} did not fit the net-in ring`)
+         fP = "open" === JP ? sP.writeOpen(RP, AP) : sP.writeClose(RP, AP), fP || PP.crash(JA.z, `a socket ${JP} did not fit the net-in ring`)
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8353` → after: `L8359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8359) · [Before (L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8353)

```diff
-       return (0, dQ.k)(bb) && (0, dQ.m)(bb)
+       return (0, uR.l)(PP) && (0, uR.n)(PP)
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8358-L8361` → after: `L8364-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8364-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8364-L8367) · [Before (L8358-L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8358-L8361)

```diff
-       const Qb = (0, dQ.m)(bb),
-         Yb = Qb ? (0, dQ.qb)() : "",
-         Vb = Lb || (0, dQ.hb)(Yb) ? "blockedAfterLoss" : Qb ? "noContext" : "unsupported",
-         Hb = `No WebGPU or WebGL2, and WebGL1 lacks ${bb.missing.join(", ")}`;
+       const RP = (0, uR.n)(PP),
+         AP = RP ? (0, uR.fb)() : "",
+         fP = JP || (0, uR._)(AP) ? "blockedAfterLoss" : RP ? "noContext" : "unsupported",
+         sP = `No WebGPU or WebGL2, and WebGL1 lacks ${PP.missing.join(", ")}`;
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8364` → after: `L8370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8370) · [Before (L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8364)

```diff
-         detail: "" === Yb ? Hb : `${Hb}; ${Yb}`,
+         detail: "" === AP ? sP : `${sP}; ${AP}`,
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8373` → after: `L8379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8379) · [Before (L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8373)

```diff
-       console.warn(`${BS} ${bb}: reloading once more onto the wasm client`), (0, OH.p)(), (0, NY.flushCrashReports)(FL.b).then(FL.h, FL.h)
+       console.warn(`${KS} ${PP}: reloading once more onto the wasm client`), (0, ds.q)(), (0, ZA.flushCrashReports)(gJ.b).then(gJ.h, gJ.h)
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8377` → after: `L8383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8383) · [Before (L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8377)

```diff
-       return Em && "address" !== qL.x.reason
+       return qw && "address" !== dJ.v.reason
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8390` → after: `L8396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8396) · [Before (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8390)

```diff
-       return null !== (bb = null === (Lb = Xr) || void 0 === Lb || null === (Qb = Lb.textures) || void 0 === Qb ? void 0 : Qb.files()) && void 0 !== bb ? bb : null
+       return null !== (PP = null === (JP = LG) || void 0 === JP || null === (RP = JP.textures) || void 0 === RP ? void 0 : RP.files()) && void 0 !== PP ? PP : null
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8395` → after: `L8401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8401) · [Before (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8395)

```diff
-         null !== Lb && Promise.all([Promise.all([Qb.e(259), Qb.e(59)]).then((() => Qb(58235))), (0, OH.L)()]).then((bb => {
+         null !== JP && Promise.all([Promise.all([RP.e(260), RP.e(59)]).then((() => RP(58646))), (0, ds.Q)()]).then((PP => {
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8399-L8401` → after: `L8405-L8407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8405-L8407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8405-L8407) · [Before (L8399-L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8399-L8401)

```diff
-           const Vb = null === Yb || (0, dQ.k)(Yb) ? "webgl" : Yb.backend;
-           Qb(Lb, gH.f, Vb, (bb => {
-             gH.f.setPageFiles(bb)
+           const fP = null === AP || (0, uR.l)(AP) ? "webgl" : AP.backend;
+           RP(JP, Os.d, fP, (PP => {
+             Os.d.setPageFiles(PP)
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8404` → after: `L8410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8410) · [Before (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8404)

```diff
-           console.warn(`${BS} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, Lb), bb()
+           console.warn(`${KS} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, JP), PP()
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8410` → after: `L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8416) · [Before (L8410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8410)

```diff
-       console.warn(`${BS} ${bb}`, Lb)
+       console.warn(`${KS} ${PP}`, JP)
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8415` → after: `L8421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8421) · [Before (L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8415)

```diff
-         load: bb => Promise.all([Qb.e(259), Qb.e(75)]).then((() => Qb(58242))).then((Lb => {
+         load: PP => Promise.all([RP.e(260), RP.e(75)]).then((() => RP(58653))).then((JP => {
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8421-L8422` → after: `L8427-L8428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8427-L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8427-L8428) · [Before (L8421-L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8421-L8422)

```diff
-         store: XQ.f,
-         FF: bb => {
+         store: vR.g,
+         xg: PP => {
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8461` → after: `L8467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8467) · [Before (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8461)

```diff
-       }((bb => (0, ML.l)(bb) ? HF().request() : HF().forJoin()), bS.e, VF),
+       }((PP => (0, OJ.o)(PP) ? lg().request() : lg().forJoin()), sS.d, Gg),
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8498` → after: `L8504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8504) · [Before (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8498)

```diff
-             return null !== (bb = null === (Lb = Ur) || void 0 === Lb ? void 0 : Lb.reachInJoinedGame()) && void 0 !== bb ? bb : null
+             return null !== (PP = null === (JP = uG) || void 0 === JP ? void 0 : JP.reachInJoinedGame()) && void 0 !== PP ? PP : null
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8500` → after: `L8506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8506) · [Before (L8500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8500)

```diff
-           jT: () => cr,
+           bz: () => tG,
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8505` → after: `L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8511) · [Before (L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8505)

```diff
-             return null !== (bb = null === (Lb = Mr) || void 0 === Lb ? void 0 : Lb.takeFailedMeshJobs()) && void 0 !== bb ? bb : 0
+             return null !== (PP = null === (JP = cG) || void 0 === JP ? void 0 : JP.takeFailedMeshJobs()) && void 0 !== PP ? PP : 0
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8514` → after: `L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8520) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8514)

```diff
-           RD: bb => {
+           Aq: PP => {
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8516` → after: `L8522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8522) · [Before (L8516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8516)

```diff
-             return null !== (Lb = null === (Qb = Rf) || void 0 === Qb || null === (Yb = Qb.RD) || void 0 === Yb ? void 0 : Yb.call(Qb, bb)) && void 0 !== Lb ? Lb : -1
+             return null !== (JP = null === (RP = Jw) || void 0 === RP || null === (AP = RP.Aq) || void 0 === AP ? void 0 : AP.call(RP, PP)) && void 0 !== JP ? JP : -1
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8520` → after: `L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8526) · [Before (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8520)

```diff
-         console.error(`${BS} the frame telemetry didn't start`, Hb)
+         console.error(`${KS} the frame telemetry didn't start`, sP)
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8527-L8528` → after: `L8533-L8534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8533-L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8533-L8534) · [Before (L8527-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8527-L8528)

```diff
-         const Hb = Zf && null !== (Qb = null === (Yb = Fr) || void 0 === Yb || null === (Vb = Yb.lastHeader) || void 0 === Vb ? void 0 : Vb.renderPending) && void 0 !== Qb ? Qb : 0;
-         (0, gV.h)(Lb, bb, XF() && !(null !== cH), Hb)
+         const sP = El && null !== (RP = null === (AP = pG) || void 0 === AP || null === (fP = AP.lastHeader) || void 0 === fP ? void 0 : fP.renderPending) && void 0 !== RP ? RP : 0;
+         (0, Yf.g)(JP, PP, pg() && !(null !== ts), sP)
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8530` → after: `L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8536) · [Before (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8530)

```diff
-         (0, gV.w)(), console.error(`${BS} the quality steps stopped`, Hb)
+         (0, Yf.x)(), console.error(`${KS} the quality steps stopped`, sP)
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8544` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8550) · [Before (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8544)

```diff
-       console.error(`${BS} the frame telemetry threw: it stops`, bb)
+       console.error(`${KS} the frame telemetry threw: it stops`, PP)
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8549-L8550` → after: `L8555-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8555-L8556) · [Before (L8549-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8549-L8550)

```diff
-       if ((0, qH.d)().fire(bb), "message" === bb.type) {
-         if (ff++, bb.Nm === hQ.Pc.ERROR && null !== Nf) {
+       if ((0, Ms.e)().fire(PP), "message" === PP.type) {
+         if (vl++, PP.GI === kR.Ic.ERROR && null !== hl) {
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8557` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8563) · [Before (L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8557)

```diff
-         } else if (bb.Nm === tQ.$b.ResumeComplete) {
+         } else if (PP.GI === qR.pc.ResumeComplete) {
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8559` → after: `L8565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8565) · [Before (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8559)

```diff
-           jf = bb.conn, bb.conn === of && (of = 0, pf = Mf.has(bb.conn) ? 0 : bb.conn), null === (Sb = ef) || void 0 === Sb || Sb.resume.onResumeComplete(bb.conn)
+           Fl = PP.conn, PP.conn === cl && (cl = 0, ol = Nl.has(PP.conn) ? 0 : PP.conn), null === (SP = rl) || void 0 === SP || SP.resume.onResumeComplete(PP.conn)
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8563` → after: `L8569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8569) · [Before (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8563)

```diff
-       bb.phase === hQ.A.Left ? mf = bb.conn : bb.phase === hQ.A.Activated && (null === (Lb = hf) || void 0 === Lb ? void 0 : Lb.conn) === bb.conn ? hf.activated = !0 : bb.phase === hQ.A.Resumed ? function(bb) {
+       PP.phase === kR.z.Left ? yl = PP.conn : PP.phase === kR.z.Activated && (null === (JP = Kl) || void 0 === JP ? void 0 : JP.conn) === PP.conn ? Kl.activated = !0 : PP.phase === kR.z.Resumed ? function(PP) {
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8568` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8574) · [Before (L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8568)

```diff
-         console.info(`${BS} the game resumed on conn ${bb}, waiting for its InitialInfo`);
+         console.info(`${KS} the game resumed on conn ${PP}, waiting for its InitialInfo`);
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8577` → after: `L8583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8583) · [Before (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8577)

```diff
-       }(bb.conn) : bb.phase === hQ.A.Held ? function(bb) {
+       }(PP.conn) : PP.phase === kR.z.Held ? function(PP) {
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8580-L8581` → after: `L8586-L8587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8586-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8586-L8587) · [Before (L8580-L8581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8580-L8581)

```diff
-           Yb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.pendingHold) && void 0 !== Lb ? Lb : null;
-         if (null !== Qb && null !== Yb && Yb.conn === bb) return Qb.pendingHold = null, Qb.heldConn = bb, If = 0, console.warn(`${BS} the core holds the game, reconnecting`), void Qb.resume.onDropped(Yb.token);
+           AP = null !== (JP = null === RP || void 0 === RP ? void 0 : RP.pendingHold) && void 0 !== JP ? JP : null;
+         if (null !== RP && null !== AP && AP.conn === PP) return RP.pendingHold = null, RP.heldConn = PP, kl = 0, console.warn(`${KS} the core holds the game, reconnecting`), void RP.resume.onDropped(AP.token);
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8585` → after: `L8591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8591) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8585)

```diff
-           null === Lb || Lb.isStopped || (console.info(`${BS} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), WA(Lb, "close", bb))
+           null === JP || JP.isStopped || (console.info(`${KS} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), tI(JP, "close", PP))
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8587` → after: `L8593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8593) · [Before (L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8587)

```diff
-       }(bb.conn) : bb.phase === hQ.A.Closed && (null === (Qb = ef) || void 0 === Qb || null === (Yb = Qb.pendingHold) || void 0 === Yb ? void 0 : Yb.conn) === bb.conn && (ef.heldConn === bb.conn ? function(bb) {
+       }(PP.conn) : PP.phase === kR.z.Closed && (null === (RP = rl) || void 0 === RP || null === (AP = RP.pendingHold) || void 0 === AP ? void 0 : AP.conn) === PP.conn && (rl.heldConn === PP.conn ? function(PP) {
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8590` → after: `L8596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8596) · [Before (L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8590)

```diff
-         CA(bb, "refused"), console.info(`${BS} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
+         BI(PP, "refused"), console.info(`${KS} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8593-L8596` → after: `L8599-L8602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8599-L8602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8599-L8602) · [Before (L8593-L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8593-L8596)

```diff
-       }(ef) : ef.pendingHold = null), bb.phase !== hQ.A.Held && bb.phase !== hQ.A.Left && bb.phase !== hQ.A.Closed || (Mf.add(bb.conn), bb.conn === pf && (pf = 0));
-       const rb = Object.keys(hQ.A).find((Lb => hQ.A[Lb] === bb.phase)),
-         fb = 0 === bb.code ? "" : ` (code ${bb.code})`;
-       console.info(`${BS} conn ${bb.conn}: ${null!==rb&&void 0!==rb?rb:bb.phase}${fb}, ${ff} raw messages so far`), (null === (Vb = af) || void 0 === Vb ? void 0 : Vb.conn) !== bb.conn || bb.phase !== hQ.A.Left && bb.phase !== hQ.A.Closed || AA(null), zf !== bb.conn || bb.phase ! … [truncated]
+       }(rl) : rl.pendingHold = null), PP.phase !== kR.z.Held && PP.phase !== kR.z.Left && PP.phase !== kR.z.Closed || (Nl.add(PP.conn), PP.conn === ol && (ol = 0));
+       const GP = Object.keys(kR.z).find((JP => kR.z[JP] === PP.phase)),
+         lP = 0 === PP.code ? "" : ` (code ${PP.code})`;
+       console.info(`${KS} conn ${PP.conn}: ${null!==GP&&void 0!==GP?GP:PP.phase}${lP}, ${vl} raw messages so far`), (null === (fP = Dl) || void 0 === fP ? void 0 : fP.conn) !== PP.conn || PP.phase !== kR.z.Left && PP.phase !== kR.z.Closed || vI(null), il !== PP.conn || PP.phase ! … [truncated]
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8600` → after: `L8606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8606) · [Before (L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8600)

```diff
-         (0, CQ.l)(mb, `${BS} a connection listener threw`)
+         (0, eR.l)(wP, `${KS} a connection listener threw`)
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8607` → after: `L8613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8613) · [Before (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8607)

```diff
-       (0, OH.p)(), Im.forget(), null === af && null === Nf || (0, EY.f)(), queueMicrotask((() => {
+       (0, ds.q)(), kw.forget(), null === Dl && null === hl || (0, NA.h)(), queueMicrotask((() => {
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8611` → after: `L8617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8617) · [Before (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8611)

```diff
-           console.warn(`${BS} stopping before the reload threw`, bb)
+           console.warn(`${KS} stopping before the reload threw`, PP)
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8633` → after: `L8639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8639) · [Before (L8633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8633)

```diff
-         Hb && "all" !== Yb && !document.hidden && uF("backlog", `a shown tab's net-in is ${bb.rings.net.cursor} bytes behind: one frame reads it all`);
+         sP && "all" !== AP && !document.hidden && Cg("backlog", `a shown tab's net-in is ${PP.rings.net.cursor} bytes behind: one frame reads it all`);
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8639` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8645) · [Before (L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8639)

```diff
-           hA(), bf = performance.now(), mf = null, Af = !1, (0, cb.N)(), null === (Hb = Br) || void 0 === Hb || Hb.beforeFrame(), CV(bf, bb), (0, cb.E)(bf, PF), Sf = !0;
+           dI(), sl = performance.now(), yl = null, zl = !1, (0, BP.M)(), null === (sP = KG) || void 0 === sP || sP.beforeFrame(), Bf(sl, PP), (0, BP.G)(sl, ig), gl = !0;
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8648` → after: `L8654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8654) · [Before (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8648)

```diff
-           Hm.observe(null !== (Sb = null === (rb = bb.lastHeader) || void 0 === rb ? void 0 : rb.chunksCancelled) && void 0 !== Sb ? Sb : 0);
+           lw.observe(null !== (SP = null === (GP = PP.lastHeader) || void 0 === GP ? void 0 : GP.chunksCancelled) && void 0 !== SP ? SP : 0);
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8650` → after: `L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8656) · [Before (L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8650)

```diff
-             Xb = (0, AQ.e)(wb);
+             vP = (0, IR.c)(jP);
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8665` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8671) · [Before (L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8665)

```diff
-           null !== mf && (null === Tb || void 0 === Tb ? void 0 : Tb.conn) === mf && BF(Tb, LL.l);
+           null !== yl && (null === zP || void 0 === zP ? void 0 : zP.conn) === yl && eg(zP, JJ.j);
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8667` → after: `L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8673) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8667)

```diff
-             const Lb = Jm.frame(gm, bb.headerWord(tQ.I.LoadSteps));
+             const JP = mw.frame(Ww, PP.headerWord(qR.K.LoadSteps));
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8670` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8676) · [Before (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8670)

```diff
-               af === Lb && gm !== Lb && (0, Gb.F)()
+               Dl === JP && Ww !== JP && (0, yP.s)()
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8674-L8675` → after: `L8680-L8681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8680-L8681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8680-L8681) · [Before (L8674-L8675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8674-L8675)

```diff
-             const Lb = 0 !== (bb.headerWord(tQ.I.LoadSteps) & tQ.U.JoinPreload);
-             Lb !== xf && (xf = Lb, (0, NY.setCrashAdPreload)(Lb), (0, JY.L)())
+             const JP = 0 !== (PP.headerWord(qR.K.LoadSteps) & qR.V.JoinPreload);
+             JP !== Yl && (Yl = JP, (0, ZA.setCrashAdPreload)(JP), (0, YA.H)())
```
