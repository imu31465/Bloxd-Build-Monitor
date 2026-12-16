# Changed — Bundle Modifications Report (Part 076 / 080)

- **Updated at**: `2026-12-17T01:00 JST`
- **Part**: `76 / 80` (**342** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 075](part-075.md) · [Part 077 →](part-077.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/bloxd.io/main.js` (2220 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 519. `bundles/bloxd.io/main.js` (Changed code · before: `L12892-L12904` → after: `L12906-L12917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12906-L12917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12906-L12917) · [Before (L12892-L12904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12892-L12904)

```diff
-             for (AD(DD[XD[12]] = XD[2], DD[XD[5]] = 'G;VgpHJ`Q~dmhru@x{T3Z28S],I)Uo9vlMO_^tD%YsjCn56[Ny}!.EBw4*WaA|FLX>+f</&P(R:qi$K#=b1e"k?7zc0', DD[XD[0]] = "" + (DD[XD[1]] || ""), DD[XD[4]] = DD[XD[0]].length, DD[XD[10]] = [], DD[XD[8]] = XD[1], DD[XD[9]] = XD[1], DD[XD[7]] =  … [truncated]
-               if (DD[XD[6]] = DD[XD[5]].indexOf(DD[XD[0]][DD[XD[3]]]), DD[XD[6]] !== -XD[2])
-                 if (DD[XD[7]] < XD[1]) DD[XD[7]] = DD[XD[6]];
-                 else {
-                   AD(DD[XD[7]] += 91 * DD[XD[6]], DD[XD[8]] |= DD[XD[7]] << DD[XD[9]], DD[XD[9]] += (8191 & DD[XD[7]]) > 88 ? 13 : 14);
-                   do {
-                     AD(DD[XD[10]].push(DD[XD[8]] & XD[11]), DD[XD[8]] >>= XD[3], DD[XD[9]] -= XD[3])
-                   } while (DD[XD[9]] > XD[7]);
-                   DD[XD[7]] = -XD[2]
-                 } return DD[XD[7]] > -XD[2] && DD[XD[10]].push((DD[XD[8]] | DD[XD[7]] << DD[XD[9]]) & XD[11]),
-               function(...DD) {
-                 return DD[XD[12]] = XD[2], typeof gD !== XD[13] && gD ? (new gD).decode(new vD(DD[XD[1]])) : typeof PD !== XD[13] && PD ? PD.from(DD[XD[1]]).toString("utf-8") : QD(DD[XD[1]])
-               }(DD[XD[10]])
+             return II[lI[13]] = lI[2], typeof SI[II[lI[1]]] === lI[16] ? SI[II[lI[1]]] = function(...II) {
+               for (IJ(II[lI[13]] = lI[2], II[lI[5]] = 'TCnB~FtrHNwv32fpV[u{zQG.yaSeW(Xc04J$_U1l"8;|*s}k>`bjhI=ZRAK?g:i9M6xLo5&E#Y^]D@<!PO,dm+%/)7q', II[lI[0]] = "" + (II[lI[1]] || ""), II[lI[4]] = II[lI[0]].length, II[lI[10]] = [], II[lI[8]] = lI[1], II[-lI[9]] = lI[1], II[lI[7]] … [truncated]
+                 if (II[lI[6]] = II[lI[5]].indexOf(II[lI[0]][II[lI[3]]]), II[lI[6]] !== -lI[2])
+                   if (II[lI[7]] < lI[1]) II[lI[7]] = II[lI[6]];
+                   else {
+                     IJ(II[lI[7]] += II[lI[6]] * lI[31], II[lI[8]] |= II[lI[7]] << II[-lI[9]], II[-lI[9]] += (II[lI[7]] & lI[34]) > lI[35] ? lI[36] : lI[37]);
+                     do {
+                       IJ(II[lI[10]].push(II[lI[8]] & lI[12]), II[lI[8]] >>= lI[11], II[-lI[9]] -= lI[11])
+                     } while (II[-lI[9]] > lI[24]);
+                     II[lI[7]] = -lI[2]
+                   } return II[lI[7]] > -lI[2] && II[lI[10]].push((II[lI[8]] | II[lI[7]] << II[-lI[9]]) & lI[12]), zI(II[lI[10]])
+             }(TI[II[lI[1]]]) : SI[II[lI[1]]]
```

#### 520. `bundles/bloxd.io/main.js` (Changed code · before: `L12908` → after: `L12921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12921) · [Before (L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12908)

```diff
-             return DD[XD[12]] = XD[2], typeof RD[DD[XD[1]]] === XD[13] ? RD[DD[XD[1]]] = wD(HD[DD[XD[1]]]) : RD[DD[XD[1]]]
+             return II[lI[13]] = lI[2], typeof aI !== lI[16] && aI ? (new aI).decode(new OI(II[lI[1]])) : typeof YI !== lI[16] && YI ? YI.from(II[lI[1]]).toString("utf-8") : UI(II[lI[1]])
```

#### 521. `bundles/bloxd.io/main.js` (Changed code · before: `L12920` → after: `L12935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12935) · [Before (L12920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12920)

```diff
-                 colour: FD ? jD.u[FD] : void 0
+                 colour: iI ? xI.v[iI] : void 0
```

#### 522. `bundles/bloxd.io/main.js` (Changed code · before: `L12927` → after: `L12942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12942) · [Before (L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12927)

```diff
-             return DD > 999999 ? `${(DD/1e6).toFixed(JD)}m` : DD > 999 ? `${(DD/1e3).toFixed(JD)}k` : DD.toString()
+             return II > 999999 ? `${(II/1e6).toFixed(JI)}m` : II > 999 ? `${(II/1e3).toFixed(JI)}k` : II.toString()
```

#### 523. `bundles/bloxd.io/main.js` (Changed code · before: `L12929-L12930` → after: `L12944-L12945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12944-L12945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12944-L12945) · [Before (L12929-L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12929-L12930)

```diff
-           AD(RD = {}, HD = ["j*^d7ifoXEu#`1HC6*YJ6<nh2B,gNeTYIoY9Lw|[jZ", "xBAdwWv_Oh=6_Vy%<S_o>%_LwrL6`1rZ3IXR?.d&/3yv_1D]7G", "e,FwDkgLFT!Fh[IU~6RlDB=6@LP_;", "~t{Bz[E`[@OFOy=OTB6i$iX9bT,)2(O{:a,q,k7{642/tx{O^:t:`wskDX2#;", "H*HvZ}9.@hyR)14O_gw~5<^^@Ahd6,n,Hh$}r", '2:#.]eL!raIN … [truncated]
-             var DD, JD, FD, kD = [function() {
+           IJ(SI = {}, TI = ["bU2^!A+2HZ}~%`OlZ>UZ{", "pA{#Z,^}>N?$?foU==MYB^*y#2", 'EsKI"$B8Q={#SF)8ic$(9}W%e[U>qan[bB4t*P3}{=*Ph~', 'SJe@S?Fr<?4fa>%V/>QW`&GHpuN]jp,"qlsr<O/AsH=&@~`JF|Oj^A<y~', "TQtDgl&uiR2#;1%G@6l`*,@8kQ6&zgg_A>_(KKU2B{)CC", "tEob8=|kb{6feb>JbjBwE!_unN#a<5X(lSG~ … [truncated]
+             IJ(II[lI[13]] = lI[1], II[-lI[15]] = [function() {
```

#### 524. `bundles/bloxd.io/main.js` (Changed code · before: `L12938-L12939` → after: `L12953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12953) · [Before (L12938-L12939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12938-L12939)

```diff
-             }];
-             AD(DD = void 0, JD = []);
+             }], II[lI[2]] = lI[17], II[lI[0]] = []);
```

#### 525. `bundles/bloxd.io/main.js` (Changed code · before: `L12941` → after: `L12955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12955) · [Before (L12941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12941)

```diff
-               AD(DD = Object, JD[XD[20]]("".__proto__.constructor.name))
+               IJ(II[lI[2]] = Object, II[lI[0]][lI[26]]("".__proto__.constructor.name))
```

#### 526. `bundles/bloxd.io/main.js` (Changed code · before: `L12943-L12947` → after: `L12957-L12960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12957-L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12957-L12960) · [Before (L12943-L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12943-L12947)

```diff
-             DD: for (FD = XD[1]; FD < kD[XD[12]]; FD++) try {
-               var sD;
-               for (DD = kD[FD](), sD = XD[1]; sD < JD[XD[12]]; sD++)
-                 if (typeof DD[JD[sD]] === XD[13]) continue DD;
-               return DD
+             II: for (II[lI[14]] = lI[1]; II[lI[14]] < II[-lI[15]][lI[13]]; II[lI[14]]++) try {
+               for (II[lI[2]] = II[-lI[15]][II[lI[14]]](), II[lI[10]] = lI[1]; II[lI[10]] < II[lI[0]][lI[13]]; II[lI[10]]++)
+                 if (typeof II[lI[2]][II[lI[0]][II[lI[10]]]] === lI[16]) continue II;
+               return II[lI[2]]
```

#### 527. `bundles/bloxd.io/main.js` (Changed code · before: `L12949-L12951` → after: `L12962-L12964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12962-L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12962-L12964) · [Before (L12949-L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12949-L12951)

```diff
-             return DD || this
-           }() || {}, gD = oD.TextDecoder, vD = oD.Uint8Array, PD = oD.jj, lD = oD.String || String, OD = oD.Array || Array, QD = function(...DD) {
-             return AD(DD[XD[12]] = XD[1], DD[XD[5]] = new OD(128), DD[XD[2]] = lD[XD[18]] || lD.fromCharCode, DD[XD[0]] = []),
+             return II[lI[2]] || this
+           }() || {}, aI = dI.TextDecoder, OI = dI.Uint8Array, YI = dI.ux, RI = dI.String || String, QI = dI.Array || Array, UI = function(...II) {
+             return IJ(II[lI[13]] = lI[1], II[lI[5]] = new QI(lI[18]), II[lI[2]] = RI[lI[23]] || RI.fromCharCode, II[-lI[19]] = []),
```

#### 528. `bundles/bloxd.io/main.js` (Changed code · before: `L12953-L12954` → after: `L12966-L12967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12966-L12967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12966-L12967) · [Before (L12953-L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12953-L12954)

```diff
-                 for (AD(JD[XD[12]] = XD[2], JD[XD[5]] = XD[14], JD[XD[0]] = XD[14], JD[-XD[16]] = JD[XD[1]][XD[12]], DD[XD[0]][XD[12]] = XD[1]), JD[-XD[15]] = XD[1]; JD[-XD[15]] < JD[-XD[16]];) AD(JD[XD[0]] = JD[XD[1]][JD[-XD[15]]++], JD[XD[0]] <= 127 ? JD[XD[5]] = JD[XD[0]] : JD … [truncated]
-                 return DD[XD[0]].join("")
+                 for (IJ(JI[lI[13]] = lI[2], JI[lI[5]] = lI[17], JI[lI[0]] = lI[17], JI[lI[18]] = JI[lI[1]][lI[13]], II[-lI[19]][lI[13]] = lI[1]), JI[lI[20]] = lI[1]; JI[lI[20]] < JI[lI[18]];) IJ(JI[lI[0]] = JI[lI[1]][JI[lI[20]]++], JI[lI[0]] <= 127 ? JI[lI[5]] = JI[lI[0]] : JI[lI … [truncated]
+                 return II[-lI[19]].join("")
```

#### 529. `bundles/bloxd.io/main.js` (Changed code · before: `L12956` → after: `L12969-L13001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12969-L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L12969-L13001) · [Before (L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12956)

```diff
-           }()), aD = Math[WD(123)](111 * Math[WD(124)](eD[XD[8]] * (eD[XD[8]] - XD[2]))) + 165;
+           }()), vI(81) + "y" in BI && function(...II) {
+             function JI(...II) {
+               for (IJ(II[lI[13]] = lI[2], II[lI[2]] = '4}*h/kAg$dGX69#Tte;l,_21f0PLS7sij%]8"B5aq@YC:H{)V(nKz|`&M!yONxRWrJ+w<ZU?D~3ovE^cIpbuF=Q>[m.', II[lI[27]] = "" + (II[lI[1]] || ""), II[lI[29]] = II[lI[27]].length, II[lI[38]] = [], II[lI[32]] = lI[1], II[lI[33]] = lI[1], II[lI … [truncated]
+                 if (II[lI[30]] = II[lI[2]].indexOf(II[lI[27]][II[-lI[28]]]), II[lI[30]] !== -lI[2])
+                   if (II[lI[7]] < lI[1]) II[lI[7]] = II[lI[30]];
+                   else {
+                     IJ(II[lI[7]] += II[lI[30]] * lI[31], II[lI[32]] |= II[lI[7]] << II[lI[33]], II[lI[33]] += (II[lI[7]] & lI[34]) > lI[35] ? lI[36] : lI[37]);
+                     do {
+                       IJ(II[lI[38]].push(II[lI[32]] & lI[12]), II[lI[32]] >>= lI[11], II[lI[33]] -= lI[11])
+                     } while (II[lI[33]] > lI[24]);
+                     II[lI[7]] = -lI[2]
+                   } return II[lI[7]] > -lI[2] && II[lI[38]].push((II[lI[32]] | II[lI[7]] << II[lI[33]]) & lI[12]), zI(II[lI[38]])
+             }
+ 
+             function iI(...II) {
+               return II[lI[13]] = lI[2], typeof SI[II[lI[1]]] === lI[16] ? SI[II[lI[1]]] = JI(TI[II[lI[1]]]) : SI[II[lI[1]]]
+ ... (17 more added lines; see GitHub link above)
```

#### 530. `bundles/bloxd.io/main.js` (Changed code · before: `L12960` → after: `L13005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13005) · [Before (L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12960)

```diff
-         }, , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 531. `bundles/bloxd.io/main.js` (Changed code · before: `L12964-L12966` → after: `L13011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13011) · [Before (L12964-L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12964-L12966)

```diff
-             j: () => xD,
-             l: () => dD,
-             n: () => uD
+             k: () => wI
```

#### 532. `bundles/bloxd.io/main.js` (Changed code · before: `L12968` → after: `L13013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13013) · [Before (L12968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12968)

```diff
-           var kD = FD(414);
+           var pI = iI(453);
```

#### 533. `bundles/bloxd.io/main.js` (Changed code · before: `L12986` → after: `L13031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13031) · [Before (L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12986)

```diff
-               return `${DD}-${JD=JD.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
+               return `${II}-${JI=JI.padStart(this.MIN_SNOWFLAKE_LENGTH,"0")}`
```

#### 534. `bundles/bloxd.io/main.js` (Changed code · before: `L12995` → after: `L13040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13040) · [Before (L12995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L12995)

```diff
-                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(DD)}`)
+                   throw new Error(`Failed to parse Discord-context parameters: ${JSON.stringify(II)}`)
```

#### 535. `bundles/bloxd.io/main.js` (Changed code · before: `L13055` → after: `L13100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13100) · [Before (L13055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13055)

```diff
-         }, , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 536. `bundles/bloxd.io/main.js` (Changed code · before: `L13057-L13059` → after: `L13102-L13105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13102-L13105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13102-L13105) · [Before (L13057-L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13057-L13059)

```diff
-             $b: () => kJ,
-             Bb: () => dD,
-             C: () => uD,
+             $: () => FI,
+             A: () => bI,
+             Ac: () => rJ,
+             Cb: () => iJ,
```

#### 537. `bundles/bloxd.io/main.js` (Changed code · before: `L13064-L13067` → after: `L13112-L13116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13112-L13116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13112-L13116) · [Before (L13064-L13067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13064-L13067)

```diff
-             Hb: () => xJ,
-             J: () => SD,
-             Lb: () => wD,
-             N: () => nD,
+             Ic: () => mJ,
+             Jb: () => sI,
+             Jc: () => fI,
+             K: () => mI,
+             Lc: () => IJ,
```

#### 538. `bundles/bloxd.io/main.js` (Changed code · before: `L13069-L13070` → after: `L13118-L13120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13118-L13120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13118-L13120) · [Before (L13069-L13070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13069-L13070)

```diff
-             Ob: () => rD,
-             R: () => AD,
+             Nc: () => zI,
+             O: () => EI,
+             Oc: () => JJ,
```

#### 539. `bundles/bloxd.io/main.js` (Changed code · before: `L13072-L13074` → after: `L13122-L13124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13122-L13124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13122-L13124) · [Before (L13072-L13074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13072-L13074)

```diff
-             Tb: () => hD,
-             U: () => ZD,
-             V: () => jD,
+             S: () => ZI,
+             T: () => hI,
+             Vb: () => gI,
```

#### 540. `bundles/bloxd.io/main.js` (Changed code · before: `L13084-L13086` → after: `L13134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13134) · [Before (L13084-L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13084-L13086)

```diff
-             f: () => PD,
-             fb: () => cD,
-             g: () => HD,
+             gb: () => kI,
```

#### 541. `bundles/bloxd.io/main.js` (Changed code · before: `L13092` → after: `L13139-L13140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13139-L13140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13139-L13140) · [Before (L13092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13092)

```diff
-             mb: () => BD,
+             lc: () => PI,
+             m: () => dI,
```

#### 542. `bundles/bloxd.io/main.js` (Changed code · before: `L13094` → after: `L13142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13142) · [Before (L13094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13094)

```diff
-             ob: () => FJ,
+             nb: () => uI,
```

#### 543. `bundles/bloxd.io/main.js` (Changed code · before: `L13096-L13098` → after: `L13144-L13145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13144-L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13144-L13145) · [Before (L13096-L13098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13096-L13098)

```diff
-             p: () => uJ,
-             q: () => aD,
-             qb: () => GD,
+             qc: () => rI,
+             r: () => VI,
```

#### 544. `bundles/bloxd.io/main.js` (Changed code · before: `L13106-L13108` → after: `L13148-L13153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13148-L13153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13148-L13153) · [Before (L13106-L13108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13106-L13108)

```diff
-             w: () => vD,
-             xb: () => KD,
-             y: () => dJ
+             uc: () => eI,
+             v: () => wJ,
+             x: () => tI,
+             yb: () => HI,
+             yc: () => pJ,
+             z: () => SI
```

#### 545. `bundles/bloxd.io/main.js` (Changed code · before: `L13110` → after: `L13155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13155) · [Before (L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13110)

```diff
-           var kD = FD(417);
+           var pI = iI(461);
```

#### 546. `bundles/bloxd.io/main.js` (Changed code · before: `L13209` → after: `L13254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13254) · [Before (L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13209)

```diff
-             return JD.endsWith("games") ? JD : `${JD} Games`
+             return JI.endsWith("games") ? JI : `${JI} Games`
```

#### 547. `bundles/bloxd.io/main.js` (Changed code · before: `L13251` → after: `L13296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13296) · [Before (L13251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13251)

```diff
-             return null !== (JD = ID[DD]) && void 0 !== JD ? JD : DD
+             return null !== (JI = cI[II]) && void 0 !== JI ? JI : II
```

#### 548. `bundles/bloxd.io/main.js` (Changed code · before: `L13286` → after: `L13331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13331) · [Before (L13286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13286)

```diff
-             return (0, kD.i)(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.color) && void 0 !== JD ? JD : null === DD || void 0 === DD ? void 0 : DD.colour)
+             return (0, pI.f)(null !== (JI = null === II || void 0 === II ? void 0 : II.color) && void 0 !== JI ? JI : null === II || void 0 === II ? void 0 : II.colour)
```

#### 549. `bundles/bloxd.io/main.js` (Changed code · before: `L13310` → after: `L13355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13355) · [Before (L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13310)

```diff
-               return [kD, `${kD}s`, `${kD}es`].some((DD => UD.endsWith(DD))) ? "" : FD + kD
+               return [pI, `${pI}s`, `${pI}es`].some((II => mI.endsWith(II))) ? "" : iI + pI
```

#### 550. `bundles/bloxd.io/main.js` (Changed code · before: `L13438` → after: `L13483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13483) · [Before (L13438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13438)

```diff
-         }, , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 551. `bundles/bloxd.io/main.js` (Changed code · before: `L13440-L13441` → after: `L13485-L13486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13485-L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13485-L13486) · [Before (L13440-L13441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13440-L13441)

```diff
-             e: () => UD,
-             i: () => xD
+             d: () => mI,
+             f: () => EI
```

#### 552. `bundles/bloxd.io/main.js` (Changed code · before: `L13451` → after: `L13496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13496) · [Before (L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13451)

```diff
-             return UD(DD) ? DD : void 0
+             return mI(II) ? II : void 0
```

#### 553. `bundles/bloxd.io/main.js` (Changed code · before: `L13460-L13462` → after: `L13507-L13510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13507-L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13507-L13510) · [Before (L13460-L13462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13460-L13462)

```diff
-             Db: () => OJ,
-             Dc: () => DJ,
-             Ed: () => PD,
+             Cd: () => Ii,
+             D: () => ZJ,
+             Dd: () => LI,
+             Eb: () => vJ,
```

#### 554. `bundles/bloxd.io/main.js` (Changed code · before: `L13465` → after: `L13513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13513) · [Before (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13465)

```diff
-             H: () => nJ,
+             Fd: () => NI,
```

#### 555. `bundles/bloxd.io/main.js` (Changed code · before: `L13474-L13476` → after: `L13524-L13526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13524-L13526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13524-L13526) · [Before (L13474-L13476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13474-L13476)

```diff
-             Ld: () => rD,
-             Md: () => VD,
-             Nd: () => QD,
+             M: () => PI,
+             Mb: () => wJ,
+             Nc: () => zI,
```

#### 556. `bundles/bloxd.io/main.js` (Changed code · before: `L13481-L13482` → after: `L13530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13530) · [Before (L13481-L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13481-L13482)

```diff
-             P: () => ZJ,
-             Q: () => CJ,
+             Qb: () => BJ,
```

#### 557. `bundles/bloxd.io/main.js` (Changed code · before: `L13484` → after: `L13532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13532) · [Before (L13484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13484)

```diff
-             Qd: () => LD,
+             R: () => CJ,
```

#### 558. `bundles/bloxd.io/main.js` (Changed code · before: `L13486-L13488` → after: `L13534-L13538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13534-L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13534-L13538) · [Before (L13486-L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13486-L13488)

```diff
-             Rc: () => ZD,
-             U: () => mJ,
-             Uc: () => WD,
+             Rd: () => yI,
+             Sc: () => BI,
+             T: () => WJ,
+             Tb: () => TJ,
+             Tc: () => nJ,
```

#### 559. `bundles/bloxd.io/main.js` (Changed code · before: `L13490-L13499` → after: `L13540-L13547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13540-L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13540-L13547) · [Before (L13490-L13499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13490-L13499)

```diff
-             Vb: () => AJ,
-             Vc: () => CD,
-             W: () => bJ,
-             Yd: () => SD,
-             Zb: () => gJ,
-             Zc: () => AD,
-             _: () => TJ,
-             ab: () => FF,
-             ad: () => cJ,
-             cc: () => oJ,
+             V: () => AJ,
+             Xb: () => dJ,
+             Xc: () => bI,
+             Z: () => VJ,
+             _c: () => QI,
+             bb: () => ii,
+             bd: () => JJ,
+             cd: () => DI,
```

#### 560. `bundles/bloxd.io/main.js` (Changed code · before: `L13501-L13503` → after: `L13549-L13551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13549-L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13549-L13551) · [Before (L13501-L13503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13501-L13503)

```diff
-             db: () => IJ,
-             ec: () => fD,
-             ed: () => iD,
+             dc: () => xJ,
+             e: () => OJ,
+             eb: () => cJ,
```

#### 561. `bundles/bloxd.io/main.js` (Changed code · before: `L13510` → after: `L13557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13557) · [Before (L13510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13510)

```diff
-             id: () => hD,
+             i: () => SJ,
```

#### 562. `bundles/bloxd.io/main.js` (Changed code · before: `L13514-L13522` → after: `L13561-L13569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13561-L13569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13561-L13569) · [Before (L13514-L13522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13514-L13522)

```diff
-             lc: () => xJ,
-             md: () => KD,
-             nb: () => hJ,
-             oc: () => dJ,
-             od: () => bD,
-             p: () => aJ,
-             q: () => NJ,
-             qb: () => MJ,
-             qd: () => HD,
+             ld: () => dI,
+             m: () => sJ,
+             mc: () => gJ,
+             nc: () => pJ,
+             o: () => UJ,
+             ob: () => DJ,
+             pb: () => fJ,
+             pc: () => nI,
+             pd: () => hJ,
```

#### 563. `bundles/bloxd.io/main.js` (Changed code · before: `L13526-L13531` → after: `L13574-L13577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13574-L13577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13574-L13577) · [Before (L13526-L13531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13526-L13531)

```diff
-             u: () => GD,
-             ub: () => YJ,
-             wc: () => cD,
-             wd: () => SJ,
-             xb: () => EJ,
-             y: () => BD,
+             vb: () => jJ,
+             vc: () => XJ,
+             w: () => HI,
+             xd: () => cI,
```

#### 564. `bundles/bloxd.io/main.js` (Changed code · before: `L13535` → after: `L13580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13580) · [Before (L13535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13535)

```diff
-             zb: () => mD
+             zc: () => IJ
```

#### 565. `bundles/bloxd.io/main.js` (Changed code · before: `L13537-L13538` → after: `L13582-L13583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13582-L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13582-L13583) · [Before (L13537-L13538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13537-L13538)

```diff
-           var kD = FD(430),
-             sD = FD(439),
+           var pI = iI(476),
+             rI = iI(485),
```

#### 566. `bundles/bloxd.io/main.js` (Changed code · before: `L13540-L13546` → after: `L13585-L13591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13585-L13591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13585-L13591) · [Before (L13540-L13546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13540-L13546)

```diff
-             xD = FD(693),
-             dD = FD(699),
-             uD = FD(723),
-             pD = FD(702),
-             zD = FD(708),
-             jD = FD(715),
-             tD = FD(414);
+             EI = iI(749),
+             gI = iI(751),
+             wI = iI(784),
+             MI = iI(756),
+             uI = iI(765),
+             xI = iI(773),
+             kI = iI(453);
```

#### 567. `bundles/bloxd.io/main.js` (Changed code · before: `L13553` → after: `L13598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13598) · [Before (L13553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13553)

```diff
-             return FD > 0 ? `${FD}:${hD(kD)}:${hD(sD)}` : `${kD}:${hD(sD)}`
+             return iI > 0 ? `${iI}:${DI(pI)}:${DI(rI)}` : `${pI}:${DI(rI)}`
```

#### 568. `bundles/bloxd.io/main.js` (Changed code · before: `L13598` → after: `L13643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13643) · [Before (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13598)

```diff
-             return null !== (FD = SD(JD)) && void 0 !== FD ? FD : `item:${LD(DD)}`
+             return null !== (iI = hI(JI)) && void 0 !== iI ? iI : `item:${qI(II)}`
```

#### 569. `bundles/bloxd.io/main.js` (Changed code · before: `L13625` → after: `L13670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13670) · [Before (L13625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13625)

```diff
-           CD.map((DD => `${DD} Torch`));
+           CI.map((II => `${II} Torch`));
```

#### 570. `bundles/bloxd.io/main.js` (Changed code · before: `L13629` → after: `L13674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13674) · [Before (L13629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13629)

```diff
-             return "rock" === DD.heldToolType ? DD.harvestLevel > (null !== (JD = DD.heldToolLevel) && void 0 !== JD ? JD : 0) : "rock" === DD.blockHarvestType && 0 !== DD.blockHarvestLevel
+             return "rock" === II.heldToolType ? II.harvestLevel > (null !== (JI = II.heldToolLevel) && void 0 !== JI ? JI : 0) : "rock" === II.blockHarvestType && 0 !== II.blockHarvestLevel
```

#### 571. `bundles/bloxd.io/main.js` (Changed code · before: `L13631` → after: `L13676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13676) · [Before (L13631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13631)

```diff
-           const VD = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...kD.n.map((DD => `${DD} Spade`))],
+           const NI = ["Wood Spade", "Stone Spade", "Iron Spade", "Gold Spade", "Diamond Spade", ...pI.o.map((II => `${II} Spade`))],
```

#### 572. `bundles/bloxd.io/main.js` (Changed code · before: `L13656` → after: `L13701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13701) · [Before (L13656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13656)

```diff
-             return DD === JD ? 0 !== DD || 0 !== JD || 1 / DD === 1 / JD : DD !== DD && JD !== JD
+             return II === JI ? 0 !== II || 0 !== JI || 1 / II === 1 / JI : II !== II && JI !== JI
```

#### 573. `bundles/bloxd.io/main.js` (Changed code · before: `L13683` → after: `L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13728) · [Before (L13683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13683)

```diff
-             return Number.isInteger(JD) && JD >= 0 && JD < 1e16 ? JD : null
+             return Number.isInteger(JI) && JI >= 0 && JI < 1e16 ? JI : null
```

#### 574. `bundles/bloxd.io/main.js` (Changed code · before: `L13707` → after: `L13752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13752) · [Before (L13707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13707)

```diff
-               content: null !== DD && void 0 !== DD ? DD : "",
+               content: null !== II && void 0 !== II ? II : "",
```

#### 575. `bundles/bloxd.io/main.js` (Changed code · before: `L13730` → after: `L13775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13775) · [Before (L13730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13730)

```diff
-             return `${DD} Spawn Orb`
+             return `${II} Spawn Orb`
```

#### 576. `bundles/bloxd.io/main.js` (Changed code · before: `L13734` → after: `L13779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13779) · [Before (L13734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13734)

```diff
-             return `${DD} Spawner Block`
+             return `${II} Spawner Block`
```

#### 577. `bundles/bloxd.io/main.js` (Changed code · before: `L13738` → after: `L13783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13783) · [Before (L13738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13738)

```diff
-             return `Caught Mob ${DD.replaceAll(" ","_")} ${GD(JD)}`
+             return `Caught Mob ${II.replaceAll(" ","_")} ${XI(JI)}`
```

#### 578. `bundles/bloxd.io/main.js` (Changed code · before: `L13752` → after: `L13797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13797) · [Before (L13752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13752)

```diff
-             return pJ[DD] ? pJ[DD] : `${DD} Painting`
+             return MJ[II] ? MJ[II] : `${II} Painting`
```

#### 579. `bundles/bloxd.io/main.js` (Changed code · before: `L13785` → after: `L13830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13830) · [Before (L13785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13785)

```diff
-             return FD % 24 === 0 ? kD : new Intl.ListFormat(DD).format([kD, rJ(DD, "hour", FD % 24)])
+             return iI % 24 === 0 ? pI : new Intl.ListFormat(II).format([pI, LJ(II, "hour", iI % 24)])
```

#### 580. `bundles/bloxd.io/main.js` (Changed code · before: `L13812` → after: `L13857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13857) · [Before (L13812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13812)

```diff
-             return JD in pD.u && (JD === pD.e || (0, xD.b)(DD))
+             return JI in MI.v && (JI === MI.e || (0, EI.c)(II))
```

#### 581. `bundles/bloxd.io/main.js` (Changed code · before: `L13826` → after: `L13871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13871) · [Before (L13826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13826)

```diff
-               return DD > 0 && DD < JD ? DD : (DD % JD + JD) % JD
+               return II > 0 && II < JI ? II : (II % JI + JI) % JI
```

#### 582. `bundles/bloxd.io/main.js` (Changed code · before: `L13838` → after: `L13883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13883) · [Before (L13838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13838)

```diff
-               kD.min = DD, kD.max = "excludeMax" === FD ? JD : JD + 1;
+               pI.min = II, pI.max = "excludeMax" === iI ? JI : JI + 1;
```

#### 583. `bundles/bloxd.io/main.js` (Changed code · before: `L13907` → after: `L13952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L13952) · [Before (L13907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L13907)

```diff
-           zD.e.CHAT_MSG, zD.e.CHAT_MSG, zD.e.PLAYER_JOIN, zD.e.PLAYER_REPORT, zD.e.PLAYER_NAME_CHANGE, zD.e.ADMIN_ACTIVITY, zD.e.MODERATION, zD.e.LOBBY_INFO, zD.e.TRIBE_NAME, zD.e.TRIBE_INFO, zD.e.FACTION_NAME, zD.e.FACTION_INFO, zD.e.NAME_TAG, zD.e.BOOK, zD.e.BOARD, zD.e.MULTI_L … [truncated]
+           uI.f.CHAT_MSG, uI.f.CHAT_MSG, uI.f.PLAYER_JOIN, uI.f.PLAYER_REPORT, uI.f.PLAYER_NAME_CHANGE, uI.f.ADMIN_ACTIVITY, uI.f.MODERATION, uI.f.LOBBY_INFO, uI.f.TRIBE_NAME, uI.f.TRIBE_INFO, uI.f.FACTION_NAME, uI.f.FACTION_INFO, uI.f.NAME_TAG, uI.f.BOOK, uI.f.BOARD, uI.f.MULTI_L … [truncated]
```

#### 584. `bundles/bloxd.io/main.js` (Changed code · before: `L14005` → after: `L14050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14050) · [Before (L14005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14005)

```diff
-             return fJ[`${LD(DD)}Team`]
+             return ZJ[`${qI(II)}Team`]
```

#### 585. `bundles/bloxd.io/main.js` (Changed code · before: `L14015` → after: `L14060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14060) · [Before (L14015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14015)

```diff
-             const JD = fJ[`${DD}UiText`];
+             const JI = ZJ[`${II}UiText`];
```

#### 586. `bundles/bloxd.io/main.js` (Changed code · before: `L14024` → after: `L14069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14069) · [Before (L14024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14024)

```diff
-             return null !== (JD = iJ[DD]) && void 0 !== JD ? JD : DD
+             return null !== (JI = bJ[II]) && void 0 !== JI ? JI : II
```

#### 587. `bundles/bloxd.io/main.js` (Changed code · before: `L14057` → after: `L14102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14102) · [Before (L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14057)

```diff
-             return void 0 === JD ? DD : `${DD}_${JD}`
+             return void 0 === JI ? II : `${II}_${JI}`
```

#### 588. `bundles/bloxd.io/main.js` (Changed code · before: `L14072` → after: `L14117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14117) · [Before (L14072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14072)

```diff
-             return null !== (FD = null === DD || void 0 === DD || null === (kD = DD.attributes) || void 0 === kD || null === (sD = kD.customAttributes) || void 0 === sD || null === (UD = sD.enchantments) || void 0 === UD ? void 0 : UD[JD]) && void 0 !== FD ? FD : null
+             return null !== (iI = null === II || void 0 === II || null === (pI = II.attributes) || void 0 === pI || null === (rI = pI.customAttributes) || void 0 === rI || null === (mI = rI.enchantments) || void 0 === mI ? void 0 : mI[JI]) && void 0 !== iI ? iI : null
```

#### 589. `bundles/bloxd.io/main.js` (Changed code · before: `L14085` → after: `L14130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14130) · [Before (L14085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14085)

```diff
-             return uD.s - jD.b.length + jD.b.indexOf(DD)
+             return wI.p - xI.b.length + xI.b.indexOf(II)
```

#### 590. `bundles/bloxd.io/main.js` (Changed code · before: `L14119` → after: `L14164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14164) · [Before (L14119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14119)

```diff
-               return FD <= JD ? DD + FD : kD
+               return iI <= JI ? II + iI : pI
```

#### 591. `bundles/bloxd.io/main.js` (Changed code · before: `L14154` → after: `L14199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14199) · [Before (L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14154)

```diff
-             }] : (0, tD.xb)(DD) ? [DD] : [{
+             }] : (0, kI.Rb)(II) ? [II] : [{
```

#### 592. `bundles/bloxd.io/main.js` (Changed code · before: `L14166` → after: `L14211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14211) · [Before (L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14166)

```diff
-             } = null !== JD && void 0 !== JD ? JD : {};
+             } = null !== JI && void 0 !== JI ? JI : {};
```

#### 593. `bundles/bloxd.io/main.js` (Changed code · before: `L14175` → after: `L14220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14220) · [Before (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14175)

```diff
-             } = null !== DD && void 0 !== DD ? DD : {};
+             } = null !== II && void 0 !== II ? II : {};
```

#### 594. `bundles/bloxd.io/main.js` (Changed code · before: `L14213` → after: `L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14258) · [Before (L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14213)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 595. `bundles/bloxd.io/main.js` (Changed code · before: `L14215-L14218` → after: `L14260-L14262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14260-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14260-L14262) · [Before (L14215-L14218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14215-L14218)

```diff
-             c: () => uD,
-             g: () => xD,
-             i: () => UD,
-             m: () => sD,
+             d: () => wI,
+             h: () => EI,
+             l: () => mI,
```

#### 596. `bundles/bloxd.io/main.js` (Changed code · before: `L14220` → after: `L14264-L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14264-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14264-L14265) · [Before (L14220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14220)

```diff
-             q: () => dD
+             o: () => pI,
+             p: () => gI
```

#### 597. `bundles/bloxd.io/main.js` (Changed code · before: `L14224` → after: `L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14269) · [Before (L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14224)

```diff
-             UD = kD.map((DD => `${DD} Boomerang`)),
+             mI = pI.map((II => `${II} Boomerang`)),
```

#### 598. `bundles/bloxd.io/main.js` (Changed code · before: `L14229` → after: `L14274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14274) · [Before (L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14229)

```diff
-           var kD = FD(447);
+           var pI = iI(490);
```

#### 599. `bundles/bloxd.io/main.js` (Changed code · before: `L14231` → after: `L14276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14276) · [Before (L14231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14231)

```diff
-             EPSILON: FD(451),
+             EPSILON: iI(494),
```

#### 600. `bundles/bloxd.io/main.js` (Changed code · before: `L14234-L14276` → after: `L14279-L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14279-L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14279-L14321) · [Before (L14234-L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14234-L14276)

```diff
-             clone: FD(453),
-             angle: FD(458),
-             te: FD(460),
-             copy: FD(480),
-             set: FD(486),
-             equals: FD(494),
-             exactEquals: FD(498),
-             add: FD(506),
-             subtract: FD(511),
-             sub: FD(518),
-             multiply: FD(524),
-             mul: FD(527),
-             divide: FD(534),
-             div: FD(540),
-             min: FD(549),
-             max: FD(553),
- ... (27 more removed lines; see GitHub link above)
+             clone: iI(502),
+             angle: iI(509),
+             He: iI(516),
+             copy: iI(537),
+             set: iI(542),
+             equals: iI(547),
+             exactEquals: iI(553),
+             add: iI(558),
+             subtract: iI(562),
+             sub: iI(564),
+             multiply: iI(570),
+             mul: iI(573),
+             divide: iI(575),
+             div: iI(583),
+             min: iI(592),
+             max: iI(598),
+ ... (27 more added lines; see GitHub link above)
```

#### 601. `bundles/bloxd.io/main.js` (Changed code · before: `L14278` → after: `L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14323) · [Before (L14278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14278)

```diff
-         }, , , , , , , , DD => {
+         }, , , , , II => {
```

#### 602. `bundles/bloxd.io/main.js` (Changed code · before: `L14285` → after: `L14330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14330) · [Before (L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14285)

```diff
-         }, , DD => {
+         }, , , , , , , , II => {
```

#### 603. `bundles/bloxd.io/main.js` (Changed code · before: `L14290` → after: `L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14335) · [Before (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14290)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 604. `bundles/bloxd.io/main.js` (Changed code · before: `L14298-L14301` → after: `L14343-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14343-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14343-L14346) · [Before (L14298-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14298-L14301)

```diff
-           var kD = FD(460),
-             sD = FD(463),
-             UD = FD(472)
-         }, , DD => {
+           var pI = iI(516),
+             rI = iI(522),
+             mI = iI(530)
+         }, , , , , , , II => {
```

#### 605. `bundles/bloxd.io/main.js` (Changed code · before: `L14306` → after: `L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14351) · [Before (L14306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14306)

```diff
-         }, , , DD => {
+         }, , , , , , II => {
```

#### 606. `bundles/bloxd.io/main.js` (Changed code · before: `L14315` → after: `L14360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14360) · [Before (L14315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14315)

```diff
-         }, , , , , , , , , DD => {
+         }, , , , , , , , II => {
```

#### 607. `bundles/bloxd.io/main.js` (Changed code · before: `L14319` → after: `L14364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14364) · [Before (L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14319)

```diff
-         }, , , , , , , , DD => {
+         }, , , , , , , II => {
```

#### 608. `bundles/bloxd.io/main.js` (Changed code · before: `L14323` → after: `L14368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14368) · [Before (L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14323)

```diff
-         }, , , , , , DD => {
+         }, , , , , II => {
```

#### 609. `bundles/bloxd.io/main.js` (Changed code · before: `L14327` → after: `L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14372) · [Before (L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14327)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 610. `bundles/bloxd.io/main.js` (Changed code · before: `L14337-L14338` → after: `L14382-L14383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14382-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14382-L14383) · [Before (L14337-L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14337-L14338)

```diff
-           var kD = FD(451)
-         }, , , , DD => {
+           var pI = iI(494)
+         }, , , , , , II => {
```

#### 611. `bundles/bloxd.io/main.js` (Changed code · before: `L14342` → after: `L14387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14387) · [Before (L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14342)

```diff
-         }, , , , , , , , DD => {
+         }, , , , , II => {
```

#### 612. `bundles/bloxd.io/main.js` (Changed code · before: `L14346` → after: `L14391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14391) · [Before (L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14346)

```diff
-         }, , , , , DD => {
+         }, , , , II => {
```

#### 613. `bundles/bloxd.io/main.js` (Changed code · before: `L14350-L14351` → after: `L14395-L14396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14395-L14396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14395-L14396) · [Before (L14350-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14350-L14351)

```diff
-         }, , , , , , , (DD, JD, FD) => {
-           DD.exports = FD(511)
+         }, , (II, JI, iI) => {
+           II.exports = iI(562)
```

#### 614. `bundles/bloxd.io/main.js` (Changed code · before: `L14357-L14358` → after: `L14402-L14403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14402-L14403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14402-L14403) · [Before (L14357-L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14357-L14358)

```diff
-           DD.exports = FD(524)
-         }, , , , , , , DD => {
+           II.exports = iI(570)
+         }, , II => {
```

#### 615. `bundles/bloxd.io/main.js` (Changed code · before: `L14362-L14363` → after: `L14407-L14408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14407-L14408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14407-L14408) · [Before (L14362-L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14362-L14363)

```diff
-         }, , , , , , (DD, JD, FD) => {
-           DD.exports = FD(534)
+         }, , , , , , , , (II, JI, iI) => {
+           II.exports = iI(575)
```

#### 616. `bundles/bloxd.io/main.js` (Changed code · before: `L14368` → after: `L14413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14413) · [Before (L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14368)

```diff
-         }, , , , DD => {
+         }, , , , , , II => {
```

#### 617. `bundles/bloxd.io/main.js` (Changed code · before: `L14372` → after: `L14417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14417) · [Before (L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14372)

```diff
-         }, , , , , , , DD => {
+         }, , , , , , , , , II => {
```

#### 618. `bundles/bloxd.io/main.js` (Changed code · before: `L14376` → after: `L14421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14421) · [Before (L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14376)

```diff
-         }, , , , , , , DD => {
+         }, , , , , , , , II => {
```

#### 619. `bundles/bloxd.io/main.js` (Changed code · before: `L14380` → after: `L14425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14425) · [Before (L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14380)

```diff
-         }, , , DD => {
+         }, , , , , II => {
```

#### 620. `bundles/bloxd.io/main.js` (Changed code · before: `L14384` → after: `L14429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14429) · [Before (L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14384)

```diff
-         }, , DD => {
+         }, , , , , , II => {
```

#### 621. `bundles/bloxd.io/main.js` (Changed code · before: `L14400-L14401` → after: `L14445-L14446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14445-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14445-L14446) · [Before (L14400-L14401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14400-L14401)

```diff
-           DD.exports = FD(580)
-         }, , , , , , , DD => {
+           II.exports = iI(634)
+         }, , , , , , , , II => {
```

#### 622. `bundles/bloxd.io/main.js` (Changed code · before: `L14408-L14410` → after: `L14453-L14455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14453-L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14453-L14455) · [Before (L14408-L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14408-L14410)

```diff
-         }, , , , , , , (DD, JD, FD) => {
-           DD.exports = FD(592)
-         }, , , , , , , , DD => {
+         }, , , , (II, JI, iI) => {
+           II.exports = iI(647)
+         }, , , , II => {
```

#### 623. `bundles/bloxd.io/main.js` (Changed code · before: `L14417-L14419` → after: `L14462-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14462-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14462-L14464) · [Before (L14417-L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14417-L14419)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
-           DD.exports = FD(607)
-         }, , , , , , DD => {
+         }, , (II, JI, iI) => {
+           II.exports = iI(655)
+         }, , , , II => {
```

#### 624. `bundles/bloxd.io/main.js` (Changed code · before: `L14426-L14428` → after: `L14471-L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14471-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14471-L14473) · [Before (L14426-L14428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14426-L14428)

```diff
-         }, , (DD, JD, FD) => {
-           DD.exports = FD(622)
-         }, , , , DD => {
+         }, , , , , , , (II, JI, iI) => {
+           II.exports = iI(661)
+         }, , , , , , , II => {
```

#### 625. `bundles/bloxd.io/main.js` (Changed code · before: `L14432` → after: `L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14477) · [Before (L14432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14432)

```diff
-         }, , , DD => {
+         }, , , , , II => {
```

#### 626. `bundles/bloxd.io/main.js` (Changed code · before: `L14436` → after: `L14481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14481) · [Before (L14436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14436)

```diff
-         }, , , DD => {
+         }, , , , , , , , II => {
```

#### 627. `bundles/bloxd.io/main.js` (Changed code · before: `L14446` → after: `L14491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14491) · [Before (L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14446)

```diff
-         }, , , DD => {
+         }, , , , , , , , , II => {
```

#### 628. `bundles/bloxd.io/main.js` (Changed code · before: `L14453` → after: `L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14498) · [Before (L14453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14453)

```diff
-         }, , , , , , DD => {
+         }, , , II => {
```

#### 629. `bundles/bloxd.io/main.js` (Changed code · before: `L14461` → after: `L14506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14506) · [Before (L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14461)

```diff
-         }, , , , , , DD => {
+         }, , , , , II => {
```

#### 630. `bundles/bloxd.io/main.js` (Changed code · before: `L14469` → after: `L14514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14514) · [Before (L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14469)

```diff
-         }, , , , , , , DD => {
+         }, , , , , , II => {
```

#### 631. `bundles/bloxd.io/main.js` (Changed code · before: `L14476` → after: `L14521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14521) · [Before (L14476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14476)

```diff
-         }, , , , , , , DD => {
+         }, , , , , , , , II => {
```

#### 632. `bundles/bloxd.io/main.js` (Changed code · before: `L14491` → after: `L14536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14536) · [Before (L14491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14491)

```diff
-         }, , , , , , DD => {
+         }, , , , , , , , , II => {
```

#### 633. `bundles/bloxd.io/main.js` (Changed code · before: `L14501` → after: `L14546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14546) · [Before (L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14501)

```diff
-         }, , , DD => {
+         }, , , , , , , II => {
```

#### 634. `bundles/bloxd.io/main.js` (Changed code · before: `L14511` → after: `L14556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14556) · [Before (L14511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14511)

```diff
-         }, , , , , , , , , DD => {
+         }, , , , , II => {
```

#### 635. `bundles/bloxd.io/main.js` (Changed code · before: `L14521` → after: `L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14566) · [Before (L14521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14521)

```diff
-         }, , , (DD, JD, FD) => {
+         }, , , , (II, JI, iI) => {
```

#### 636. `bundles/bloxd.io/main.js` (Changed code · before: `L14530-L14531` → after: `L14575-L14576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14575-L14576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14575-L14576) · [Before (L14530-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14530-L14531)

```diff
-           var kD = FD(447)()
-         }, , , , , , , , , (DD, JD, FD) => {
+           var pI = iI(490)()
+         }, , , , , (II, JI, iI) => {
```

#### 637. `bundles/bloxd.io/main.js` (Changed code · before: `L14533-L14534` → after: `L14578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14578) · [Before (L14533-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14533-L14534)

```diff
-             b: () => zD,
-             d: () => UD,
+             c: () => uI,
```

#### 638. `bundles/bloxd.io/main.js` (Changed code · before: `L14539` → after: `L14583-L14584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14583-L14584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14583-L14584) · [Before (L14539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14539)

```diff
-             r: () => sD
+             p: () => EI,
+             s: () => rI
```

#### 639. `bundles/bloxd.io/main.js` (Changed code · before: `L14573` → after: `L14618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14618) · [Before (L14573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14573)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 640. `bundles/bloxd.io/main.js` (Changed code · before: `L14583-L14584` → after: `L14628-L14629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14628-L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14628-L14629) · [Before (L14583-L14584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14583-L14584)

```diff
-                 if (void 0 !== FD[DD]) throw new Error(`Duplicate value found in bi-directional table: ${String(DD)}`);
-                 FD[DD] = "string" === JD ? kD : Number(kD)
+                 if (void 0 !== iI[II]) throw new Error(`Duplicate value found in bi-directional table: ${String(II)}`);
+                 iI[II] = "string" === JI ? pI : Number(pI)
```

#### 641. `bundles/bloxd.io/main.js` (Changed code · before: `L14595` → after: `L14640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14640) · [Before (L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14595)

```diff
-         }, , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 642. `bundles/bloxd.io/main.js` (Changed code · before: `L14598-L14599` → after: `L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14643) · [Before (L14598-L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14598-L14599)

```diff
-             f: () => zD,
-             h: () => jD,
+             i: () => uI,
```

#### 643. `bundles/bloxd.io/main.js` (Changed code · before: `L14601-L14602` → after: `L14645-L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14645-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14645-L14646) · [Before (L14601-L14602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14601-L14602)

```diff
-             m: () => uD,
-             o: () => UD,
+             l: () => MI,
+             p: () => wI,
```

#### 644. `bundles/bloxd.io/main.js` (Changed code · before: `L14605` → after: `L14649-L14650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14649-L14650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14649-L14650) · [Before (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14605)

```diff
-             y: () => kD
+             v: () => PI,
+             x: () => pI
```

#### 645. `bundles/bloxd.io/main.js` (Changed code · before: `L14780` → after: `L14825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14825) · [Before (L14780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14780)

```diff
-         }, , , , , , (DD, JD, FD) => {
+         }, , , , , , , , , (II, JI, iI) => {
```

#### 646. `bundles/bloxd.io/main.js` (Changed code · before: `L14793-L14794` → after: `L14838-L14839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14838-L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14838-L14839) · [Before (L14793-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14793-L14794)

```diff
-             B: () => eD,
-             F: () => dD,
+             A: () => pI,
+             E: () => rI,
```

#### 647. `bundles/bloxd.io/main.js` (Changed code · before: `L14798-L14801` → after: `L14842-L14848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14842-L14848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14842-L14848) · [Before (L14798-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14798-L14801)

```diff
-             N: () => BD,
-             R: () => SD,
-             c: () => zD,
-             d: () => LD,
+             M: () => eI,
+             P: () => gI,
+             S: () => MI,
+             W: () => DI,
+             _: () => XI,
+             b: () => uI,
+             bb: () => HI,
```

#### 648. `bundles/bloxd.io/main.js` (Changed code · before: `L14804-L14808` → after: `L14851-L14855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14851-L14855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14851-L14855) · [Before (L14804-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14804-L14808)

```diff
-             g: () => jD,
-             i: () => fD,
-             l: () => rD,
-             o: () => xD,
-             r: () => uD,
+             fb: () => hI,
+             j: () => KI,
+             n: () => xI,
+             p: () => ZI,
+             q: () => LI,
```

#### 649. `bundles/bloxd.io/main.js` (Changed code · before: `L14867` → after: `L14912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14912) · [Before (L14867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14867)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 650. `bundles/bloxd.io/main.js` (Changed code · before: `L14872-L14873` → after: `L14916-L14918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14916-L14918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14916-L14918) · [Before (L14872-L14873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14872-L14873)

```diff
-             h: () => UD,
-             k: () => xD
+             g: () => MI,
+             j: () => mI,
+             l: () => EI
```

#### 651. `bundles/bloxd.io/main.js` (Changed code · before: `L14875-L14876` → after: `L14920-L14921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14920-L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14920-L14921) · [Before (L14875-L14876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14875-L14876)

```diff
-           var kD = FD(430),
-             sD = FD(719);
+           var pI = iI(476),
+             rI = iI(780);
```

#### 652. `bundles/bloxd.io/main.js` (Changed code · before: `L14880` → after: `L14925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14925) · [Before (L14880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14880)

```diff
-             dD = ["Wood", "Iron", "Gold", "Diamond", "Fur", "Military", ...kD.n, ...kD.g, ...kD.q, ...kD.c],
+             gI = ["Wood", "Iron", "Gold", "Diamond", "Fur", "Military", ...pI.o, ...pI.h, ...pI.p, ...pI.d],
```

#### 653. `bundles/bloxd.io/main.js` (Changed code · before: `L14882-L14883` → after: `L14927-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14927-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14927-L14928) · [Before (L14882-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14882-L14883)

```diff
-             pD = ["Player", ...sD.h]
-         }, , , , (DD, JD, FD) => {
+             MI = ["Player", ...rI.q]
+         }, , , , , , , (II, JI, iI) => {
```

#### 654. `bundles/bloxd.io/main.js` (Changed code · before: `L14885` → after: `L14930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14930) · [Before (L14885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14885)

```diff
-             b: () => yD,
+             B: () => xI,
```

#### 655. `bundles/bloxd.io/main.js` (Changed code · before: `L14890-L14893` → after: `L14933-L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R14933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L14933-L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L14933-L14938) · [Before (L14890-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14890-L14893)

```diff
-             k: () => eD,
-             n: () => uD,
-             o: () => sD,
-             q: () => jD
+             l: () => uI,
+             m: () => DI,
+             q: () => MI,
+             u: () => eI,
+             v: () => wI,
+             z: () => rI
```

#### 656. `bundles/bloxd.io/main.js` (Changed code · before: `L14980` → after: `L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15025) · [Before (L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14980)

```diff
-             if (0 === JD.size) throw new Error(`No visible variations for mob type: ${DD}.`);
+             if (0 === JI.size) throw new Error(`No visible variations for mob type: ${II}.`);
```

#### 657. `bundles/bloxd.io/main.js` (Changed code · before: `L14985-L14989` → after: `L15030-L15034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15030-L15034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15030-L15034) · [Before (L14985-L14989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14985-L14989)

```diff
-             B: () => uD,
-             F: () => rD,
-             I: () => GD,
-             M: () => tD,
-             P: () => eD,
+             A: () => MI,
+             C: () => DI,
+             G: () => wI,
+             J: () => LI,
+             L: () => XI,
```

#### 658. `bundles/bloxd.io/main.js` (Changed code · before: `L14992-L14996` → after: `L15040-L15041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15040-L15041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15040-L15041) · [Before (L14992-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14992-L14996)

```diff
-             k: () => UD,
-             o: () => dD,
-             s: () => xD,
-             x: () => pD,
-             z: () => hD
+             m: () => gI,
+             p: () => EI
```

#### 659. `bundles/bloxd.io/main.js` (Changed code · before: `L14998` → after: `L15043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15043) · [Before (L14998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L14998)

```diff
-           var kD = FD(730);
+           var pI = iI(789);
```

#### 660. `bundles/bloxd.io/main.js` (Changed code · before: `L15019` → after: `L15064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15064) · [Before (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15019)

```diff
-             return `${jD(DD[0])}|${jD(DD[1])}|${jD(DD[2])}`
+             return `${xI(II[0])}|${xI(II[1])}|${xI(II[2])}`
```

#### 661. `bundles/bloxd.io/main.js` (Changed code · before: `L15030` → after: `L15075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15075) · [Before (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15030)

```diff
-           const rD = kD.e * Number(atob("NQ==")) + Number(atob("MTM="));
+           const LI = pI.c * Number(atob("NQ==")) + Number(atob("MTM="));
```

#### 662. `bundles/bloxd.io/main.js` (Changed code · before: `L15038` → after: `L15083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15083) · [Before (L15038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15038)

```diff
-         }, , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 663. `bundles/bloxd.io/main.js` (Changed code · before: `L15040` → after: `L15085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15085) · [Before (L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15040)

```diff
-             e: () => kD
+             c: () => pI
```

#### 664. `bundles/bloxd.io/main.js` (Changed code · before: `L15042-L15043` → after: `L15087-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15087-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15087-L15088) · [Before (L15042-L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15042-L15043)

```diff
-           const kD = 890
-         }, , , , (DD, JD, FD) => {
+           const pI = 891
+         }, , , (II, JI, iI) => {
```

#### 665. `bundles/bloxd.io/main.js` (Changed code · before: `L15045-L15054` → after: `L15090-L15099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15090-L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15090-L15099) · [Before (L15045-L15054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15045-L15054)

```diff
-             D: () => hD,
-             e: () => yD,
-             g: () => UD,
-             j: () => BD,
-             n: () => pD,
-             p: () => dD,
-             t: () => xD,
-             w: () => GD,
-             y: () => tD,
-             z: () => rD
+             B: () => LI,
+             C: () => DI,
+             b: () => PI,
+             d: () => mI,
+             h: () => HI,
+             k: () => MI,
+             m: () => gI,
+             q: () => EI,
+             u: () => XI,
+             y: () => kI
```

#### 666. `bundles/bloxd.io/main.js` (Changed code · before: `L15056-L15057` → after: `L15101-L15102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15101-L15102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15101-L15102) · [Before (L15056-L15057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15056-L15057)

```diff
-           var kD = FD(743),
-             sD = FD(424);
+           var pI = iI(800),
+             rI = iI(468);
```

#### 667. `bundles/bloxd.io/main.js` (Changed code · before: `L15064` → after: `L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15109) · [Before (L15064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15064)

```diff
-             return zD((0, sD.Zb)(DD))
+             return uI((0, rI.Rb)(II))
```

#### 668. `bundles/bloxd.io/main.js` (Changed code · before: `L15077` → after: `L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15122) · [Before (L15077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15077)

```diff
-             return jD((0, sD.Zb)(DD))
+             return xI((0, rI.Rb)(II))
```

#### 669. `bundles/bloxd.io/main.js` (Changed code · before: `L15081` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15126) · [Before (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15081)

```diff
-             return JD && JD !== UD ? `${kD.f}|${DD}|${JD}` : `${kD.f}|${DD}`
+             return JI && JI !== mI ? `${pI.f}|${II}|${JI}` : `${pI.f}|${II}`
```

#### 670. `bundles/bloxd.io/main.js` (Changed code · before: `L15085` → after: `L15130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15130) · [Before (L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15085)

```diff
-             return `classic_${eD(DD,JD)}`
+             return `classic_${eI(II,JI)}`
```

#### 671. `bundles/bloxd.io/main.js` (Changed code · before: `L15099` → after: `L15144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15144) · [Before (L15099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15099)

```diff
-               const FD = (0, sD.Zb)(DD);
+               const iI = (0, rI.Rb)(II);
```

#### 672. `bundles/bloxd.io/main.js` (Changed code · before: `L15107` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15152) · [Before (L15107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15107)

```diff
-             return kD && kD !== UD ? kD : null
+             return pI && pI !== mI ? pI : null
```

#### 673. `bundles/bloxd.io/main.js` (Changed code · before: `L15111` → after: `L15156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15156) · [Before (L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15111)

```diff
-             return `${DD}|${JD&&JD!==UD?JD:UD}|${FD}`
+             return `${II}|${JI&&JI!==mI?JI:mI}|${iI}`
```

#### 674. `bundles/bloxd.io/main.js` (Changed code · before: `L15113` → after: `L15158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15158) · [Before (L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15113)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 675. `bundles/bloxd.io/main.js` (Changed code · before: `L15115` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15160) · [Before (L15115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15115)

```diff
-             d: () => xD,
+             c: () => EI,
```

#### 676. `bundles/bloxd.io/main.js` (Changed code · before: `L15118` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15163) · [Before (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15118)

```diff
-             k: () => sD
+             j: () => rI
```

#### 677. `bundles/bloxd.io/main.js` (Changed code · before: `L15129` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15175) · [Before (L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15129)

```diff
-             g: () => eD,
+             i: () => uI,
```

#### 678. `bundles/bloxd.io/main.js` (Changed code · before: `L15132-L15135` → after: `L15178-L15180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15178-L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15178-L15180) · [Before (L15132-L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15132-L15135)

```diff
-             s: () => uD,
-             t: () => pD,
-             v: () => sD,
-             w: () => UD
+             r: () => MI,
+             u: () => rI,
+             v: () => mI
```

#### 679. `bundles/bloxd.io/main.js` (Changed code · before: `L15150` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15195) · [Before (L15150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15150)

```diff
-             return JD.length >= UD ? JD : null
+             return JI.length >= mI ? JI : null
```

#### 680. `bundles/bloxd.io/main.js` (Changed code · before: `L15154` → after: `L15199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15199) · [Before (L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15154)

```diff
-             return FD ? `/${DD}/${JD}/${encodeURIComponent(FD)}` : `/${DD}/${JD}`
+             return iI ? `/${II}/${JI}/${encodeURIComponent(iI)}` : `/${II}/${JI}`
```

#### 681. `bundles/bloxd.io/main.js` (Changed code · before: `L15163` → after: `L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15208) · [Before (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15163)

```diff
-             return DD.urlId ? uD("player", DD.urlId, null !== (JD = dD(DD.name)) && void 0 !== JD ? JD : DD.name) : `/player/${encodeURIComponent(DD.name)}`
+             return II.urlId ? wI("player", II.urlId, null !== (JI = gI(II.name)) && void 0 !== JI ? JI : II.name) : `/player/${encodeURIComponent(II.name)}`
```

#### 682. `bundles/bloxd.io/main.js` (Changed code · before: `L15188` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15233) · [Before (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15188)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 683. `bundles/bloxd.io/main.js` (Changed code · before: `L15190` → after: `L15235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15235) · [Before (L15190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15190)

```diff
-             C: () => sD,
+             D: () => rI,
```

#### 684. `bundles/bloxd.io/main.js` (Changed code · before: `L15192-L15193` → after: `L15237-L15238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15237-L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15237-L15238) · [Before (L15192-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15192-L15193)

```diff
-             I: () => GD,
-             L: () => hD,
+             J: () => XI,
+             M: () => DI,
```

#### 685. `bundles/bloxd.io/main.js` (Changed code · before: `L15196` → after: `L15241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15241) · [Before (L15196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15196)

```diff
-             W: () => uD,
+             X: () => wI,
```

#### 686. `bundles/bloxd.io/main.js` (Changed code · before: `L15200-L15202` → after: `L15245-L15247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15245-L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15245-L15247) · [Before (L15200-L15202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15200-L15202)

```diff
-             j: () => eD,
-             n: () => pD,
-             q: () => zD,
+             h: () => eI,
+             l: () => MI,
+             p: () => uI,
```

#### 687. `bundles/bloxd.io/main.js` (Changed code · before: `L15204-L15205` → after: `L15249-L15250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15249-L15250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15249-L15250) · [Before (L15204-L15205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15204-L15205)

```diff
-             u: () => BD,
-             y: () => kD
+             v: () => HI,
+             z: () => pI
```

#### 688. `bundles/bloxd.io/main.js` (Changed code · before: `L15215` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15260) · [Before (L15215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15215)

```diff
-               return null !== (kD = null === DD || void 0 === DD ? void 0 : DD[FD]) && void 0 !== kD ? kD : ""
+               return null !== (pI = null === II || void 0 === II ? void 0 : II[iI]) && void 0 !== pI ? pI : ""
```

#### 689. `bundles/bloxd.io/main.js` (Changed code · before: `L15236` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15281) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15236)

```diff
-         }, , , , , (DD, JD, FD) => {
+         }, , , , , , , (II, JI, iI) => {
```

#### 690. `bundles/bloxd.io/main.js` (Changed code · before: `L15238` → after: `L15283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15283) · [Before (L15238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15238)

```diff
-             b: () => kD
+             c: () => pI
```

#### 691. `bundles/bloxd.io/main.js` (Changed code · before: `L15241` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15286) · [Before (L15241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15241)

```diff
-         }, , , , , , , , (DD, JD, FD) => {
+         }, , (II, JI, iI) => {
```

#### 692. `bundles/bloxd.io/main.js` (Changed code · before: `L15273` → after: `L15318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15318) · [Before (L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15273)

```diff
-         }, , , (DD, JD, FD) => {
+         }, , , , , , (II, JI, iI) => {
```

#### 693. `bundles/bloxd.io/main.js` (Changed code · before: `L15276-L15278` → after: `L15322-L15327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15322-L15327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15322-L15327) · [Before (L15276-L15278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15276-L15278)

```diff
-             D: () => hD,
-             E: () => fD,
-             H: () => LD,
+             C: () => HI,
+             G: () => hI,
+             K: () => qI,
+             O: () => XI,
+             R: () => yI,
+             S: () => ZI,
```

#### 694. `bundles/bloxd.io/main.js` (Changed code · before: `L15285-L15289` → after: `L15332-L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15332-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15332-L15335) · [Before (L15285-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15285-L15289)

```diff
-             l: () => pD,
-             o: () => jD,
-             p: () => xD,
-             r: () => UD.j,
-             s: () => SD,
+             m: () => PI,
+             n: () => LI,
+             q: () => MI,
+             r: () => xI,
```

#### 695. `bundles/bloxd.io/main.js` (Changed code · before: `L15293` → after: `L15339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15339) · [Before (L15293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15293)

```diff
-           var kD = FD(112),
+           var pI = iI(117),
```

#### 696. `bundles/bloxd.io/main.js` (Changed code · before: `L15295` → after: `L15341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15341) · [Before (L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15295)

```diff
-             UD = FD(777);
+             mI = iI(836);
```

#### 697. `bundles/bloxd.io/main.js` (Changed code · before: `L15299` → after: `L15345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15345) · [Before (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15299)

```diff
-             return null !== (DD = navigator.gpu) && void 0 !== DD ? DD : null
+             return null !== (II = navigator.gpu) && void 0 !== II ? II : null
```

#### 698. `bundles/bloxd.io/main.js` (Changed code · before: `L15303` → after: `L15349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15349) · [Before (L15303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15303)

```diff
-               return DD ? await (0, UD.i)(DD) : null
+               return II ? await (0, mI.h)(II) : null
```

#### 699. `bundles/bloxd.io/main.js` (Changed code · before: `L15305` → after: `L15351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15351) · [Before (L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15305)

```diff
-               return console.error(`Couldn't get a WebGPU adapter to ${JD}.`, FD), null
+               return console.error(`Couldn't get a WebGPU adapter to ${JI}.`, iI), null
```

#### 700. `bundles/bloxd.io/main.js` (Changed code · before: `L15327-L15328` → after: `L15373-L15382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15373-L15382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15373-L15382) · [Before (L15327-L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15327-L15328)

```diff
-             let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JD = null === (FD = globalThis.navigator) || void 0 === FD ? void 0 : FD.userAgent) && void 0 !== JD ? JD : "";
-             return "intel" === DD.vendor && "gen-12lp" === DD.architecture && kD.includes("Windows")
+             return kI(II, "gen-12lp", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JI = null === (iI = globalThis.navigator) || void 0 === iI ? void 0 : iI.userAgent) && void 0 !== JI ? JI : "")
+           }
+ 
+           function kI(II, JI, iI) {
+             return "intel" === II.vendor && II.architecture === JI && iI.includes("Windows")
+           }
+ 
+           function eI(II) {
+             var JI, iI;
+             return kI(II, "gen-9", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JI = null === (iI = globalThis.navigator) || void 0 === iI ? void 0 : iI.userAgent) && void 0 !== JI ? JI : "")
```

#### 701. `bundles/bloxd.io/main.js` (Changed code · before: `L15333` → after: `L15387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15387) · [Before (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15333)

```diff
-             let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JD = null === (FD = globalThis.navigator) || void 0 === FD ? void 0 : FD.userAgent) && void 0 !== JD ? JD : "";
+             let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JI = null === (iI = globalThis.navigator) || void 0 === iI ? void 0 : iI.userAgent) && void 0 !== JI ? JI : "";
```

#### 702. `bundles/bloxd.io/main.js` (Changed code · before: `L15343` → after: `L15397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15397) · [Before (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15343)

```diff
-             let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JD = null === (FD = globalThis.navigator) || void 0 === FD ? void 0 : FD.userAgent) && void 0 !== JD ? JD : "";
+             let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null !== (JI = null === (iI = globalThis.navigator) || void 0 === iI ? void 0 : iI.userAgent) && void 0 !== JI ? JI : "";
```

#### 703. `bundles/bloxd.io/main.js` (Changed code · before: `L15353` → after: `L15407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15407) · [Before (L15353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15353)

```diff
-         }, , , , (DD, JD, FD) => {
+         }, , , , , , , , (II, JI, iI) => {
```

#### 704. `bundles/bloxd.io/main.js` (Changed code · before: `L15357-L15359` → after: `L15411-L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15411-L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15411-L15413) · [Before (L15357-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15357-L15359)

```diff
-             f: () => dD,
-             i: () => pD,
-             j: () => sD
+             g: () => gI,
+             h: () => MI,
+             i: () => rI
```

#### 705. `bundles/bloxd.io/main.js` (Changed code · before: `L15361` → after: `L15415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15415) · [Before (L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15361)

```diff
-           var kD = FD(786);
+           var pI = iI(841);
```

#### 706. `bundles/bloxd.io/main.js` (Changed code · before: `L15389` → after: `L15443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15443) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15389)

```diff
-               (0, kD.I)(DD, JD, zD)
+               (0, pI.A)(II, JI, uI)
```

#### 707. `bundles/bloxd.io/main.js` (Changed code · before: `L15403-L15404` → after: `L15457-L15458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15457-L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15457-L15458) · [Before (L15403-L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15403-L15404)

```diff
-               vendor: null !== (JD = null === (FD = DD.info) || void 0 === FD ? void 0 : FD.vendor) && void 0 !== JD ? JD : "",
-               architecture: null !== (kD = null === (sD = DD.info) || void 0 === sD ? void 0 : sD.architecture) && void 0 !== kD ? kD : ""
+               vendor: null !== (JI = null === (iI = II.info) || void 0 === iI ? void 0 : iI.vendor) && void 0 !== JI ? JI : "",
+               architecture: null !== (pI = null === (rI = II.info) || void 0 === rI ? void 0 : rI.architecture) && void 0 !== pI ? pI : ""
```

#### 708. `bundles/bloxd.io/main.js` (Changed code · before: `L15410` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15464) · [Before (L15410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15410)

```diff
-             return /swiftshader/i.test(`${null!==(JD=null===(FD=DD.info)||void 0===FD?void 0:FD.vendor)&&void 0!==JD?JD:""} ${null!==(kD=null===(sD=DD.info)||void 0===sD?void 0:sD.architecture)&&void 0!==kD?kD:""}`)
+             return /swiftshader/i.test(`${null!==(JI=null===(iI=II.info)||void 0===iI?void 0:iI.vendor)&&void 0!==JI?JI:""} ${null!==(pI=null===(rI=II.info)||void 0===rI?void 0:rI.architecture)&&void 0!==pI?pI:""}`)
```

#### 709. `bundles/bloxd.io/main.js` (Changed code · before: `L15415` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15469) · [Before (L15415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15415)

```diff
-             return null !== (JD = null !== (FD = null === (kD = DD.info) || void 0 === kD ? void 0 : kD.isFallbackAdapter) && void 0 !== FD ? FD : DD.isFallbackAdapter) && void 0 !== JD && JD
+             return null !== (JI = null !== (iI = null === (pI = II.info) || void 0 === pI ? void 0 : pI.isFallbackAdapter) && void 0 !== iI ? iI : II.isFallbackAdapter) && void 0 !== JI && JI
```

#### 710. `bundles/bloxd.io/main.js` (Changed code · before: `L15421` → after: `L15475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15475) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15421)

```diff
-         }, , , , , , , , , (DD, JD, FD) => {
+         }, , , , , (II, JI, iI) => {
```

#### 711. `bundles/bloxd.io/main.js` (Changed code · before: `L15423-L15427` → after: `L15477-L15478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15477-L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15477-L15478) · [Before (L15423-L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15423-L15427)

```diff
-             B: () => LD,
-             E: () => uD,
-             F: () => nD,
-             I: () => GD,
-             M: () => rD,
+             A: () => XI,
+             C: () => LI,
```

#### 712. `bundles/bloxd.io/main.js` (Changed code · before: `L15429` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15480) · [Before (L15429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15429)

```diff
-             f: () => qD,
+             e: () => yI,
```

#### 713. `bundles/bloxd.io/main.js` (Changed code · before: `L15435` → after: `L15488-L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15488-L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15488-L15489) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15435)

```diff
-             x: () => zD
+             x: () => wI,
+             z: () => KI
```

#### 714. `bundles/bloxd.io/main.js` (Changed code · before: `L15459` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15513) · [Before (L15459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15459)

```diff
-                     vendor: null !== (FD = DD.getParameter(null !== (kD = null === uD || void 0 === uD ? void 0 : uD.UNMASKED_VENDOR_WEBGL) && void 0 !== kD ? kD : DD.VENDOR)) && void 0 !== FD ? FD : "",
+                     vendor: null !== (iI = II.getParameter(null !== (pI = null === wI || void 0 === wI ? void 0 : wI.UNMASKED_VENDOR_WEBGL) && void 0 !== pI ? pI : II.VENDOR)) && void 0 !== iI ? iI : "",
```

#### 715. `bundles/bloxd.io/main.js` (Changed code · before: `L15486` → after: `L15540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15540) · [Before (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15486)

```diff
-             return sD ? kD : void 0
+             return rI ? pI : void 0
```

#### 716. `bundles/bloxd.io/main.js` (Changed code · before: `L15513` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15567) · [Before (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15513)

```diff
-             return sD && null !== (DD = kD) && void 0 !== DD && DD.renderer ? kD : tD
+             return rI && null !== (II = pI) && void 0 !== II && II.renderer ? pI : kI
```

#### 717. `bundles/bloxd.io/main.js` (Changed code · before: `L15530` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15584) · [Before (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15530)

```diff
-             hD ??= null !== (JD = null === (FD = DD.getSupportedExtensions()) || void 0 === FD ? void 0 : FD.includes("KHR_parallel_shader_compile")) && void 0 !== JD ? JD : null
+             DI ??= null !== (JI = null === (iI = II.getSupportedExtensions()) || void 0 === iI ? void 0 : iI.includes("KHR_parallel_shader_compile")) && void 0 !== JI ? JI : null
```

#### 718. `bundles/bloxd.io/main.js` (Changed code · before: `L15550-L15566` → after: `L15604-L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15604-L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15604-L15612) · [Before (L15550-L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15550-L15566)

```diff
-         }, , , , , (DD, JD, FD) => {
-           FD.r(JD), FD.d(JD, {
-             enabledSites: () => yD,
-             enabledSubsites: () => hD,
-             getParentUrl: () => pD,
-             is99NightsCrazyGamesBundle: () => cD,
-             isDebugFrontendUrl: () => jD,
-             isDiscordClient: () => qD,
-             isFirebaseEnabled: () => CD,
-             isIframed: () => nD,
-             isThroughDiscordProxy: () => ID,
-             siteUsed: () => SD,
-             siteUsedData: () => tD,
-             siteUsedSearchParamKey: () => rD,
-             subsiteUsed: () => fD,
-             subsiteUsedData: () => eD,
- ... (1 more removed lines; see GitHub link above)
+         }, , , , , , , , , (II, JI, iI) => {
+           iI.d(JI, {
+             c: () => xI,
+             e: () => XI,
+             f: () => LI,
+             g: () => eI,
+             j: () => HI,
+             n: () => kI,
+             o: () => DI
```

#### 719. `bundles/bloxd.io/main.js` (Changed code · before: `L15568-L15573` → after: `L15614-L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15614-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15614-L15625) · [Before (L15568-L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15568-L15573)

```diff
-           var kD = FD(837),
-             sD = FD(708),
-             UD = FD(27),
-             xD = FD(121),
-             dD = FD(798),
-             uD = FD(828);
+           var pI = iI(853),
+             rI = iI(32);
+           const mI = "webGpuOldIntelSeen",
+             EI = "webGpuOldIntelDrawCheck",
+             gI = "webGpuOldIntelDrawCheckDirect",
+             wI = "webGpuOldIntelDrawCheckStops",
+             MI = 3,
+             uI = ["pass", "misdraw", "error", "timeout"];
+ 
+           function xI(II) {
+             II && !kI() && rI.g.setItem(mI, !0)
+           }
```

#### 720. `bundles/bloxd.io/main.js` (Changed code · before: `L15576` → after: `L15628-L15655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15628-L15655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15628-L15655) · [Before (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15576)

```diff
-             return xD.currentUrl.hasSearchParam("referrer") ? xD.currentUrl.getSearchParam("referrer") : window.location !== window.parent.location && document.referrer && "" !== document.referrer ? document.referrer : document.location.href
+             return !0 === rI.g.getItem(mI)
+           }
+ 
+           function eI() {
+             const II = rI.g.getItem(EI);
+             return uI.includes(II) ? II : null
+           }
+ 
+           function PI() {
+             const II = rI.g.getItem(wI);
+             return "number" === typeof II && Number.isFinite(II) ? II : 0
+           }
+ 
+           function DI(II, JI) {
+             rI.g.setItem(EI, II), rI.g.setItem(gI, !JI);
+             const iI = "error" === II || "timeout" === II;
+ ... (12 more added lines; see GitHub link above)
```

#### 721. `bundles/bloxd.io/main.js` (Changed code · before: `L15581-L15589` → after: `L15659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15659) · [Before (L15581-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15581-L15589)

```diff
-             try {
-               const {
-                 protocol: JD,
-                 hostname: FD
-               } = new URL(DD);
-               return "https:" === JD && zD.test(FD)
-             } catch {
-               return !1
-             }
+             return "webgl2" === II ? "old_intel_driver" : "failed" === II ? "old_intel_selftest" : null
```

#### 722. `bundles/bloxd.io/main.js` (Changed code · before: `L15591-L15758` → after: `L15661-L15670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15661-L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15661-L15670) · [Before (L15591-L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15591-L15758)

```diff
-           const tD = {
-               bloxd: {
-                 enabled: !0,
-                 showPrivacyPolicy: !0,
-                 adConfig: {
-                   playPrerollOnJoin: !0,
-                   showRewardedAds: !0,
-                   canUseBanners: !0,
-                   bannerSupportRules: [],
-                   checkBannerViewability: !0
-                 }
-               },
-               crazygames: {
-                 enabled: !0,
-                 showPrivacyPolicy: !1,
-                 adConfig: {
- ... (152 more removed lines; see GitHub link above)
+         }, , , (II, JI, iI) => {
+           iI.d(JI, {
+             c: () => gI,
+             f: () => kI,
+             h: () => wI,
+             k: () => xI
+           });
+           var pI = iI(860),
+             rI = iI(32),
+             mI = (iI(121), iI(866));
```

#### 723. `bundles/bloxd.io/main.js` (Changed code · before: `L15761` → after: `L15673-L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15673-L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15673-L15685) · [Before (L15761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15761)

```diff
-             return sD.l.includes(DD) && tD[DD].enabled
+             return function(II, JI) {
+               const iI = mI.ub[II].bucketWeights;
+               return (0, pI.b)(iI, JI, II)
+             }(II, function(II) {
+               const JI = `ab_p_${II}`;
+               let iI = NaN;
+               try {
+                 iI = parseFloat(rI.g.getItem(JI))
+               } catch (pI) {
+                 console.error(`Failed to parse user percentile for "${II}", defaulting to a random percentile:`, pI)
+               }
+               return (isNaN(iI) || iI < 0 || iI >= 1) && (iI = Math.random()), rI.g.setItem(JI, iI), iI
+             }(II))
```

#### 724. `bundles/bloxd.io/main.js` (Changed code · before: `L15764-L15814` → after: `L15688-L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15688-L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15688-L15691) · [Before (L15764-L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15764-L15814)

```diff
-               let DD = "bloxd";
-               const JD = (0, dD.c)();
-               if (null !== JD) {
-                 xD.currentUrl.removeSearchParam(rD);
-                 const DD = "ios" === JD.platform ? "mobileIos" : "mobileAndroid";
-                 return UD.l.setItem(BD, DD), DD
-               }
-               if (xD.currentUrl.hasSearchParam(rD)) {
-                 var FD, kD;
-                 const DD = xD.currentUrl.getSearchParam(rD);
-                 xD.currentUrl.removeSearchParam(rD);
-                 if (null !== (FD = null === (kD = tD[DD]) || void 0 === kD ? void 0 : kD.enabled) && void 0 !== FD && FD) return LD(DD) ? UD.l.setItem(BD, DD) : UD.l.removeItem(BD), DD;
-                 console.error("Found unsupported siteUsedSearchParamKey, ignoring it:", DD)
-               }
-               const sD = UD.l.getItem(BD);
-               if (LD(sD)) return console.info(`Site used is ${sD}, kept from this tab's entry URL`), sD;
- ... (35 more removed lines; see GitHub link above)
+             const II = {};
+             for (const JI in mI.ub) II[JI] = EI(JI);
+             return II
+           }();
```

#### 725. `bundles/bloxd.io/main.js` (Changed code · before: `L15816-L15817` → after: `L15693-L15698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15693-L15698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15693-L15698) · [Before (L15816-L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15816-L15817)

```diff
-           function qD() {
-             return "discord" === SD
+           function wI(II) {
+             const JI = mI.ub[II].bucketWeights;
+             return Object.entries(JI).some((II => {
+               let [JI, iI] = II;
+               return "control" !== JI && iI > 0
+             }))
```

#### 726. `bundles/bloxd.io/main.js` (Changed code · before: `L15820-L15821` → after: `L15702-L15703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15702-L15703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15702-L15703) · [Before (L15820-L15821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15820-L15821)

```diff
-           function ID() {
-             return qD() && window.location.hostname.endsWith(".discordsays.com")
+           function uI(II) {
+             return `ab_exposed_${II}`
```

#### 727. `bundles/bloxd.io/main.js` (Changed code · before: `L15824-L15825` → after: `L15706-L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15706-L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15706-L15707) · [Before (L15824-L15825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15824-L15825)

```diff
-           function cD() {
-             return "crazygames" === SD && "crazyGamesNinetyNineNightsBundle" === fD
+           function xI(II) {
+             MI.has(II) || (MI.add(II), rI.g.setItem(uI(II), !0))
```

#### 728. `bundles/bloxd.io/main.js` (Changed code · before: `L15828-L15829` → after: `L15710-L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15710-L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15710-L15711) · [Before (L15828-L15829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15828-L15829)

```diff
-           function CD() {
-             return !qD()
+           function kI(II) {
+             return MI.has(II) || !0 === rI.g.getItem(uI(II))
```

#### 729. `bundles/bloxd.io/main.js` (Changed code · before: `L15832-L15870` → after: `L15714-L15720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15714-L15720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15714-L15720) · [Before (L15832-L15870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15832-L15870)

```diff
-           FD.d(JD, {
-             c: () => uD,
-             e: () => zD,
-             f: () => pD
-           });
-           var kD = FD(803),
-             sD = FD(810);
-           let UD, xD;
- 
-           function dD() {
-             var DD, JD;
-             const FD = null === (DD = window.ReactNativeWebView) || void 0 === DD || null === (JD = DD.injectedObjectJson) || void 0 === JD ? void 0 : JD.call(DD),
-               UD = "string" === typeof FD ? function(DD) {
-                 let JD;
-                 try {
-                   JD = JSON.parse(DD)
- ... (23 more removed lines; see GitHub link above)
+           function pI(II, JI, iI) {
+             let pI = 0;
+             for (const mI in II) pI += II[mI];
+             let rI = 0;
+             for (const mI in II)
+               if (rI += II[mI], II[mI] > 0 && JI <= rI / pI) return mI;
+             throw new Error(`Failed to determine A/B testing bucket: test key=${iI} user percentile=${JI} bucket weights=${JSON.stringify(II)}`)
```

#### 730. `bundles/bloxd.io/main.js` (Changed code · before: `L15872-L15878` → after: `L15722-L15727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15722-L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15722-L15727) · [Before (L15872-L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15872-L15878)

```diff
- 
-           function zD() {
-             const DD = function(DD) {
-               const JD = /(?:^|\s)BloxdApp\/(\d+)(?=\s|$)/.exec(DD);
-               return null === JD ? null : Number(JD[1])
-             }(navigator.userAgent);
-             return void 0 !== window.ReactNativeWebView && null !== DD && DD >= 2
+           iI.d(JI, {
+             b: () => pI
+           })
+         }, , , , , , (II, JI, iI) => {
+           function pI(II) {
+             return II in GI
```

#### 731. `bundles/bloxd.io/main.js` (Changed code · before: `L15882-L15889` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15730) · [Before (L15882-L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15882-L15889)

```diff
-             d: () => hF,
-             g: () => PJ,
-             k: () => aJ,
-             m: () => GF,
-             p: () => DF,
-             t: () => UF,
-             x: () => XJ,
-             A: () => dF,
+             $: () => PI,
```

#### 732. `bundles/bloxd.io/main.js` (Changed code · before: `L15892-L15894` → after: `L15733-L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15733-L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15733-L15734) · [Before (L15892-L15894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15892-L15894)

```diff
-             I: () => eF,
-             J: () => MJ,
-             L: () => OJ,
+             H: () => kI,
+             K: () => qI,
```

#### 733. `bundles/bloxd.io/main.js` (Changed code · before: `L15898-L15901` → after: `L15739-L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15739-L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15739-L15743) · [Before (L15898-L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15898-L15901)

```diff
-             T: () => KD,
-             W: () => FF,
-             Z: () => fF,
-             $: () => iJ,
+             V: () => cI,
+             X: () => nI,
+             ab: () => LI,
+             cb: () => gI,
+             d: () => mI,
```

#### 734. `bundles/bloxd.io/main.js` (Changed code · before: `L15903` → after: `L15745-L15749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15745-L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15745-L15749) · [Before (L15903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15903)

```diff
-             hb: () => EJ,
+             fb: () => DI,
+             g: () => CI,
+             gb: () => EI,
+             ib: () => NI,
+             j: () => VI,
```

#### 735. `bundles/bloxd.io/main.js` (Changed code · before: `L15905-L15918` → after: `L15751-L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15751-L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15751-L15798) · [Before (L15905-L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15905-L15918)

```diff
-             mb: () => WJ,
-             pb: () => HJ
-           });
-           Object.freeze({
-             status: "aborted"
-           });
- 
-           function kD(DD, JD, FD) {
-             function kD(FD, kD) {
-               if (FD._zod || Object.defineProperty(FD, "_zod", {
-                   value: {
-                     def: kD,
-                     constr: xD,
-                     traits: new Set
+             n: () => AI,
+             pb: () => WI,
+             r: () => bI,
+             rb: () => wI,
+             sb: () => rI,
+             ub: () => GI,
+             v: () => eI,
+             w: () => xI,
+             xb: () => pI,
+             y: () => ZI
+           });
+           const rI = "firefox_exempt",
+             mI = "unexposed",
+             EI = "saved_fov",
+             gI = "not_new_device",
+             wI = new Set,
+ ... (32 more added lines; see GitHub link above)
```

#### 736. `bundles/bloxd.io/main.js` (Changed code · before: `L15920-L16010` → after: `L15800-L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15800-L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15800-L15810) · [Before (L15920-L16010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L15920-L16010)

```diff
-                   enumerable: !1
-                 }), FD._zod.traits.has(DD)) return;
-               FD._zod.traits.add(DD), JD(FD, kD);
-               const sD = xD.prototype,
-                 UD = Object.keys(sD);
-               for (let DD = 0; DD < UD.length; DD++) {
-                 const JD = UD[DD];
-                 JD in FD || (FD[JD] = sD[JD].bind(FD))
-               }
-             }
-             const sD = FD?.Parent ?? Object;
-             class UD extends sD {}
- 
-             function xD(DD) {
-               var JD;
-               const sD = FD?.Parent ? new UD : this;
- ... (75 more removed lines; see GitHub link above)
+                   on: {
+                     label: "Tutorial",
+                     description: "New players are guided to collect coal, then buy wool in the shop."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation"]
```

#### 737. `bundles/bloxd.io/main.js` (Changed code · before: `L16012-L16015` → after: `L15812-L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15812-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15812-L15830) · [Before (L16012-L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16012-L16015)

```diff
-               set(FD) {
-                 Object.defineProperty(DD, JD, {
-                   value: FD
-                 })
+               pirates_tutorial_v1: {
+                 name: "Pirates new-player tutorial",
+                 summary: "Whether first-time Pirates players are guided to a cannon.",
+                 arms: {
+                   off: {
+                     label: "No tutorial (current)",
+                     description: "First-time players start with no guidance."
+                   },
+                   on: {
+                     label: "Tutorial",
+                     description: "An arrow leads first-time players to the nearest cannon until they fire it."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 738. `bundles/bloxd.io/main.js` (Changed code · before: `L16017-L16158` → after: `L15832-L15843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15832-L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15832-L15843) · [Before (L16017-L16158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16017-L16158)

```diff
-               configurable: !0
-             })
-           }
- 
-           function hD(DD, JD, FD) {
-             Object.defineProperty(DD, JD, {
-               value: FD,
-               writable: !0,
-               enumerable: !0,
-               configurable: !0
-             })
-           }
- 
-           function rD() {
-             const DD = {};
-             for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
- ... (126 more removed lines; see GitHub link above)
+               tsunami_tutorial_v1: {
+                 name: "Tsunami new-player tutorial",
+                 summary: "Whether brand-new Tsunami players are guided through their first brainrot.",
+                 arms: {
+                   off: {
+                     label: "No tutorial (current)",
+                     description: "New players start with no guidance."
+                   },
+                   on: {
+                     label: "Tutorial",
+                     description: "Arrows and text guide new players to grab a brainrot, place it at their base and collect gold."
+                   }
```

#### 739. `bundles/bloxd.io/main.js` (Changed code · before: `L16160-L16192` → after: `L15845-L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15845-L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15845-L15847) · [Before (L16160-L16192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16160-L16192)

```diff
-                 uD = JD._zod.run({
-                   value: FD,
-                   issues: []
-                 }, xD);
-               if (uD instanceof Promise) throw new sD;
-               if (uD.issues.length) {
-                 const JD = new(UD?.Err ?? DD)(uD.issues.map((DD => ZD(DD, xD, dD()))));
-                 throw GD(JD, UD?.callee), JD
-               }
-               return uD.value
-             },
-             YD = ED(iD),
-             MD = DD => async (JD, FD, kD, sD) => {
-               const UD = kD ? Object.assign(kD, {
-                 async: !0
-               }) : {
- ... (17 more removed lines; see GitHub link above)
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
```

#### 740. `bundles/bloxd.io/main.js` (Changed code · before: `L16194-L16363` → after: `L15849-L15862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15849-L15862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15849-L15862) · [Before (L16194-L16363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16194-L16363)

```diff
-                 xD = JD._zod.run({
-                   value: FD,
-                   issues: []
-                 }, UD);
-               if (xD instanceof Promise) throw new sD;
-               return xD.issues.length ? {
-                 success: !1,
-                 error: new(DD ?? TD)(xD.issues.map((DD => ZD(DD, UD, dD()))))
-               } : {
-                 success: !0,
-                 data: xD.value
-               }
-             }, RD = aD(iD), HD = DD => async (JD, FD, kD) => {
-               const sD = kD ? Object.assign(kD, {
-                 async: !0
-               }) : {
- ... (154 more removed lines; see GitHub link above)
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation"]
+               },
+               containment_breach_thumbnail_v1: {
+                 name: "Containment Breach thumbnail",
+                 summary: "Ended 07-22: which picture Containment Breach's game card showed; the red-eyes picture is now everyone's.",
+                 arms: {
+                   redEyes: {
+                     label: "Red eyes",
+                     description: "The thumbnail picture with red eyes."
+                   },
+                   noRedEyes: {
+                     label: "Original picture",
+                     description: "The thumbnail picture it had before, without red eyes."
```

#### 741. `bundles/bloxd.io/main.js` (Changed code · before: `L16365-L16368` → after: `L15864-L15886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15864-L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15864-L15886) · [Before (L16365-L16368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16365-L16368)

```diff
-                   const dD = DD._zod.parse(UD, xD);
-                   if (dD instanceof Promise) {
-                     if (!1 === xD.async) throw new sD;
-                     return dD.then((DD => JD(DD, kD, xD)))
+                 },
+                 bucketWeights: {
+                   redEyes: 50,
+                   noRedEyes: 50
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation"]
+               },
+               skyblock_toll_v1: {
+                 name: "Skyblock hub portal toll",
+                 summary: "Ended 10-30: what brand-new Skyblock players paid to use each gated hub portal; free won and is now everyone's.",
+                 arms: {
+                   toll_5000: {
+                     label: "5,000 coins (old price)",
+                     description: "Each gated hub portal costs 5,000 coins, the old price."
+                   },
+ ... (7 more added lines; see GitHub link above)
```

#### 742. `bundles/bloxd.io/main.js` (Changed code · before: `L16370-L16387` → after: `L15888-L15907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15888-L15907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15888-L15907) · [Before (L16370-L16387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16370-L16387)

```diff
-                   return JD(dD, kD, xD)
-                 }
-               }
-               yD(DD, "~standard", (() => ({
-                 validate: JD => {
-                   try {
-                     const FD = RD(DD, JD);
-                     return FD.success ? {
-                       value: FD.data
-                     } : {
-                       issues: FD.error?.issues
-                     }
-                   } catch (FD) {
-                     return oD(DD, JD).then((DD => DD.success ? {
-                       value: DD.data
-                     } : {
- ... (2 more removed lines; see GitHub link above)
+                 },
+                 bucketWeights: {
+                   toll_5000: 1,
+                   toll_250: 1,
+                   toll_free: 1
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation"]
+               },
+               webgl_holdback_v1: {
+                 name: "Some devices kept on WebGL",
+                 summary: "Keeps a share of devices on WebGL by default, to compare frame rates with WebGPU.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU (current)",
+                     description: "WebGPU is on by default, the usual setting."
+ ... (4 more added lines; see GitHub link above)
```

#### 743. `bundles/bloxd.io/main.js` (Changed code · before: `L16390-L16719` → after: `L15910-L15931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15910-L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15910-L15931) · [Before (L16390-L16719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16390-L16719)

```diff
-                 vendor: "zod",
-                 version: 1
-               })))
-             })),
-             AD = kD("$ZodString", ((DD, JD) => {
-               var FD;
-               WD.init(DD, JD), DD._zod.pattern = [...DD?._zod.bag?.patterns ?? []].pop() ?? (FD = DD._zod.bag, new RegExp(`^${FD?`[\\s\\S]{${FD?.minimum??0},${FD?.maximum??""}}`:"[\\s\\S]*"}$`)), DD._zod.parse = (FD, kD) => {
-                 if (JD.coerce) try {
-                   FD.value = String(FD.value)
-                 } catch (kD) {}
-                 return "string" === typeof FD.value || FD.issues.push({
-                   expected: "string",
-                   code: "invalid_type",
-                   input: FD.value,
-                   inst: DD
-                 }), FD
- ... (314 more removed lines; see GitHub link above)
+                 bucketWeights: {
+                   lite_default: 95,
+                   webgl_default: 5
+                 },
+                 recordCcuAnalytics: !0,
+                 extraLabelValues: [rI]
+               },
+               intel_gen9_lite_v1: {
+                 name: "WebGPU on older Intel Windows PCs",
+                 summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics (about 2015 to 2020), which renderer each client defaults to.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU on both clients",
+                     description: "The old JS client and the new wasm client both default to WebGPU."
+                   },
+                   wasm_webgpu_default: {
+ ... (6 more added lines; see GitHub link above)
```

#### 744. `bundles/bloxd.io/main.js` (Changed code · before: `L16721-L16730` → after: `L15933-L15952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15933-L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15933-L15952) · [Before (L16721-L16730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16721-L16730)

```diff
-                   if (uD.issues.length) {
-                     "loose" === JD.mode ? FD.value[xD] = sD[xD] : FD.issues.push({
-                       code: "invalid_key",
-                       origin: "record",
-                       issues: uD.issues.map((DD => ZD(DD, kD, dD()))),
-                       input: xD,
-                       path: [xD],
-                       inst: DD
-                     });
-                     continue
+                 },
+                 bucketWeights: {
+                   lite_default: 10,
+                   wasm_webgpu_default: 80,
+                   webgl_default: 10
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["qM", "eM"]
+               },
+               gpu_class_webgl_v1: {
+                 name: "WebGPU on GPUs that default to WebGL2",
+                 summary: "On GPUs where the new client defaults to WebGL2, and Windows PCs without full WebGPU, whether some keep WebGPU.",
+                 arms: {
+                   webgpu_default: {
+                     label: "WebGPU",
+                     description: "WebGPU stays the default on these GPUs."
+ ... (4 more added lines; see GitHub link above)
```

#### 745. `bundles/bloxd.io/main.js` (Changed code · before: `L16732-L16826` → after: `L15954-L15968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15954-L15968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15954-L15968) · [Before (L16732-L16826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16732-L16826)

```diff
-                   const pD = JD.valueType._zod.run({
-                     value: sD[xD],
-                     issues: []
-                   }, kD);
-                   pD instanceof Promise ? UD.push(pD.then((DD => {
-                     DD.issues.length && FD.issues.push(...cD(xD, DD.issues)), FD.value[uD.value] = DD.value
-                   }))) : (pD.issues.length && FD.issues.push(...cD(xD, pD.issues)), FD.value[uD.value] = pD.value)
-                 }
-               }
-               return UD.length ? Promise.all(UD).then((() => FD)) : FD
-             }
-           }));
-           const yJ = kD("$ZodEnum", ((DD, JD) => {
-               WD.init(DD, JD);
-               const FD = uD(JD.entries),
-                 kD = new Set(FD);
- ... (79 more removed lines; see GitHub link above)
+                 },
+                 bucketWeights: {
+                   webgpu_default: 10,
+                   webgl_default: 90
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["qM", "eM"]
+               },
+               gpu_class_webgl_v2_bifrost: {
+                 name: "WebGPU on older Mali Android phones",
+                 summary: "On Android phones with Mali-G31 to G76 graphics, whether a few keep WebGPU as the default instead of WebGL2.",
+                 arms: {
+                   bifrost_webgpu: {
+                     label: "WebGPU",
+                     description: "WebGPU stays the default on these phones."
```

#### 746. `bundles/bloxd.io/main.js` (Changed code · before: `L16828-L16832` → after: `L15970-L15989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15970-L15989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15970-L15989) · [Before (L16828-L16832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16828-L16832)

```diff
-                   input: DD.value
-                 }), DD.issues = []), DD))) : (DD.value = kD.value, kD.issues.length && (DD.value = JD.catchValue({
-                   ...DD,
-                   error: {
-                     issues: kD.issues.map((DD => ZD(DD, FD, dD())))
+                   bifrost_webgl2: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default on these phones, as their WebGPU froze and loaded slower."
+                   }
+                 },
+                 bucketWeights: {
+                   bifrost_webgpu: 5,
+                   bifrost_webgl2: 95
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["qM", "eM"],
+                 primaryMetric: "visit_play_minutes"
+               },
+               gpu_class_webgl_v3_adreno6_app: {
+                 name: "WebGL2 on Adreno 6 Android app phones",
+                 summary: "Ended 12-12: Adreno 6xx Android app phones keep WebGPU as the default; WebGL2 was not better and stays as a 5% holdback.",
+ ... (4 more added lines; see GitHub link above)
```

#### 747. `bundles/bloxd.io/main.js` (Changed code · before: `L16834-L17758` → after: `L15991-L16113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15991-L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L15991-L16113) · [Before (L16834-L17758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L16834-L17758)

```diff
-                   input: DD.value
-                 }), DD.issues = []), DD)
-               }
-             })),
-             qJ = kD("$ZodPipe", ((DD, JD) => {
-               WD.init(DD, JD), yD(DD._zod, "values", (() => JD.in._zod.values)), yD(DD._zod, "optin", (() => JD.in._zod.optin)), yD(DD._zod, "optout", (() => JD.out._zod.optout)), yD(DD._zod, "propValues", (() => JD.in._zod.propValues)), DD._zod.parse = (DD, FD) => {
-                 if ("backward" === FD.direction) {
-                   const kD = JD.out._zod.run(DD, FD);
-                   return kD instanceof Promise ? kD.then((DD => IJ(DD, JD.in, FD))) : IJ(kD, JD.in, FD)
-                 }
-                 const kD = JD.in._zod.run(DD, FD);
-                 return kD instanceof Promise ? kD.then((DD => IJ(DD, JD.out, FD))) : IJ(kD, JD.out, FD)
-               }
-             }));
- 
-           function IJ(DD, JD, FD) {
- ... (909 more removed lines; see GitHub link above)
+                   adreno6_webgl2: {
+                     label: "WebGL2",
+                     description: "WebGL2 is the default on these phones."
+                   }
+                 },
+                 bucketWeights: {
+                   adreno6_webgpu: 95,
+                   adreno6_webgl2: 5
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["qM", "eM"],
+                 primaryMetric: "visit_play_minutes"
+               },
+               gpu_class_webgl_v4_gen11_low: {
+                 name: "WebGPU on Jasper Lake and Elkhart Lake Windows PCs",
+                 summary: "On Windows PCs with Intel Jasper Lake, Elkhart Lake or Lakefield graphics, whether the game defaults to WebGPU or WebGL2.",
+ ... (107 more added lines; see GitHub link above)
```

#### 748. `bundles/bloxd.io/main.js` (Changed code · before: `L17760-L17807` → after: `L16115-L16145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16115-L16145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16115-L16145) · [Before (L17760-L17807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17760-L17807)

```diff
-               knockbackPotionForceAmt: 700 / 30,
-               playerEyeToHeightRatio: .9,
-               crouchingEyeHeightRatio: .75,
-               sittingEyeHeightRatio: .8,
-               cj: 32,
-               ironChestPasskeyLength: 4,
-               wrongIronChestPasskeyThiefPunishmentDuration: 3e4,
-               defaultChunkHorizAddDistance: 2,
-               defaultChunkVertAddDistance: 2,
-               maxChunkHorizAddDistance: 10,
-               maxChunkVertAddDistance: 3,
-               se: !0,
-               clientTicksPerSecond: 30,
-               serverTicksPerSecond: 20,
-               saveInterval: 12e4,
-               Ue: 6,
- ... (32 more removed lines; see GitHub link above)
+               hotbar_scale_kbm_v1: {
+                 name: "Mouse and keyboard hotbar size for new players",
+                 summary: "How big the hotbar and the bars over it are by default for new mouse and keyboard players.",
+                 arms: {
+                   scale_85: {
+                     label: "Smaller",
+                     description: "The hotbar and its bars are 85% of today's size by default."
+                   },
+                   scale_115: {
+                     label: "Bigger",
+                     description: "The hotbar and its bars are 115% of today's size by default."
+                   },
+                   scale_130: {
+                     label: "Biggest",
+                     description: "The hotbar and its bars are 130% of today's size by default."
+                   },
+ ... (15 more added lines; see GitHub link above)
```

#### 749. `bundles/bloxd.io/main.js` (Changed code · before: `L17809-L17827` → after: `L16147-L16324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16147-L16324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16147-L16324) · [Before (L17809-L17827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17809-L17827)

```diff
-               nonRenameableItems: ["Name Tag", "Book"],
-               xe: 3,
-               maxNumVisibleEntitiesOfSingleType: 100,
-               discordProductionId: sD.j,
-               discordPreprodId: sD.h,
-               googleClientID: "227459723925-s9g283q0q60ja2m18vgsrkaggo5b4i8t.apps.googleusercontent.com",
-               turnstileDisabled: !1 === kD.e.greenlightChecksEnabled,
-               recaptchaDisabled: !1 === kD.e.greenlightChecksEnabled,
-               maxVelocity: 1e3,
-               maxImpulse: 1e3,
-               maxCoord: 4e5,
-               bookshelfBookCount: 6,
-               mailboxBookCount: 10
-             },
-             xD = {
-               serverDisconnected: {
- ... (3 more removed lines; see GitHub link above)
+               ios_icon_worker_v1: {
+                 name: "Block icon drawing and iOS crashes",
+                 summary: "On Safari and iOS, whether drawing block icons in a background worker makes the page crash more.",
+                 arms: {
+                   worker: {
+                     label: "Background (current)",
+                     description: "Block icons are drawn in a background worker, as everywhere else."
+                   },
+                   page: {
+                     label: "On the page",
+                     description: "Block icons are drawn on the page itself, as older Safari does."
+                   }
+                 },
+                 bucketWeights: {
+                   worker: 50,
+                   page: 50
+ ... (162 more added lines; see GitHub link above)
```

#### 750. `bundles/bloxd.io/main.js` (Changed code · before: `L17829-L17832` → after: `L16326-L16351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16326-L16351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16326-L16351) · [Before (L17829-L17832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17829-L17832)

```diff
-               inactivity: {
-                 code: 4001,
-                 text: "Kicked for inactivity.",
-                 canReconnect: !0
+               onboarding_popup_v1: {
+                 name: "New-player welcome screen",
+                 summary: "Whether a new player's first home page asks for a name and a look.",
+                 arms: {
+                   one_screen: {
+                     label: "Name and look screen",
+                     description: "New players pick a name and a look on one screen."
+                   },
+                   one_screen_signin: {
+                     label: "Name and look with log in",
+                     description: "As the name and look screen, with an optional log in row for players not logged in."
+                   },
+                   control: {
+                     label: "No screen (current)",
+                     description: "New players land on the home page with nothing shown, as before."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 751. `bundles/bloxd.io/main.js` (Changed code · before: `L17834-L17837` → after: `L16353-L16373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16353-L16373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16353-L16373) · [Before (L17834-L17837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17834-L17837)

```diff
-               invalidOnjoinArgs: {
-                 code: 4002,
-                 text: "This is a bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
-                 canReconnect: !1
+               ios_lowmem_msaa_v1: {
+                 name: "Antialiasing off on low-memory iOS",
+                 summary: "On iPhones and iPads with 3 GB or less, whether antialiasing off by default cuts crashes (only while switched on).",
+                 arms: {
+                   msaa_off: {
+                     label: "Antialiasing off",
+                     description: "Antialiasing is off by default, to save memory; players can turn it on."
+                   },
+                   control: {
+                     label: "Usual default (current)",
+                     description: "Antialiasing keeps its usual default."
+                   }
+                 },
+                 bucketWeights: {
+                   msaa_off: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 752. `bundles/bloxd.io/main.js` (Changed code · before: `L17839-L17842` → after: `L16375-L16405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16375-L16405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16375-L16405) · [Before (L17839-L17842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17839-L17842)

```diff
-               outdatedVersion: {
-                 code: 4004,
-                 text: "Running outdated client version\nRefresh your page",
-                 canReconnect: !1
+               save_prompt_where_v1: {
+                 name: "Where guests are asked to save",
+                 summary: "Where a guest who plays is asked to log in to keep their progress, beyond today's homepage pop-up (not CrazyGames).",
+                 arms: {
+                   in_game: {
+                     label: "Card in the game",
+                     description: "A small corner card at a calm moment after 10 minutes of play."
+                   },
+                   exit_sheet: {
+                     label: "Ask on leaving",
+                     description: "A sheet asks them to save when they press Leave Lobby."
+                   },
+                   hud_chip: {
+                     label: "Save button",
+                     description: "A small Save button in the corner from 5 minutes of play."
+                   },
+ ... (15 more added lines; see GitHub link above)
```

#### 753. `bundles/bloxd.io/main.js` (Changed code · before: `L17844-L17847` → after: `L16407-L16427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16407-L16427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16407-L16427) · [Before (L17844-L17847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17844-L17847)

```diff
-               wrongLobbyGame: {
-                 code: 4005,
-                 text: "Invalid lobby game. This is a bug, please report it on discord.",
-                 canReconnect: !1
+               save_prompt_look_v1: {
+                 name: "Save prompt wording",
+                 summary: "What the save pop-up says to a guest (not CrazyGames).",
+                 arms: {
+                   value: {
+                     label: "Save your progress",
+                     description: "Says how long they played and that guest progress lives only in this browser."
+                   },
+                   classic: {
+                     label: "Log in (current)",
+                     description: 'Today\'s "Log in to keep your progress".'
+                   }
+                 },
+                 bucketWeights: {
+                   value: 1,
+                   classic: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 754. `bundles/bloxd.io/main.js` (Changed code · before: `L17849-L17852` → after: `L16429-L16449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16429-L16449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16429-L16449) · [Before (L17849-L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17849-L17852)

```diff
-               lobbyDoesntExist: {
-                 code: 4006,
-                 text: "Invalid lobby. This is a bug, please report it on discord.",
-                 canReconnect: !1
+               app_prompt_ingame_v1: {
+                 name: "Get the app, in the game",
+                 summary: "Phone and tablet browser players on bloxd.io are also asked to get the app inside a game.",
+                 arms: {
+                   in_game: {
+                     label: "Card in the game",
+                     description: "A small corner card at a calm moment after 10 minutes of play."
+                   },
+                   control: {
+                     label: "Homepage only (current)",
+                     description: "Only today's homepage pop-up."
+                   }
+                 },
+                 bucketWeights: {
+                   in_game: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 755. `bundles/bloxd.io/main.js` (Changed code · before: `L17854-L17857` → after: `L16451-L16471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16451-L16471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16451-L16471) · [Before (L17854-L17857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17854-L17857)

```diff
-               invalidOnJoinArgs3: {
-                 code: 4007,
-                 text: "Broken lobby? This is a bug, pls report on discord.",
-                 canReconnect: !1
+               daily_drop_ingame_v1: {
+                 name: "Daily chest ready, in the game",
+                 summary: "Players are told in the game when their Lucky Skin Block is ready.",
+                 arms: {
+                   toast: {
+                     label: "Card in the game",
+                     description: "A card at 3 minutes of play, once per chest, opening the Store over the game."
+                   },
+                   control: {
+                     label: "Homepage only (current)",
+                     description: "Only the homepage pointer and the Store."
+                   }
+                 },
+                 bucketWeights: {
+                   toast: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 756. `bundles/bloxd.io/main.js` (Changed code · before: `L17859-L17862` → after: `L16473-L16493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16473-L16493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16473-L16493) · [Before (L17859-L17862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17859-L17862)

```diff
-               gameOrPluginKick: {
-                 code: 4008,
-                 text: "",
-                 canReconnect: !1
+               ios_iphone_lowmem_v1: {
+                 name: "Lighter memory use on iPhones",
+                 summary: "On iPhone Safari, except models known to have 6 GB, whether using less memory cuts crashes.",
+                 arms: {
+                   lighter: {
+                     label: "Lighter memory",
+                     description: "When memory runs high, the game frees stored sounds and sheds load, such as render distance."
+                   },
+                   control: {
+                     label: "Usual memory (current)",
+                     description: "Memory is used as usual."
+                   }
+                 },
+                 bucketWeights: {
+                   lighter: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 757. `bundles/bloxd.io/main.js` (Changed code · before: `L17864-L17867` → after: `L16495-L16515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16495-L16515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16495-L16515) · [Before (L17864-L17867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17864-L17867)

```diff
-               invalidOnJoinArgs7: {
-                 code: 4009,
-                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (7).\n",
-                 canReconnect: !1
+               ios_mid_frames_v1: {
+                 name: "Extra frames on 120 Hz iPhones and iPads",
+                 summary: "On iPhones and iPads with 120 Hz screens, whether drawing an extra frame between the usual ones makes turning smoother.",
+                 arms: {
+                   mid_frames: {
+                     label: "Extra in-between frames",
+                     description: "Between its usual frames the game draws one more, turning the camera by the latest touch."
+                   },
+                   control: {
+                     label: "Usual frames (current)",
+                     description: "The game draws its frames as usual."
+                   }
+                 },
+                 bucketWeights: {
+                   mid_frames: 10,
+                   control: 90
+ ... (5 more added lines; see GitHub link above)
```

#### 758. `bundles/bloxd.io/main.js` (Changed code · before: `L17869-L17872` → after: `L16517-L16563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16517-L16563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16517-L16563) · [Before (L17869-L17872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17869-L17872)

```diff
-               loadDbValsError: {
-                 code: 4010,
-                 text: "Error occured loading database values in onAuth. This is a bug, pls report on discord.",
-                 canReconnect: !0
+               ios_banner_v1: {
+                 name: "Lighter banner ads on iOS",
+                 summary: "On bloxd.io in an iPhone or iPad browser, whether fewer or unloaded banner ads cut crashes.",
+                 arms: {
+                   clear: {
+                     label: "Unload hidden banners",
+                     description: "A banner ad seen for 3 s, then hidden for 30 s, is unloaded instead of kept in the background."
+                   },
+                   nobanner: {
+                     label: "No in-game banners",
+                     description: "No banner ads on the respawn screen, in-game menu or inventory, and hidden ones are unloaded."
+                   },
+                   control: {
+                     label: "Usual banners (current)",
+                     description: "Banner ads show and stay loaded as usual."
+                   }
+ ... (31 more added lines; see GitHub link above)
```

#### 759. `bundles/bloxd.io/main.js` (Changed code · before: `L17874-L17877` → after: `L16565-L16584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16565-L16584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16565-L16584) · [Before (L17874-L17877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17874-L17877)

```diff
-               noNameError: {
-                 code: 4011,
-                 text: "Account does not have saved name. Try rejoining. If this keeps happening, pls report on discord.",
-                 canReconnect: !0
+               safari27_lite_v1: {
+                 name: "WebGPU on iPadOS 27",
+                 summary: "On iPads on iPadOS 27 in the browser, whether the old JS client defaults to WebGPU.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU",
+                     description: "WebGPU is the default on iPads."
+                   },
+                   webgl_default: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default on iPads."
+                   }
+                 },
+                 bucketWeights: {
+                   lite_default: 10,
+                   webgl_default: 90
+ ... (4 more added lines; see GitHub link above)
```

#### 760. `bundles/bloxd.io/main.js` (Changed code · before: `L17879-L17882` → after: `L16586-L16611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16586-L16611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16586-L16611) · [Before (L17879-L17882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17879-L17882)

```diff
-               roomDisposedEarlyError: {
-                 code: 4012,
-                 text: "Error: Room was disposed at start of onAuth called. If this happens repeatedly, pls report on discord.",
-                 canReconnect: !0
+               loading_character_v1: {
+                 bucketWeights: {
+                   immediate: 1,
+                   at_ready: 0,
+                   control: 0
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["site_used"],
+                 ccuFromExposure: !0,
+                 primaryMetric: "return_day_1",
+                 name: "Your character on the loading screen",
+                 summary: "Ended 12-03: every player's loading screen shows their character and party from the start.",
+                 arms: {
+                   immediate: {
+                     label: "From the start (current)",
+                     description: "Your character and party stand on the loading screen as soon as it shows."
+ ... (10 more added lines; see GitHub link above)
```

#### 761. `bundles/bloxd.io/main.js` (Changed code · before: `L17884-L17887` → after: `L16613-L16633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16613-L16633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16613-L16633) · [Before (L17884-L17887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17884-L17887)

```diff
-               duplicateLobbyNameError: {
-                 code: 4013,
-                 text: "Error: Server created two rooms with same lobby name. If this happens repeatedly, pls report on discord.",
-                 canReconnect: !0
+               enter_prompt_navy_v1: {
+                 name: "Plain prompt after leaving fullscreen",
+                 summary: "In game on Android and desktop browsers, whether a plain prompt after leaving fullscreen keeps players playing.",
+                 arms: {
+                   navy: {
+                     label: "Plain navy",
+                     description: "After leaving fullscreen, the Enter Bloxd prompt is plain navy with the game hidden behind it."
+                   },
+                   control: {
+                     label: "Blurred game (current)",
+                     description: "After leaving fullscreen, the Enter Bloxd prompt shows the blurred game behind it."
+                   }
+                 },
+                 bucketWeights: {
+                   navy: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 762. `bundles/bloxd.io/main.js` (Changed code · before: `L17889-L17892` → after: `L16635-L16655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16635-L16655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16635-L16655) · [Before (L17889-L17892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17889-L17892)

```diff
-               idBanned: {
-                 code: 4014,
-                 text: "",
-                 canReconnect: !1
+               new_player_games_v1: {
+                 name: "Great First Games row for new players",
+                 summary: "New players on bloxd.io and the apps: does a first-week row of the player-made games new players return to bring more back?",
+                 arms: {
+                   row: {
+                     label: "Great First Games row",
+                     description: "A row below Top Games of player-made games new players come back from most."
+                   },
+                   control: {
+                     label: "No row (current)",
+                     description: "The homepage stays as it is."
+                   }
+                 },
+                 bucketWeights: {
+                   row: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 763. `bundles/bloxd.io/main.js` (Changed code · before: `L17894-L17897` → after: `L16657-L16681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16657-L16681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16657-L16681) · [Before (L17894-L17897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17894-L17897)

```diff
-               onJoinError: {
-                 code: 4015,
-                 text: "Error during onJoin. This is a bug, pls report on discord.",
-                 canReconnect: !0
+               smp2_first_goal_v1: {
+                 name: "SMP first goal",
+                 summary: "For players new to the Bloxd SMP: today's one-step tutorial, a five-step Starter Path card, or the portal first.",
+                 bucketWeights: {
+                   starter_path: 0,
+                   portal_first: 0,
+                   control: 1
+                 },
+                 arms: {
+                   starter_path: {
+                     label: "Starter Path",
+                     description: "A card with five steps, from selling the starter dirt to a first wood pickaxe, then 100 gold."
+                   },
+                   portal_first: {
+                     label: "Portal first",
+                     description: "A card with two steps: jump into the portal, then chop 3 logs."
+ ... (9 more added lines; see GitHub link above)
```

#### 764. `bundles/bloxd.io/main.js` (Changed code · before: `L17899-L17902` → after: `L16683-L16702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16683-L16702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16683-L16702) · [Before (L17899-L17902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17899-L17902)

```diff
-               serverShuttingDownError: {
-                 code: 4016,
-                 text: "Error: Server is in the middle of the shutdown process. If this happens repeatedly, pls report on discord.",
-                 canReconnect: !1
+               smp2_landing_v1: {
+                 name: "SMP safe first landings",
+                 summary: "For players new to the Bloxd SMP: where the portal drops them on their first three trips.",
+                 bucketWeights: {
+                   safe: 0,
+                   control: 1
+                 },
+                 arms: {
+                   safe: {
+                     label: "Safe landings",
+                     description: "The first three portal trips land in a forest at least 150 blocks from any protected base."
+                   },
+                   control: {
+                     label: "Anywhere (current)",
+                     description: "Each trip lands anywhere 100 to 9,999 blocks out."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 765. `bundles/bloxd.io/main.js` (Changed code · before: `L17904-L17907` → after: `L16704-L16723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16704-L16723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16704-L16723) · [Before (L17904-L17907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17904-L17907)

```diff
-               invalidOnjoinArgs4: {
-                 code: 4017,
-                 text: "Bug in bloxd.\nLeave reason: Invalid onJoin arguments.\n",
-                 canReconnect: !1
+               smp2_starter_kit_v1: {
+                 name: "SMP starter kit",
+                 summary: "For players new to the Bloxd SMP: tools and food on their first portal landing.",
+                 bucketWeights: {
+                   kit: 0,
+                   control: 1
+                 },
+                 arms: {
+                   kit: {
+                     label: "Starter kit",
+                     description: "A wood pickaxe, a wood axe and 3 bread on the first landing."
+                   },
+                   control: {
+                     label: "No kit (current)",
+                     description: "Nothing extra."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 766. `bundles/bloxd.io/main.js` (Changed code · before: `L17909-L17912` → after: `L16725-L16744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16725-L16744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16725-L16744) · [Before (L17909-L17912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17909-L17912)

```diff
-               clientLeftDuringAuth: {
-                 code: 4018,
-                 text: "Client left during onAuth.\nThis is a bug, please report on discord.\n",
-                 canReconnect: !0
+               smp2_return_gift_v1: {
+                 name: "SMP come-back gift",
+                 summary: "For players new to the Bloxd SMP: an Iron Pickaxe promised for coming back the next day.",
+                 bucketWeights: {
+                   tomorrow_gift: 0,
+                   control: 1
+                 },
+                 arms: {
+                   tomorrow_gift: {
+                     label: "Come-back gift",
+                     description: "A minute in, a card promises an Iron Pickaxe; a visit at least 12 hours later gives it."
+                   },
+                   control: {
+                     label: "No gift (current)",
+                     description: "Nothing promised."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 767. `bundles/bloxd.io/main.js` (Changed code · before: `L17914-L17917` → after: `L16746-L16766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16746-L16766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16746-L16766) · [Before (L17914-L17917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17914-L17917)

```diff
-               invalidOnJoinArgs5: {
-                 code: 4019,
-                 text: "This is a bug in bloxd.\nIssue: onjoin arguments are invalid.\n",
-                 canReconnect: !1
+               ios_model_workers_v1: {
+                 name: "One model worker on the iPad app",
+                 summary: "On iPads without an M chip in the iOS app, whether building 3D models on one worker, not two, cuts crashes.",
+                 arms: {
+                   one: {
+                     label: "One model worker",
+                     description: "3D models build on one background worker, to save memory."
+                   },
+                   control: {
+                     label: "Two model workers (current)",
+                     description: "3D models build on two background workers, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   one: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 768. `bundles/bloxd.io/main.js` (Changed code · before: `L17919-L17922` → after: `L16768-L16788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16768-L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16768-L16788) · [Before (L17919-L17922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17919-L17922)

```diff
-               VpnIp: {
-                 code: 4020,
-                 text: "Your network's IP is listed as a proxy or VPN.\nIf you use one, turn it off and refresh the page.\n",
-                 canReconnect: !1
+               ios_oldramp_v1: {
+                 name: "First-play ramp on old small iOS",
+                 summary: "Stopped 12-12: whether a first-play ramp on 2-3 GB iOS 16 and older devices cuts crashes; it didn't, so no ramp.",
+                 arms: {
+                   ramp: {
+                     label: "First-play ramp",
+                     description: "After joining, view distance and model loads step up as memory allows."
+                   },
+                   control: {
+                     label: "No ramp (current)",
+                     description: "After joining, everything loads at once, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   ramp: 0,
+                   control: 100
+ ... (5 more added lines; see GitHub link above)
```

#### 769. `bundles/bloxd.io/main.js` (Changed code · before: `L17924-L17927` → after: `L16790-L16810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16790-L16810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16790-L16810) · [Before (L17924-L17927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17924-L17927)

```diff
-               cannotJoinTwice: {
-                 code: 4022,
-                 text: "Your account is already playing.",
-                 canReconnect: !1
+               gifting_system_v1: {
+                 name: "Gifting system",
+                 summary: "Gift senders: wraps, messages and gift openings, against today's gifts (accounts, split by the server).",
+                 arms: {
+                   gifting: {
+                     label: "Wraps and messages",
+                     description: "Senders pick wraps and messages, and gifts open with a show."
+                   },
+                   control: {
+                     label: "Today's gifts (current)",
+                     description: "Gifts send and arrive as they do today."
+                   }
+                 },
+                 bucketWeights: {
+                   gifting: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 770. `bundles/bloxd.io/main.js` (Changed code · before: `L17929-L17932` → after: `L16812-L16831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16812-L16831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16812-L16831) · [Before (L17929-L17932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17929-L17932)

```diff
-               banned: {
-                 code: 4023,
-                 text: "",
-                 canReconnect: !1
+               post_match_screen_v1: {
+                 name: "Match results screen",
+                 summary: "After a session-mode match, whether players see a results screen or today's text line.",
+                 arms: {
+                   results: {
+                     label: "Results screen",
+                     description: "Victory or Defeat, the winners, every player's stats with Advanced stats, MVP and SVPs, and Play Again."
+                   },
+                   control: {
+                     label: "Text line (current)",
+                     description: 'The usual "team wins" text over the match.'
+                   }
+                 },
+                 bucketWeights: {
+                   results: 1,
+                   control: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 771. `bundles/bloxd.io/main.js` (Changed code · before: `L17934-L17937` → after: `L16833-L16863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16833-L16863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16833-L16863) · [Before (L17934-L17937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17934-L17937)

```diff
-               wrongLobbyVariation: {
-                 code: 4024,
-                 text: "Invalid lobby variation. This is a bug, please report it on discord.",
-                 canReconnect: !1
+               cg_first_screen_v1: {
+                 name: "CrazyGames first screen",
+                 summary: "What a new CrazyGames player's first home page shows.",
+                 arms: {
+                   control: {
+                     label: "Current page",
+                     description: "Today's home page."
+                   },
+                   hero_bedwars: {
+                     label: "Big Bedwars card",
+                     description: "A big Play now card for Bedwars above Top Games, until they've started 3 games."
+                   },
+                   hero_factory: {
+                     label: "Big Factory card",
+                     description: "A big Play now card for Build a Factory 2 above Top Games, until 3 games."
+                   },
+ ... (15 more added lines; see GitHub link above)
```

#### 772. `bundles/bloxd.io/main.js` (Changed code · before: `L17939-L17942` → after: `L16865-L16890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16865-L16890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16865-L16890) · [Before (L17939-L17942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17939-L17942)

```diff
-               loadProxyTypeError: {
-                 code: 4025,
-                 text: "Error occured loading proxy type in onAuth. This is a bug, pls report on discord.",
-                 canReconnect: !0
+               cg_save_progress_v1: {
+                 name: "CrazyGames save your progress",
+                 summary: "Whether CrazyGames guests back from 10+ minutes of play are asked to log in to save their progress.",
+                 arms: {
+                   control: {
+                     label: "Sign-in prompt only (current)",
+                     description: "Only the existing sign-in prompt."
+                   },
+                   home_card: {
+                     label: "Home page card",
+                     description: "A card above Top Games on each return home once they have played 10+ minutes that visit, until closed."
+                   },
+                   popup: {
+                     label: "Popup",
+                     description: "The same ask as a popup, once per device."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 773. `bundles/bloxd.io/main.js` (Changed code · before: `L17944-L17947` → after: `L16892-L16912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16892-L16912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16892-L16912) · [Before (L17944-L17947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17944-L17947)

```diff
-               loadRecaptchaError: {
-                 code: 4026,
-                 text: "Error occured loading recaptcha values in onAuth. This is a bug, pls report on discord.",
-                 canReconnect: !1
+               classic_home_v1: {
+                 name: "Old home page for new players",
+                 summary: "Whether new players do better on the home page from before September's redesign.",
+                 arms: {
+                   control: {
+                     label: "Current page",
+                     description: "Today's home page."
+                   },
+                   classic: {
+                     label: "Old home page",
+                     description: "The narrow friends strip, the header with its button row, a second page of Top Games and 8 games per row."
+                   }
+                 },
+                 bucketWeights: {
+                   control: 1,
+                   classic: 0
+ ... (5 more added lines; see GitHub link above)
```

#### 774. `bundles/bloxd.io/main.js` (Changed code · before: `L17949-L17952` → after: `L16914-L16935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16914-L16935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16914-L16935) · [Before (L17949-L17952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17949-L17952)

```diff
-               socialPlayerAttemptJoinError: {
-                 code: 4027,
-                 text: "Error occured during social playerAttemptJoin in onAuth.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
-                 canReconnect: !1
+               mobile_home_v1: {
+                 name: "Mobile home page",
+                 summary: "Whether phones and tablets do better on a home page laid out for them.",
+                 arms: {
+                   new_home: {
+                     label: "Mobile home page",
+                     description: "A home page, nav bar and page chrome laid out for phones and tablets."
+                   },
+                   control: {
+                     label: "Current page",
+                     description: "Today's home page."
+                   }
+                 },
+                 bucketWeights: {
+                   new_home: 50,
+                   control: 50
+ ... (6 more added lines; see GitHub link above)
```

#### 775. `bundles/bloxd.io/main.js` (Changed code · before: `L17954-L17957` → after: `L16937-L16958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16937-L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16937-L16958) · [Before (L17954-L17957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17954-L17957)

```diff
-               socialPlayerAttemptJoinFail: {
-                 code: 4028,
-                 text: "Social playerAttemptJoin failed.\nYour account may be playing in another tab or location.\nThis is a bug, pls report on discord.",
-                 canReconnect: !1
+               portrait_fov_v1: {
+                 name: "Wider view when upright",
+                 summary: "Whether upright screens (phones, tablets, tall windows) get a wider default field of view, for players with no view setting saved.",
+                 arms: {
+                   wide: {
+                     label: "Wider view",
+                     description: "Upright screens default to a wider view; sideways play is unchanged."
+                   },
+                   control: {
+                     label: "Current view (current)",
+                     description: "Upright screens keep today's default view setting (120)."
+                   }
+                 },
+                 bucketWeights: {
+                   wide: 1,
+                   control: 1
+ ... (6 more added lines; see GitHub link above)
```

#### 776. `bundles/bloxd.io/main.js` (Changed code · before: `L17959-L17962` → after: `L16960-L17000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16960-L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L16960-L17000) · [Before (L17959-L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17959-L17962)

```diff
-               roomDisposedLateError: {
-                 code: 4029,
-                 text: "Error: Room was disposed at end of onAuth called. If this happens repeatedly, pls report on discord.",
-                 canReconnect: !0
+               interest_picker_v1: {
+                 name: "Ask new players what they like to play",
+                 summary: "New players on bloxd.io and the apps: does asking what they like to play, and showing those games first, bring more back?",
+                 arms: {
+                   strip_reorder: {
+                     label: "Strip, picks first",
+                     description: "A strip above Top Games asks what they like to play; the picked kinds of game move to the front."
+                   },
+                   strip_ask: {
+                     label: "Strip, nothing moves",
+                     description: "The same strip, but the homepage stays as it is: what asking alone does."
+                   },
+                   strip_row: {
+                     label: "Strip, Picked for you row",
+                     description: "The same strip; the picks fill a Picked for you row above Top Games instead."
+                   },
+ ... (25 more added lines; see GitHub link above)
```

#### 777. `bundles/bloxd.io/main.js` (Changed code · before: `L17964-L17967` → after: `L17002-L17043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17002-L17043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17002-L17043) · [Before (L17964-L17967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17964-L17967)

```diff
-               failedConnectionArgs: {
-                 code: 4030,
-                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join.\nPlease report on discord if this repeatedly happens.",
-                 canReconnect: !0
+               rotate_prompt_v1: {
+                 name: "Turn your phone prompt",
+                 summary: "How a game that needs a sideways screen asks a phone held upright to turn.",
+                 arms: {
+                   turn_prompt: {
+                     label: "Turning phone",
+                     description: "A phone turning sideways on a loop, with a button to play upright instead."
+                   },
+                   control: {
+                     label: "Rotate Screen (current)",
+                     description: 'Today\'s rotate icon with "Rotate Screen" text and a Hide button.'
+                   }
+                 },
+                 bucketWeights: {
+                   turn_prompt: 90,
+                   control: 10
+ ... (26 more added lines; see GitHub link above)
```

#### 778. `bundles/bloxd.io/main.js` (Changed code · before: `L17969-L17972` → after: `L17045-L17064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17045-L17064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17045-L17064) · [Before (L17969-L17972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17969-L17972)

```diff
-               failedConnectionArgs2: {
-                 code: 4031,
-                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 2.\nPlease report on discord if this repeatedly happens.",
-                 canReconnect: !0
+               khr_warm_gate_v1: {
+                 name: "Intel Windows WebGL2 idle shader warm-up",
+                 summary: "Whether compiling warm-up shaders only while the player is idle cuts freezes in play on Intel Windows PCs' WebGL2.",
+                 arms: {
+                   gate_on: {
+                     label: "While idle",
+                     description: "Warm-up shaders after the world first shows compile only while the player is idle."
+                   },
+                   gate_off: {
+                     label: "Any time",
+                     description: "Warm-up shaders after the world first shows compile one at a time, whatever the player does."
+                   }
+                 },
+                 bucketWeights: {
+                   gate_on: 50,
+                   gate_off: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 779. `bundles/bloxd.io/main.js` (Changed code · before: `L17974-L17977` → after: `L17066-L17086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17066-L17086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17066-L17086) · [Before (L17974-L17977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17974-L17977)

```diff
-               invalidOnJoinArgs6: {
-                 code: 4032,
-                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (6).\n",
-                 canReconnect: !1
+               firefox_check_on_page_v1: {
+                 name: "Firefox browser check on the page",
+                 summary: "In Firefox, whether running the browser check unseen on the page, not in a hidden popup, asks fewer players to click.",
+                 arms: {
+                   on_page: {
+                     label: "Unseen on the page",
+                     description: "The browser check runs on the page, unseen; its popup shows only if Cloudflare asks for a click."
+                   },
+                   control: {
+                     label: "In the hidden popup (current)",
+                     description: "The browser check runs inside the closed popup, which shows if Cloudflare asks for a click."
+                   }
+                 },
+                 bucketWeights: {
+                   on_page: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 780. `bundles/bloxd.io/main.js` (Changed code · before: `L17979-L17982` → after: `L17088-L17113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17088-L17113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17088-L17113) · [Before (L17979-L17982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17979-L17982)

```diff
-               invalidOnJoinArgs8: {
-                 code: 4033,
-                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (8).\n",
-                 canReconnect: !1
+               login_ask_v1: {
+                 name: "Ask guests with 20+ minutes to log in",
+                 summary: "Whether guests with 20+ minutes of account play are asked on the home page to log in, by a banner or a popup (not CrazyGames).",
+                 arms: {
+                   banner: {
+                     label: "Top banner",
+                     description: "A line at the top of the home page with Log in, until closed."
+                   },
+                   popup: {
+                     label: "Popup",
+                     description: "The login popup, titled Save your progress, once per device."
+                   },
+                   control: {
+                     label: "Sign-in prompt only (current)",
+                     description: "Only the existing sign-in prompt."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 781. `bundles/bloxd.io/main.js` (Changed code · before: `L17984-L17987` → after: `L17115-L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17115-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17115-L17135) · [Before (L17984-L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17984-L17987)

```diff
-               invalidOnJoinArgs9: {
-                 code: 4034,
-                 text: "Bloxd is (probably) updating.\nPlease refresh your page and try again in a few minutes.\nIf this keeps happening, please report on discord.",
-                 canReconnect: !1
+               ios_jsfloor_v1: {
+                 name: "iOS memory budget counts JS",
+                 summary: "On iOS Safari, whether a memory budget that counts the browser's JavaScript memory cuts crashes.",
+                 arms: {
+                   floor: {
+                     label: "Budget counts JS",
+                     description: "Fewer chunks kept from the start, and memory shed sooner, on lower-memory devices."
+                   },
+                   control: {
+                     label: "Usual budget (current)",
+                     description: "The memory budget as before."
+                   }
+                 },
+                 bucketWeights: {
+                   floor: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 782. `bundles/bloxd.io/main.js` (Changed code · before: `L17989-L17992` → after: `L17137-L17157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17137-L17157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17137-L17157) · [Before (L17989-L17992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17989-L17992)

```diff
-               kickedDuringOnAuth: {
-                 code: 4035,
-                 text: "You were kicked before joining the game.\nYour account is likely playing in another tab or location.\nPlease report on discord if this keeps happening.",
-                 canReconnect: !1
+               android_prejoin_warm_v1: {
+                 name: "Shader warm-up before joining on Android",
+                 summary: "Android Chrome-engine pages on WebGPU: does preparing first-view shaders before joining load games faster? Load time decides.",
+                 arms: {
+                   on: {
+                     label: "Warm-up before join (current)",
+                     description: "The first view's shaders are prepared at home and while joining."
+                   },
+                   off: {
+                     label: "No warm-up",
+                     description: "The first view's shaders are prepared once the game starts drawing it."
+                   }
+                 },
+                 bucketWeights: {
+                   on: 90,
+                   off: 10
+ ... (5 more added lines; see GitHub link above)
```

#### 783. `bundles/bloxd.io/main.js` (Changed code · before: `L17994-L17997` → after: `L17159-L17183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17159-L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17159-L17183) · [Before (L17994-L17997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17994-L17997)

```diff
-               tooManyRoomsInCreation: {
-                 code: 4036,
-                 text: "Lobby creation failed.\nToo many rooms in creation.\nPlease report on discord if this keeps happening.",
-                 canReconnect: !0
+               android_held_frames_v1: {
+                 name: "Frozen frames on Android browsers",
+                 summary: "On Android browsers playing the new client, two ways to stop the picture freezing for seconds while the graphics chip catches up.",
+                 arms: {
+                   flush: {
+                     label: "Send frames on at once",
+                     description: "Each finished frame is sent to the graphics chip straight away."
+                   },
+                   pause_compiles: {
+                     label: "Pause shader prep",
+                     description: "Shaders prepared in the background wait while frames are stuck, and go one at a time."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "Frames and background shader prep as before."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 784. `bundles/bloxd.io/main.js` (Changed code · before: `L17999-L18002` → after: `L17185-L17206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17185-L17206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17185-L17206) · [Before (L17999-L18002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L17999-L18002)

```diff
-               pluginOnPlayerAuthFailed: {
-                 code: 4037,
-                 text: "You were kicked before joining the game.\nThis is likely a bug in game-plugin code.\nPlease report on discord if this keeps happening.",
-                 canReconnect: !1
+               shader_pack_preset_v1: {
+                 name: "Shader pack on by default",
+                 summary: "Whether players who can run shader packs and have none get the Low preset by default.",
+                 arms: {
+                   low: {
+                     label: "Low preset",
+                     description: "The Low shader pack preset is on by default, from their first game."
+                   },
+                   control: {
+                     label: "No pack (current)",
+                     description: "No shader pack: Bloxd as it looks today."
+                   }
+                 },
+                 bucketWeights: {
+                   low: 1,
+                   control: 1
+ ... (6 more added lines; see GitHub link above)
```

#### 785. `bundles/bloxd.io/main.js` (Changed code · before: `L18004-L18007` → after: `L17208-L17227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17208-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17208-L17227) · [Before (L18004-L18007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18004-L18007)

```diff
-               gameOnPlayerAuthFailed: {
-                 code: 4038,
-                 text: "You were kicked before joining the game.\nThis is likely a bug in game code.\nPlease report on discord if this keeps happening.",
-                 canReconnect: !1
+               containment_breach_tutorial_v1: {
+                 name: "Containment Breach tutorial",
+                 summary: "For players new to Containment Breach: the tutorial first, or straight into a Normal run.",
+                 bucketWeights: {
+                   control: 50,
+                   direct: 50
+                 },
+                 arms: {
+                   control: {
+                     label: "Tutorial (current)",
+                     description: "A first visit starts with the solo tutorial."
+                   },
+                   direct: {
+                     label: "Straight to Normal",
+                     description: "A first visit skips the tutorial and joins a Normal run, with the same starting rewards."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 786. `bundles/bloxd.io/main.js` (Changed code · before: `L18009-L18012` → after: `L17229-L17253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17229-L17253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17229-L17253) · [Before (L18009-L18012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18009-L18012)

```diff
-               onCreateDbPromisesFail: {
-                 code: 4039,
-                 text: "Lobby creation failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
-                 canReconnect: !0
+               ios26_app_webgpu_hold_v1: {
+                 name: "WebGL2 in the iOS app on iOS 26",
+                 summary: "In the iOS app on iOS 26, whether holding it off WebGPU, or pausing shader packs alone, cuts freezes.",
+                 arms: {
+                   webgl_hold: {
+                     label: "WebGL2, packs paused",
+                     description: "The game draws with WebGL2; shader packs and the WebGPU setting are paused on the device."
+                   },
+                   webgpu_packs_paused: {
+                     label: "Packs paused",
+                     description: "Shader packs are paused on the device; the WebGPU setting works as before."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "Shader packs and the WebGPU setting work as before."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 787. `bundles/bloxd.io/main.js` (Changed code · before: `L18014-L18017` → after: `L17255-L17275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17255-L17275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17255-L17275) · [Before (L18014-L18017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18014-L18017)

```diff
-               onAuthDbPromisesFail: {
-                 code: 4040,
-                 text: "Player auth failed.\nDb promises were rejected.\nPlease report on discord if this keeps happening.",
-                 canReconnect: !0
+               quality_probe_v1: {
+                 name: "Sharper picture on weak phones",
+                 summary: "On phones with weak graphics chips, whether the new client tries a sharper picture again only where it costs almost no frame rate.",
+                 arms: {
+                   step_up: {
+                     label: "Try sharper when cheap",
+                     description: "After a slowdown lowers the picture's sharpness, it goes back up only where that keeps 98% of the frame rate."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "The picture's sharpness steps down and back up as before."
+                   }
+                 },
+                 bucketWeights: {
+                   step_up: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 788. `bundles/bloxd.io/main.js` (Changed code · before: `L18019-L18022` → after: `L17277-L17297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17277-L17297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17277-L17297) · [Before (L18019-L18022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18019-L18022)

```diff
-               unknownOnCreateError: {
-                 code: 4041,
-                 text: "Unknown error during onCreate.\nThis is a bug, please report on discord.",
-                 canReconnect: !0
+               inventory_character_v1: {
+                 bucketWeights: {
+                   control: 1,
+                   beside: 1
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["site_used"],
+                 ccuFromExposure: !0,
+                 primaryMetric: "visit_play_minutes",
+                 name: "Your character in the inventory",
+                 summary: "Whether showing the player's own character, in their skin and armour, beside the inventory makes them play longer.",
+                 arms: {
+                   control: {
+                     label: "Current inventory",
+                     description: "The inventory as today, with no character."
+                   },
+ ... (5 more added lines; see GitHub link above)
```

#### 789. `bundles/bloxd.io/main.js` (Changed code · before: `L18024-L18027` → after: `L17299-L17319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17299-L17319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17299-L17319) · [Before (L18024-L18027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18024-L18027)

```diff
-               errorGettingGame: {
-                 code: 4042,
-                 text: "Error getting game.\nThis is a bug, please report on discord.",
-                 canReconnect: !1
+               pvr_app_pixels_v1: {
+                 name: "Coarser picture in the Android app on PowerVR",
+                 summary: "In the Android app on PowerVR graphics chips, whether drawing slightly bigger pixels stops the app freezing.",
+                 arms: {
+                   coarser: {
+                     label: "Coarser pixels",
+                     description: "The game draws one pixel size coarser than it would, all session."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "The picture's sharpness steps down and back up as before."
+                   }
+                 },
+                 bucketWeights: {
+                   coarser: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 790. `bundles/bloxd.io/main.js` (Changed code · before: `L18029-L18032` → after: `L17321-L17341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17321-L17341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17321-L17341) · [Before (L18029-L18032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18029-L18032)

```diff
-               malformedPacket: {
-                 code: 4043,
-                 text: "Malformed packet.\nThis is a bug, please report on discord.",
-                 canReconnect: !1
+               pvr_app_fps_cap_v1: {
+                 name: "30 fps cap in the Android app on PowerVR",
+                 summary: "In the Android app on PowerVR graphics chips, whether capping the game at 30 frames a second stops the app freezing.",
+                 arms: {
+                   cap30: {
+                     label: "30 fps cap",
+                     description: "In a game, the game draws at most 30 frames a second."
+                   },
+                   control: {
+                     label: "No cap (current)",
+                     description: "The game draws as fast as the screen and chip allow."
+                   }
+                 },
+                 bucketWeights: {
+                   cap30: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 791. `bundles/bloxd.io/main.js` (Changed code · before: `L18034-L18037` → after: `L17343-L17363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17343-L17363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17343-L17363) · [Before (L18034-L18037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18034-L18037)

```diff
-               failedConnectionArgs3: {
-                 code: 4044,
-                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 3.\nPlease report on discord if this repeatedly happens.",
-                 canReconnect: !1
+               ipad_no970_v1: {
+                 name: "No 970-wide in-game banners on iPad",
+                 summary: "On bloxd.io in iPad Safari, whether in-game banners no wider than 728 px cut crashes.",
+                 arms: {
+                   no970: {
+                     label: "No 970-wide in-game banners",
+                     description: "Respawn, in-game menu and inventory banners use 728x90 instead of 970x250 or 970x90."
+                   },
+                   control: {
+                     label: "Usual banners (current)",
+                     description: "In-game banners take the largest size that fits, as today."
+                   }
+                 },
+                 bucketWeights: {
+                   no970: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 792. `bundles/bloxd.io/main.js` (Changed code · before: `L18039-L18042` → after: `L17365-L17384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17365-L17384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17365-L17384) · [Before (L18039-L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18039-L18042)

```diff
-               invalidOnJoinArgs10: {
-                 code: 4045,
-                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (10).\n",
-                 canReconnect: !1
+               wasm_boot_after_matchmake_v1: {
+                 name: "Boot frames after matchmaking (wasm)",
+                 summary: "On the new client's play page, whether starting the first frames only once matchmaking answers gets players into games sooner.",
+                 arms: {
+                   after_answer: {
+                     label: "After matchmaking",
+                     description: "The first frames start once matchmaking answers, at most 1.5 s later."
+                   },
+                   control: {
+                     label: "At once (current)",
+                     description: "The first frames start as soon as the client boots."
+                   }
+                 },
+                 bucketWeights: {
+                   after_answer: 20,
+                   control: 80
+ ... (4 more added lines; see GitHub link above)
```

#### 793. `bundles/bloxd.io/main.js` (Changed code · before: `L18044-L18047` → after: `L17386-L17404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17386-L17404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17386-L17404) · [Before (L18044-L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18044-L18047)

```diff
-               invalidOnJoinArgs11: {
-                 code: 4046,
-                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (11).\n",
-                 canReconnect: !1
+               cpu_warm_links_v1: {
+                 name: "Shader prep on software-drawn Windows PCs",
+                 summary: "Ended 12-10: Windows PCs drawing the new client without a graphics chip now prepare shaders one at a time, which cut freezes.",
+                 arms: {
+                   capped: {
+                     label: "One at a time (current)",
+                     description: "Shaders prepared after the world first shows go one at a time."
+                   },
+                   uncapped: {
+                     label: "As made",
+                     description: "Shaders prepared after the world first shows all go as they are made."
+                   }
+                 },
+                 bucketWeights: {
+                   capped: 1,
+                   uncapped: 0
+ ... (3 more added lines; see GitHub link above)
```

#### 794. `bundles/bloxd.io/main.js` (Changed code · before: `L18049-L18052` → after: `L17406-L17426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17406-L17426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17406-L17426) · [Before (L18049-L18052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18049-L18052)

```diff
-               invalidOnJoinArgs12: {
-                 code: 4047,
-                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (12).\n",
-                 canReconnect: !1
+               ios_old_joincut_v1: {
+                 name: "Lighter join on old iOS",
+                 summary: "On iOS 16 and older iPhones and iPads with little memory, whether a join that holds less at once cuts crashes.",
+                 arms: {
+                   cut: {
+                     label: "Lighter join",
+                     description: "Game code downloads as a larger file the page compiles directly, without a decoding step."
+                   },
+                   control: {
+                     label: "Usual join (current)",
+                     description: "The join loads as before."
+                   }
+                 },
+                 bucketWeights: {
+                   cut: 0,
+                   control: 100
+ ... (5 more added lines; see GitHub link above)
```

#### 795. `bundles/bloxd.io/main.js` (Changed code · before: `L18054-L18057` → after: `L17428-L17448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17428-L17448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17428-L17448) · [Before (L18054-L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18054-L18057)

```diff
-               failedConnectionArgs4: {
-                 code: 4048,
-                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 4.\nPlease report on discord if this repeatedly happens.",
-                 canReconnect: !1
+               ios15app_tier_v1: {
+                 name: "Lighter iOS 15 app",
+                 summary: "In the iOS app on iOS 15, whether freeing memory players can't see cuts crashes.",
+                 arms: {
+                   tier: {
+                     label: "Lighter",
+                     description: "Model building, a few images and a timing probe hold less memory; the game looks the same."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "Memory use as before."
+                   }
+                 },
+                 bucketWeights: {
+                   tier: 0,
+                   control: 100
+ ... (5 more added lines; see GitHub link above)
```

#### 796. `bundles/bloxd.io/main.js` (Changed code · before: `L18059-L18062` → after: `L17450-L17469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17450-L17469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17450-L17469) · [Before (L18059-L18062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18059-L18062)

```diff
-               failedConnectionArgs5: {
-                 code: 4049,
-                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 5.\nPlease report on discord if this repeatedly happens.",
-                 canReconnect: !1
+               store_featured_v1: {
+                 name: "Featured characters in the Store",
+                 summary: "Whether the Store's front page sells more with HyperRank at half width beside featured characters and a mix of characters below.",
+                 arms: {
+                   control: {
+                     label: "Today's Store (current)",
+                     description: "HyperRank across the page, then bundles, then characters dearest first."
+                   },
+                   featured: {
+                     label: "Featured characters",
+                     description: "HyperRank at half width beside a mythic and two legendaries, then bundles, then characters of mixed tiers."
+                   }
+                 },
+                 bucketWeights: {
+                   control: 1,
+                   featured: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 797. `bundles/bloxd.io/main.js` (Changed code · before: `L18064-L18067` → after: `L17471-L17489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17471-L17489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17471-L17489) · [Before (L18064-L18067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18064-L18067)

```diff
-               gameOrPluginOnPlayerAuthRejected: {
-                 code: 4050,
-                 text: "",
-                 canReconnect: !1
+               join_wait_prewarm_v1: {
+                 name: "Unseen warm-up while joining (new client)",
+                 summary: "On the new client, whether drawing unseen warm-up looks while a join waits on the network cuts hitches once the world shows.",
+                 arms: {
+                   join_waits: {
+                     label: "In the join's waits",
+                     description: "The warm-up looks draw over the loading screen while the join waits on the network."
+                   },
+                   control: {
+                     label: "After the first view (current)",
+                     description: "The warm-up looks draw in idle moments after the world first shows."
+                   }
+                 },
+                 bucketWeights: {
+                   join_waits: 1,
+                   control: 9
+ ... (3 more added lines; see GitHub link above)
```

#### 798. `bundles/bloxd.io/main.js` (Changed code · before: `L18069-L18072` → after: `L17491-L17509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17491-L17509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17491-L17509) · [Before (L18069-L18072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18069-L18072)

```diff
-               failedDownloadPlayerSchematic: {
-                 code: 4052,
-                 text: "The schematic failed to download. The schematic may have been deleted or there was an error in the download process.\nIf you believe this is a bug, please report on discord.",
-                 canReconnect: !1
+               prepaint_near_v1: {
+                 name: "In-game UI drawn early (new client)",
+                 summary: "On the new client, whether drawing the hidden in-game UI once behind the loading screen cuts hitches as the world shows.",
+                 arms: {
+                   near: {
+                     label: "Drawn behind loading screen",
+                     description: "The in-game UI draws once, unseen, behind the loading screen before the world shows."
+                   },
+                   control: {
+                     label: "Drawn as it shows (current)",
+                     description: "The in-game UI first draws as the world shows."
+                   }
+                 },
+                 bucketWeights: {
+                   near: 1,
+                   control: 9
+ ... (3 more added lines; see GitHub link above)
```

#### 799. `bundles/bloxd.io/main.js` (Changed code · before: `L18074-L18077` → after: `L17511-L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17511-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17511-L17529) · [Before (L18074-L18077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18074-L18077)

```diff
-               schematicNotPublished: {
-                 code: 4053,
-                 text: "The game you're trying to join isn't available to play.",
-                 canReconnect: !1
+               wasm_fill_any_cores_v1: {
+                 name: "Game code kept for returning players (new client)",
+                 summary: "On the new client, whether keeping the game's code in the browser cache on every device cuts load work for returning players.",
+                 arms: {
+                   any_cores: {
+                     label: "Kept on every device",
+                     description: "The game's code is kept in the browser cache on any device with a known, non-cellular link."
+                   },
+                   control: {
+                     label: "On 2 cores or fewer (current)",
+                     description: "The game's code is kept in the browser cache only on devices with 2 cores or fewer."
+                   }
+                 },
+                 bucketWeights: {
+                   any_cores: 1,
+                   control: 1
+ ... (3 more added lines; see GitHub link above)
```

#### 800. `bundles/bloxd.io/main.js` (Changed code · before: `L18079-L18082` → after: `L17531-L17551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17531-L17551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17531-L17551) · [Before (L18079-L18082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18079-L18082)

```diff
-               invalidCustomGame: {
-                 code: 4054,
-                 text: "Invalid custom game.\nIf you believe this is a bug, please report on discord.",
-                 canReconnect: !1
+               portrait_game_row_v1: {
+                 name: "Sideways game rows on upright phones",
+                 summary: "Upright phones: whether each home page custom game section shows its 6 games as a sideways row instead of a 3x2 grid.",
+                 arms: {
+                   row: {
+                     label: "Sideways row",
+                     description: "Each section's 6 games sit in one row; the later ones are reached by scrolling right."
+                   },
+                   control: {
+                     label: "3x2 grid (current)",
+                     description: "Each section shows its 6 games in two lines of three."
+                   }
+                 },
+                 bucketWeights: {
+                   row: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 801. `bundles/bloxd.io/main.js` (Changed code · before: `L18084-L18087` → after: `L17553-L17571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17553-L17571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17553-L17571) · [Before (L18084-L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18084-L18087)

```diff
-               lobbyIsFull: {
-                 code: 4055,
-                 text: "Lobby is full",
-                 canReconnect: !1
+               strip_defer_app_v1: {
+                 name: "App home page work after the Block Pass art",
+                 summary: "On the apps, whether starting party figures, game preloads and the update popup after the Block Pass art speeds up the home page.",
+                 arms: {
+                   after_strip: {
+                     label: "After the art shows",
+                     description: "The party figures, game preloads and update popup start once the Block Pass art has shown."
+                   },
+                   control: {
+                     label: "As the page loads (current)",
+                     description: "The party figures, game preloads and update popup start as the home page loads."
+                   }
+                 },
+                 bucketWeights: {
+                   after_strip: 0,
+                   control: 1
+ ... (3 more added lines; see GitHub link above)
```

#### 802. `bundles/bloxd.io/main.js` (Changed code · before: `L18089-L18092` → after: `L17573-L17593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17573-L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17573-L17593) · [Before (L18089-L18092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18089-L18092)

```diff
-               customGameUpdated: {
-                 code: 4056,
-                 text: "This custom game has been updated.",
-                 canReconnect: !0
+               inventory_drag_perf_v1: {
+                 name: "Faster inventory dragging",
+                 summary: "On every device, whether redrawing only the inventory slots that change while dragging items makes the inventory lighter.",
+                 arms: {
+                   on: {
+                     label: "Only changed slots",
+                     description: "While dragging, only the slots that change are redrawn; the inventory looks the same."
+                   },
+                   control: {
+                     label: "Every slot (current)",
+                     description: "Every slot is redrawn with each move, as today."
+                   }
+                 },
+                 bucketWeights: {
+                   on: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 803. `bundles/bloxd.io/main.js` (Changed code · before: `L18094-L18097` → after: `L17595-L17615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17595-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17595-L17615) · [Before (L18094-L18097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18094-L18097)

```diff
-               customGameNoLongerPlayable: {
-                 code: 4057,
-                 text: "The game has been unpublished and is no longer playable.\nIf you believe this is a bug, please report on discord.",
-                 canReconnect: !1
+               party_home_v1: {
+                 name: "Party UI before the Play With Friends redesign",
+                 summary: "Whether players make and fill more parties, and play longer, with the Play With Friends party UI or the one before it.",
+                 arms: {
+                   old_party: {
+                     label: "Old party UI",
+                     description: "The Party box (code, Join, Create Party) in the sidebar and Social menu; no party strip or Play With Friends."
+                   },
+                   control: {
+                     label: "Play With Friends (current)",
+                     description: "The party strip, Play With Friends button and popup, and today's Party box."
+                   }
+                 },
+                 bucketWeights: {
+                   old_party: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 804. `bundles/bloxd.io/main.js` (Changed code · before: `L18099-L18102` → after: `L17617-L17637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17617-L17637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17617-L17637) · [Before (L18099-L18102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18099-L18102)

```diff
-               tooManyRequests: {
-                 code: 4058,
-                 text: "We have received too many requests.\nPlease try rejoining.",
-                 canReconnect: !0
+               ios_jsheap_cut_v1: {
+                 name: "Less JS memory on iOS",
+                 summary: "On iPhones and iPads, whether holding less JavaScript in game (no inlined default icons, no kept home page) cuts crashes.",
+                 arms: {
+                   cut: {
+                     label: "Less JS held",
+                     description: "Icons load from one packed file kept outside JS; the home page's game list is freed in game."
+                   },
+                   control: {
+                     label: "Current",
+                     description: "The default pack's inlined icons load 30 s into a game, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   cut: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 805. `bundles/bloxd.io/main.js` (Changed code · before: `L18104-L18107` → after: `L17639-L17658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17639-L17658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17639-L17658) · [Before (L18104-L18107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18104-L18107)

```diff
-               lobbyCantBeCreated: {
-                 code: 4059,
-                 text: "Lobby cannot be created. This is a bug, please report it on discord.",
-                 canReconnect: !0
+               pause_menu_v1: {
+                 name: "Pause menu",
+                 summary: "Whether a pause menu on Escape, a home page hub and reworked menu pages change how much players play.",
+                 arms: {
+                   pause_menu: {
+                     label: "Pause menu",
+                     description: "Escape opens a pause menu with the menu pages behind it, and the reworked Settings, Store and Social pages."
+                   },
+                   control: {
+                     label: "Settings on Escape (current)",
+                     description: "Escape opens Settings with the menu tabs along it, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   pause_menu: 50,
+                   control: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 806. `bundles/bloxd.io/main.js` (Changed code · before: `L18109-L18112` → after: `L17660-L17680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17660-L17680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17660-L17680) · [Before (L18109-L18112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18109-L18112)

```diff
-               inactivityCode2: {
-                 code: 4060,
-                 text: "Kicked for inactivity. Code 2",
-                 canReconnect: !1
+               ios_model_reserve_v1: {
+                 name: "Model worker memory reserve on iOS",
+                 summary: "On iPhones and iPads, whether reserving each 3D model worker's memory at its start, not as it grows, cuts crashes.",
+                 arms: {
+                   reserve: {
+                     label: "Reserve up front",
+                     description: "Each 3D model worker takes its memory once at its start; nothing looks different."
+                   },
+                   control: {
+                     label: "Grow as needed (current)",
+                     description: "Each 3D model worker grows its memory as models build, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   reserve: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 807. `bundles/bloxd.io/main.js` (Changed code · before: `L18114-L18117` → after: `L17682-L17701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17682-L17701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17682-L17701) · [Before (L18114-L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18114-L18117)

```diff
-               inactivityCode3: {
-                 code: 4061,
-                 text: "Kicked for inactivity. Code 3",
-                 canReconnect: !1
+               ios26_webgpu_loss_v1: {
+                 name: "Keep WebGPU after a hidden iOS 26 GPU loss",
+                 summary: "On iOS 26 WebGPU, whether restoring in place after a graphics loss on a hidden page, not reloading on WebGL2, cuts reloads.",
+                 arms: {
+                   fix: {
+                     label: "Restore hidden losses in place",
+                     description: "A graphics loss while the page was hidden restores in place; the game keeps WebGPU."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "A second graphics loss reloads the page onto WebGL2, hidden or not."
+                   }
+                 },
+                 bucketWeights: {
+                   fix: 50,
+                   control: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 808. `bundles/bloxd.io/main.js` (Changed code · before: `L18119-L18122` → after: `L17703-L17722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17703-L17722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17703-L17722) · [Before (L18119-L18122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18119-L18122)

```diff
-               missingIp: {
-                 code: 4062,
-                 text: "This is a bug in bloxd.\nLeave reason: Failed to fully verify join. Code 6.\nPlease report on discord if this repeatedly happens.",
-                 canReconnect: !1
+               ui_scale_curve_v1: {
+                 name: "In-game UI size on big screens",
+                 summary: "On screens over 576px tall, whether a slightly smaller in-game UI (18px at 1080p, not 19px) changes how much players play.",
+                 arms: {
+                   lower: {
+                     label: "Slightly smaller",
+                     description: "The in-game UI grows less with screen height: 18px at 1080p, about 20px at 1440p, 27px at 4K."
+                   },
+                   control: {
+                     label: "Current size",
+                     description: "The in-game UI is today's size: 19px at 1080p, 21.5px at 1440p, 29.5px at 4K."
+                   }
+                 },
+                 bucketWeights: {
+                   lower: 50,
+                   control: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 809. `bundles/bloxd.io/main.js` (Changed code · before: `L18124-L18127` → after: `L17724-L17797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17724-L17797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17724-L17797) · [Before (L18124-L18127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18124-L18127)

```diff
-               schematicBanned: {
-                 code: 4063,
-                 text: "The game you're trying to join has been banned.",
-                 canReconnect: !1
+               intel_gen9_indirect_v1: {
+                 name: "Fewer graphics freezes on older Intel Windows PCs",
+                 summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics on WebGPU, whether drawing without indirect draws stops GPU freezes.",
+                 arms: {
+                   gen9_no_indirect: {
+                     label: "No indirect draws",
+                     description: "WebGPU draws everything directly, as on newer Intel Iris Xe PCs."
+                   },
+                   control: {
+                     label: "Indirect draws (current)",
+                     description: "WebGPU draws as it does today."
+                   }
+                 },
+                 bucketWeights: {
+                   gen9_no_indirect: 50,
+                   control: 50
+ ... (58 more added lines; see GitHub link above)
```

#### 810. `bundles/bloxd.io/main.js` (Changed code · before: `L18129-L18132` → after: `L17799-L17808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17799-L17808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17799-L17808) · [Before (L18129-L18132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18129-L18132)

```diff
-               adminClosedLobby: {
-                 code: 4064,
-                 text: "Lobby has been closed by Bloxd admin.",
-                 canReconnect: !1
+               crazygames: {
+                 enabled: !0,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 811. `bundles/bloxd.io/main.js` (Changed code · before: `L18134-L18137` → after: `L17810-L17819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17810-L17819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17810-L17819) · [Before (L18134-L18137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18134-L18137)

```diff
-               unknownOnAuthError: {
-                 code: 4065,
-                 text: "Unknown error during onAuth. This is a bug, please report on discord.",
-                 canReconnect: !0
+               y8: {
+                 enabled: !1,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 812. `bundles/bloxd.io/main.js` (Changed code · before: `L18139-L18142` → after: `L17821-L17830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17821-L17830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17821-L17830) · [Before (L18139-L18142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18139-L18142)

```diff
-               invalidOnJoinArgs2: {
-                 code: 4066,
-                 text: "Bug in bloxd.\nIssue: Invalid onJoin arguments (2).\n",
-                 canReconnect: !1
+               gamemonetize: {
+                 enabled: !1,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !1,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 813. `bundles/bloxd.io/main.js` (Changed code · before: `L18144-L18147` → after: `L17832-L17841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17832-L17841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17832-L17841) · [Before (L18144-L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18144-L18147)

```diff
-               roomOutOfMemory: {
-                 code: 4067,
-                 text: "Lobby has run out of memory.",
-                 canReconnect: !0
+               gamedistribution: {
+                 enabled: !1,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 814. `bundles/bloxd.io/main.js` (Changed code · before: `L18149-L18151` → after: `L17843-L17852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17843-L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17843-L17852) · [Before (L18149-L18151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18149-L18151)

```diff
-               webSocketRateLimit: {
-                 code: 4068,
-                 text: "We have received too many requests.\nPlease try rejoining."
+               yandex: {
+                 enabled: !1,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !1,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 815. `bundles/bloxd.io/main.js` (Changed code · before: `L18153-L18156` → after: `L17854-L17863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17854-L17863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17854-L17863) · [Before (L18153-L18156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18153-L18156)

```diff
-               kickedBeforeJoinFinished: {
-                 code: 4069,
-                 text: "You were kicked from the game.",
-                 canReconnect: !1
+               discord: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !1,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 816. `bundles/bloxd.io/main.js` (Changed code · before: `L18158-L18161` → after: `L17865-L17874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17865-L17874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17865-L17874) · [Before (L18158-L18161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18158-L18161)

```diff
-               worldCodeTimeout: {
-                 code: 4070,
-                 text: "This world's custom code has an error and stopped responding.",
-                 canReconnect: !0
+               coolmathgames: {
+                 enabled: !0,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !1,
+                   canUseBanners: !1,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 817. `bundles/bloxd.io/main.js` (Changed code · before: `L18163-L18166` → after: `L17876-L17885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17876-L17885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17876-L17885) · [Before (L18163-L18166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18163-L18166)

```diff
-               roomWorkerCrashed: {
-                 code: 4071,
-                 text: "This lobby stopped unexpectedly.",
-                 canReconnect: !0
+               mobileIos: {
+                 enabled: !0,
+                 showPrivacyPolicy: !1,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 818. `bundles/bloxd.io/main.js` (Changed code · before: `L18168-L18171` → after: `L17887-L17896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17887-L17896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17887-L17896) · [Before (L18168-L18171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18168-L18171)

```diff
-               serverRoomLimitReached: {
-                 code: 4072,
-                 text: "This server has no space for a new lobby. Please try rejoining.",
-                 canReconnect: !0
+               mobileAndroid: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 819. `bundles/bloxd.io/main.js` (Changed code · before: `L18173-L18176` → after: `L17898-L17907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17898-L17907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17898-L17907) · [Before (L18173-L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18173-L18176)

```diff
-               serverUpdating: {
-                 code: 4073,
-                 text: "Bloxd is updating.",
-                 canReconnect: !0
+               msnPlay: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !1
+                 }
```

#### 820. `bundles/bloxd.io/main.js` (Changed code · before: `L18178-L18181` → after: `L17909-L17918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17909-L17918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17909-L17918) · [Before (L18178-L18181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18178-L18181)

```diff
-               wasmClientNotAllowed: {
-                 code: 4074,
-                 text: "This server can't run this version of Bloxd yet. Please try again later.",
-                 canReconnect: !1
+               desktopMicrosoftStore: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !0,
+                   showRewardedAds: !0,
+                   canUseBanners: !0,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
```

#### 821. `bundles/bloxd.io/main.js` (Changed code · before: `L18183-L18186` → after: `L17920-L17935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17920-L17935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17920-L17935) · [Before (L18183-L18186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18183-L18186)

```diff
-               missingLobbyVariation: {
-                 code: 4075,
-                 text: "Pick a mode first, e.g. /play/bedwars_solo",
-                 canReconnect: !1
+               gxGames: {
+                 enabled: !0,
+                 showPrivacyPolicy: !0,
+                 adConfig: {
+                   playPrerollOnJoin: !1,
+                   showRewardedAds: !1,
+                   canUseBanners: !1,
+                   bannerSupportRules: [],
+                   checkBannerViewability: !0
+                 }
+               }
+             },
+             eI = {
+               ...kI,
+               minijuegos: {
+                 enabled: !0
```

#### 822. `bundles/bloxd.io/main.js` (Changed code · before: `L18188-L18191` → after: `L17937-L17938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17937-L17938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17937-L17938) · [Before (L18188-L18191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18188-L18191)

```diff
-               customGameTakenDown: {
-                 code: 4076,
-                 text: "This game was removed by moderators.",
-                 canReconnect: !1
+               playground123: {
+                 enabled: !0
```

#### 823. `bundles/bloxd.io/main.js` (Changed code · before: `L18193-L18196` → after: `L17940-L17941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17940-L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17940-L17941) · [Before (L18193-L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18193-L18196)

```diff
-               accountPendingDeletion: {
-                 code: 4077,
-                 text: "This account is being deleted.\nRefresh the page to restore it.",
-                 canReconnect: !1
+               nowgg: {
+                 enabled: !0
```

#### 824. `bundles/bloxd.io/main.js` (Changed code · before: `L18198-L18201` → after: `L17943-L17944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17943-L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17943-L17944) · [Before (L18198-L18201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18198-L18201)

```diff
-               reviewLobbyEmpty: {
-                 code: 4078,
-                 text: "No one is in this lobby to review.",
-                 canReconnect: !1
+               crazyGamesNinetyNineNightsBundle: {
+                 enabled: !0
```

#### 825. `bundles/bloxd.io/main.js` (Changed code · before: `L18203-L18206` → after: `L17946-L17947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17946-L17947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17946-L17947) · [Before (L18203-L18206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18203-L18206)

```diff
-               discordActivityGuestUnconfirmed: {
-                 code: 4079,
-                 text: "Couldn't confirm you're in this Discord Activity.\nSign in with Discord, or relaunch the Activity.",
-                 canReconnect: !1
+               viverse: {
+                 enabled: !0
```

#### 826. `bundles/bloxd.io/main.js` (Changed code · before: `L18208` → after: `L17949-L18215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17949-L18215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L17949-L18215) · [Before (L18208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18208)

```diff
-             };
+             },
+             PI = rI.W.filter((II => kI[II].enabled)),
+             DI = rI.bb.filter((II => eI[II].enabled)),
+             LI = "siteUsed",
+             XI = "subsiteUsed",
+             HI = "siteUsed";
+ 
+           function qI(II) {
+             return rI.q.includes(II) && kI[II].enabled
+           }
+           const hI = function() {
+               let II = "bloxd";
+               const JI = (0, gI.b)();
+               if (null !== JI) {
+                 EI.currentUrl.removeSearchParam(LI);
+                 const II = "ios" === JI.platform ? "mobileIos" : "mobileAndroid";
+ ... (251 more added lines; see GitHub link above)
```

#### 827. `bundles/bloxd.io/main.js` (Changed code · before: `L18210-L18211` → after: `L18217-L18223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18217-L18223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18217-L18223) · [Before (L18210-L18211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18210-L18211)

```diff
-           function dD(DD) {
-             return DD < xD.serverDisconnected.code
+           function DI(II, JI, iI) {
+             Object.defineProperty(II, JI, {
+               value: iI,
+               writable: !0,
+               enumerable: !0,
+               configurable: !0
+             })
```

#### 828. `bundles/bloxd.io/main.js` (Changed code · before: `L18213-L18218` → after: `L18225-L18233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18225-L18233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18225-L18233) · [Before (L18213-L18218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18213-L18218)

```diff
-           const uD = atob("I0lW"),
-             pD = new Set;
-           for (const zD in xD) {
-             const DD = xD[zD].code;
-             if (pD.has(DD)) throw new Error(`Duplicate leave code: ${DD}`);
-             pD.add(DD)
+ 
+           function LI() {
+             const II = {};
+             for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
+             for (const rI of iI) {
+               const JI = Object.getOwnPropertyDescriptors(rI);
+               Object.assign(II, JI)
+             }
+             return Object.defineProperties({}, II)
```

#### 829. `bundles/bloxd.io/main.js` (Changed code · before: `L18220-L18322` → after: `L18235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18235) · [Before (L18220-L18322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18220-L18322)

```diff
-         }, , , , , , , (DD, JD, FD) => {
-           FD.r(JD), FD.d(JD, {
-             canonicaliseZonesWhenIdle: () => BD,
-             countryTimezones: () => zD,
-             isTimezoneCountryOneOf: () => LD,
-             shouldUseUkPrivacyPolicy: () => SD,
-             ukCountryCodes: () => jD
-           });
-           var kD = FD(879),
-             sD = FD.n(kD),
-             UD = FD(885),
-             xD = FD.n(UD),
-             dD = FD(890),
-             uD = FD.n(dD),
-             pD = FD(892);
-           sD().extend(xD()), sD().extend(uD());
- ... (87 more removed lines; see GitHub link above)
+           const XI = "captureStackTrace" in Error ? Error.captureStackTrace : function() {};
```

#### 830. `bundles/bloxd.io/main.js` (Changed code · before: `L18326-L18330` → after: `L18243-L18245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18243-L18245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18243-L18245) · [Before (L18326-L18330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18326-L18330)

```diff
-               return new Intl.DateTimeFormat("en", {
-                 timeZone: DD
-               }).resolvedOptions().timeZone
-             } catch {
-               return null
+               return new Function(""), !0
+             } catch (II) {
+               return !1
```

#### 831. `bundles/bloxd.io/main.js` (Changed code · before: `L18332-L18334` → after: `L18247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18247) · [Before (L18332-L18334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18332-L18334)

```diff
-           }
-           const eD = zD,
-             yD = new Map;
+           }));
```

#### 832. `bundles/bloxd.io/main.js` (Changed code · before: `L18336-L18338` → after: `L18249-L18255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18249-L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18249-L18255) · [Before (L18336-L18338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18336-L18338)

```diff
-           function hD(DD, JD) {
-             let FD = yD.get(JD);
-             return void 0 === FD && (FD = tD(JD), null === FD && console.error(`LocationDetection: "${JD}" (listed for ${DD}) is not a timezone this browser recognises`), yD.set(JD, FD)), FD
+           function qI(II) {
+             if (!1 === HI(II)) return !1;
+             const JI = II.constructor;
+             if (void 0 === JI) return !0;
+             if ("function" !== typeof JI) return !0;
+             const iI = JI.prototype;
+             return !1 !== HI(iI) && !1 !== Object.prototype.hasOwnProperty.call(iI, "isPrototypeOf")
```

#### 833. `bundles/bloxd.io/main.js` (Changed code · before: `L18341-L18343` → after: `L18260-L18261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18260-L18261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18260-L18261) · [Before (L18341-L18343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18341-L18343)

```diff
-           function rD(DD, JD) {
-             var FD;
-             return (null !== (FD = eD[DD]) && void 0 !== FD ? FD : []).some((FD => hD(DD, FD) === JD))
+           function ZI(II) {
+             return II.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 834. `bundles/bloxd.io/main.js` (Changed code · before: `L18346-L18347` → after: `L18264-L18266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18264-L18266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18264-L18266) · [Before (L18346-L18347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18346-L18347)

```diff
-           function GD(DD, JD) {
-             return DD.some((DD => rD(DD, JD)))
+           function KI(II, JI, iI) {
+             const pI = new II._zod.constr(JI ?? II._zod.def);
+             return JI && !iI?.parent || (pI._zod.parent = II), pI
```

#### 835. `bundles/bloxd.io/main.js` (Changed code · before: `L18351-L18362` → after: `L18270-L18273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18270-L18273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18270-L18273) · [Before (L18351-L18362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18351-L18362)

```diff
-             const JD = [...new Set([...DD, ...Object.keys(eD)])].flatMap((DD => {
-               var JD;
-               return (null !== (JD = eD[DD]) && void 0 !== JD ? JD : []).map((JD => ({
-                 code: DD,
-                 zone: JD
-               })))
-             }));
-             let FD = 0;
-             const kD = DD => {
-               const sD = Math.min(FD + 8, JD.length);
-               for (; FD < sD && DD.timeRemaining() > 0;) hD(JD[FD].code, JD[FD].zone), FD++;
-               FD < JD.length && (0, pD.d)(kD)
+             const JI = II;
+             if (!JI) return {};
+             if ("string" === typeof JI) return {
+               error: () => JI
```

#### 836. `bundles/bloxd.io/main.js` (Changed code · before: `L18364` → after: `L18275-L18282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18275-L18282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18275-L18282) · [Before (L18364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18364)

```diff
-             (0, pD.d)(kD)
+             if (void 0 !== JI?.message) {
+               if (void 0 !== JI?.error) throw new Error("Cannot specify both `message` and `error` params");
+               JI.error = JI.message
+             }
+             return delete JI.message, "string" === typeof JI.error ? {
+               ...JI,
+               error: () => JI.error
+             } : JI
```

#### 837. `bundles/bloxd.io/main.js` (Changed code · before: `L18368-L18371` → after: `L18287-L18291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18287-L18291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18287-L18291) · [Before (L18368-L18371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18368-L18371)

```diff
-             const JD = tD(sD().tz.guess());
-             if (null === JD || !GD(DD, JD)) return !1;
-             const FD = Object.keys(eD).find((DD => rD(DD, JD)));
-             return void 0 !== FD && DD.includes(FD)
+             let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             if (!0 === II.aborted) return !0;
+             for (let iI = JI; iI < II.issues.length; iI++)
+               if (!0 !== II.issues[iI]?.continue) return !0;
+             return !1
```

#### 838. `bundles/bloxd.io/main.js` (Changed code · before: `L18373-L18375` → after: `L18293-L18298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18293-L18298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18293-L18298) · [Before (L18373-L18375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18373-L18375)

```diff
-           const SD = () => {
-             const DD = tD(sD().tz.guess());
-             return null !== DD && GD(jD, DD)
+ 
+           function nI(II, JI) {
+             return JI.map((JI => {
+               var iI;
+               return (iI = JI).path ?? (iI.path = []), JI.path.unshift(II), JI
+             }))
```

#### 839. `bundles/bloxd.io/main.js` (Changed code · before: `L18377-L18427` → after: `L18300-L18354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18300-L18354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18300-L18354) · [Before (L18377-L18427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18377-L18427)

```diff
-         }, , function(DD) {
-           DD.exports = function() {
-             var DD = 1e3,
-               JD = 6e4,
-               FD = 36e5,
-               kD = "millisecond",
-               sD = "second",
-               UD = "minute",
-               xD = "hour",
-               dD = "day",
-               uD = "week",
-               pD = "month",
-               zD = "quarter",
-               jD = "year",
-               tD = "date",
-               eD = "Invalid Date",
- ... (35 more removed lines; see GitHub link above)
+ 
+           function CI(II) {
+             return "string" === typeof II ? II : II?.message
+           }
+ 
+           function FI(II, JI, iI) {
+             const pI = {
+               ...II,
+               path: II.path ?? []
+             };
+             if (!II.message) {
+               const rI = CI(II.inst?._zod.def?.error?.(II)) ?? CI(JI?.error?.(II)) ?? CI(iI.customError?.(II)) ?? CI(iI.localeError?.(II)) ?? "Invalid input";
+               pI.message = rI
+             }
+             return delete pI.inst, delete pI.continue, JI?.reportInput || delete pI.input, pI
+           }
+ ... (39 more added lines; see GitHub link above)
```

#### 840. `bundles/bloxd.io/main.js` (Changed code · before: `L18429-L18441` → after: `L18356-L18388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18356-L18388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18356-L18388) · [Before (L18429-L18441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18429-L18441)

```diff
-                 p: function(DD) {
-                   return {
-                     M: pD,
-                     y: jD,
-                     w: uD,
-                     d: dD,
-                     D: tD,
-                     h: xD,
-                     m: UD,
-                     s: sD,
-                     ms: kD,
-                     Q: zD
-                   } [DD] || String(DD || "").toLowerCase().replace(/s$/, "")
+                 wI = JI._zod.run({
+                   value: iI,
+                   issues: []
+                 }, EI);
+               if (wI instanceof Promise) throw new rI;
+               if (wI.issues.length) {
+                 const JI = new(mI?.Err ?? II)(wI.issues.map((II => FI(II, EI, gI()))));
+                 throw XI(JI, mI?.callee), JI
+               }
+               return wI.value
+             },
+             oI = jI(bI),
+             fI = II => async (JI, iI, pI, rI) => {
+               const mI = pI ? Object.assign(pI, {
+                 async: !0
+               }) : {
+ ... (17 more added lines; see GitHub link above)
```

#### 841. `bundles/bloxd.io/main.js` (Changed code · before: `L18443-L18499` → after: `L18390-L18535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18390-L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18390-L18535) · [Before (L18443-L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18443-L18499)

```diff
-                 u: function(DD) {
-                   return void 0 === DD
-                 }
-               },
-               LD = "en",
-               SD = {};
-             SD[LD] = rD;
-             var fD = "$isDayjsObject",
-               nD = function(DD) {
-                 return DD instanceof CD || !(!DD || !DD[fD])
-               },
-               qD = function DD(JD, FD, kD) {
-                 var sD;
-                 if (!JD) return LD;
-                 if ("string" == typeof JD) {
-                   var UD = JD.toLowerCase();
- ... (41 more removed lines; see GitHub link above)
+                 EI = JI._zod.run({
+                   value: iI,
+                   issues: []
+                 }, mI);
+               if (EI instanceof Promise) throw new rI;
+               return EI.issues.length ? {
+                 success: !1,
+                 error: new(II ?? VI)(EI.issues.map((II => FI(II, mI, gI()))))
+               } : {
+                 success: !0,
+                 data: EI.value
+               }
+             }, SI = tI(bI), TI = II => async (JI, iI, pI) => {
+               const rI = pI ? Object.assign(pI, {
+                 async: !0
+               }) : {
+ ... (130 more added lines; see GitHub link above)
```

#### 842. `bundles/bloxd.io/main.js` (Changed code · before: `L18502-L18558` → after: `L18538-L18559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18538-L18559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18538-L18559) · [Before (L18502-L18558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18502-L18558)

```diff
-                     return new Date(JD)
-                   }(DD), this.init()
-                 }, GD.init = function() {
-                   var DD = this.$d;
-                   this.$y = DD.getFullYear(), this.$M = DD.getMonth(), this.$D = DD.getDate(), this.$W = DD.getDay(), this.$H = DD.getHours(), this.$m = DD.getMinutes(), this.$s = DD.getSeconds(), this.$ms = DD.getMilliseconds()
-                 }, GD.$utils = function() {
-                   return cD
-                 }, GD.isValid = function() {
-                   return !(this.$d.toString() === eD)
-                 }, GD.isSame = function(DD, JD) {
-                   var FD = ID(DD);
-                   return this.startOf(JD) <= FD && FD <= this.endOf(JD)
-                 }, GD.isAfter = function(DD, JD) {
-                   return ID(DD) < this.startOf(JD)
-                 }, GD.isBefore = function(DD, JD) {
-                   return this.endOf(JD) < ID(DD)
- ... (41 more removed lines; see GitHub link above)
+                     return pI ? pI.then((() => II)) : II
+                   },
+                   iI = (iI, mI, EI) => {
+                     if (cI(iI)) return iI.aborted = !0, iI;
+                     const gI = JI(mI, pI, EI);
+                     if (gI instanceof Promise) {
+                       if (!1 === EI.async) throw new rI;
+                       return gI.then((JI => II._zod.parse(JI, EI)))
+                     }
+                     return II._zod.parse(gI, EI)
+                   };
+                 II._zod.run = (mI, EI) => {
+                   if (EI.skipChecks) return II._zod.parse(mI, EI);
+                   if ("backward" === EI.direction) {
+                     const JI = II._zod.parse({
+                       value: mI.value,
+ ... (6 more added lines; see GitHub link above)
```

#### 843. `bundles/bloxd.io/main.js` (Changed code · before: `L18560-L18707` → after: `L18561-L18583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18561-L18583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18561-L18583) · [Before (L18560-L18707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18560-L18707)

```diff
-                 }, GD.endOf = function(DD) {
-                   return this.startOf(DD, !1)
-                 }, GD.$set = function(DD, JD) {
-                   var FD, uD = cD.p(DD),
-                     zD = "set" + (this.$u ? "UTC" : ""),
-                     eD = (FD = {}, FD[dD] = zD + "Date", FD[tD] = zD + "Date", FD[pD] = zD + "Month", FD[jD] = zD + "FullYear", FD[xD] = zD + "Hours", FD[UD] = zD + "Minutes", FD[sD] = zD + "Seconds", FD[kD] = zD + "Milliseconds", FD)[uD],
-                     yD = uD === dD ? this.$D + (JD - this.$W) : JD;
-                   if (uD === pD || uD === jD) {
-                     var hD = this.clone().set(tD, 1);
-                     hD.$d[eD](yD), hD.init(), this.$d = hD.set(tD, Math.min(this.$D, hD.daysInMonth())).$d
-                   } else eD && this.$d[eD](yD);
-                   return this.init(), this
-                 }, GD.set = function(DD, JD) {
-                   return this.clone().$set(DD, JD)
-                 }, GD.get = function(DD) {
-                   return this[cD.p(DD)]()
- ... (132 more removed lines; see GitHub link above)
+                   const gI = II._zod.parse(mI, EI);
+                   if (gI instanceof Promise) {
+                     if (!1 === EI.async) throw new rI;
+                     return gI.then((II => JI(II, pI, EI)))
+                   }
+                   return JI(gI, pI, EI)
+                 }
+               }
+               PI(II, "~standard", (() => ({
+                 validate: JI => {
+                   try {
+                     const iI = SI(II, JI);
+                     return iI.success ? {
+                       value: iI.data
+                     } : {
+                       issues: iI.error?.issues
+ ... (7 more added lines; see GitHub link above)
```

#### 844. `bundles/bloxd.io/main.js` (Changed code · before: `L18709-L18743` → after: `L18585-L18797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18585-L18797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18585-L18797) · [Before (L18709-L18743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18709-L18743)

```diff
-                   return eD ? yD : cD.a(yD)
-                 }, GD.daysInMonth = function() {
-                   return this.endOf(pD).$D
-                 }, GD.$locale = function() {
-                   return SD[this.$L]
-                 }, GD.locale = function(DD, JD) {
-                   if (!DD) return this.$L;
-                   var FD = this.clone(),
-                     kD = qD(DD, JD, !0);
-                   return kD && (FD.$L = kD), FD
-                 }, GD.clone = function() {
-                   return cD.w(this.$d, this)
-                 }, GD.toDate = function() {
-                   return new Date(this.valueOf())
-                 }, GD.toJSON = function() {
-                   return this.isValid() ? this.toISOString() : null
- ... (19 more removed lines; see GitHub link above)
+                 },
+                 vendor: "zod",
+                 version: 1
+               })))
+             })),
+             BI = pI("$ZodString", ((II, JI) => {
+               var iI;
+               zI.init(II, JI), II._zod.pattern = [...II?._zod.bag?.patterns ?? []].pop() ?? (iI = II._zod.bag, new RegExp(`^${iI?`[\\s\\S]{${iI?.minimum??0},${iI?.maximum??""}}`:"[\\s\\S]*"}$`)), II._zod.parse = (iI, pI) => {
+                 if (JI.coerce) try {
+                   iI.value = String(iI.value)
+                 } catch (pI) {}
+                 return "string" === typeof iI.value || iI.issues.push({
+                   expected: "string",
+                   code: "invalid_type",
+                   input: iI.value,
+                   inst: II
+ ... (197 more added lines; see GitHub link above)
```

#### 845. `bundles/bloxd.io/main.js` (Changed code · before: `L18745-L18832` → after: `L18799-L18815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18799-L18815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18799-L18815) · [Before (L18745-L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18745-L18832)

```diff
-             })), ID.extend = function(DD, JD) {
-               return DD.$i || (DD(JD, CD, ID), DD.$i = !0), ID
-             }, ID.locale = qD, ID.isDayjs = nD, ID.unix = function(DD) {
-               return ID(1e3 * DD)
-             }, ID.en = SD[LD], ID.Ls = SD, ID.p = {}, ID
-           }()
-         }, , , , , , function(DD) {
-           DD.exports = function() {
-             var DD = "minute",
-               JD = /[+-]\d\d(?::?\d\d)?/g,
-               FD = /([+-]|\d\d)/g;
-             return function(kD, sD, UD) {
-               var xD = sD.prototype;
-               UD.utc = function(DD) {
-                 return new sD({
-                   date: DD,
- ... (72 more removed lines; see GitHub link above)
+             }));
+             const iI = 1 === JI.options.length,
+               pI = JI.options[0]._zod.run;
+             II._zod.parse = (rI, mI) => {
+               if (iI) return pI(rI, mI);
+               let EI = !1;
+               const gI = [];
+               for (const II of JI.options) {
+                 const JI = II._zod.run({
+                   value: rI.value,
+                   issues: []
+                 }, mI);
+                 if (JI instanceof Promise) gI.push(JI), EI = !0;
+                 else {
+                   if (0 === JI.issues.length) return JI;
+                   gI.push(JI)
+ ... (1 more added lines; see GitHub link above)
```

#### 846. `bundles/bloxd.io/main.js` (Changed code · before: `L18835-L18899` → after: `L18819-L18915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18819-L18915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18819-L18915) · [Before (L18835-L18899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18835-L18899)

```diff
-           }()
-         }, , , , , function(DD) {
-           DD.exports = function() {
-             var DD = {
-                 year: 0,
-                 month: 1,
-                 day: 2,
-                 hour: 3,
-                 minute: 4,
-                 second: 5
-               },
-               JD = {};
-             return function(FD, kD, sD) {
-               var UD, xD = function(DD, FD, kD) {
-                   void 0 === kD && (kD = {});
-                   var sD = new Date(DD),
- ... (49 more removed lines; see GitHub link above)
+           }));
+           const kJ = pI("$ZodDiscriminatedUnion", ((II, JI) => {
+             JI.inclusive = !1, xJ.init(II, JI);
+             const iI = II._zod.parse;
+             PI(II._zod, "propValues", (() => {
+               const II = {};
+               for (const iI of JI.options) {
+                 const pI = iI._zod.propValues;
+                 if (!pI || 0 === Object.keys(pI).length) throw new Error(`Invalid discriminated union option at index "${JI.options.indexOf(iI)}"`);
+                 for (const [JI, iI] of Object.entries(pI)) {
+                   II[JI] || (II[JI] = new Set);
+                   for (const pI of iI) II[JI].add(pI)
+                 }
+               }
+               return II
+             }));
+ ... (81 more added lines; see GitHub link above)
```

#### 847. `bundles/bloxd.io/main.js` (Changed code · before: `L18901-L18938` → after: `L18917-L18935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18917-L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18917-L18935) · [Before (L18901-L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18901-L18938)

```diff
-                 } else FD = this.utcOffset(0, JD);
-                 return FD.$x.$timezone = DD, FD
-               }, uD.offsetName = function(DD) {
-                 var JD = this.$x.$timezone || sD.tz.guess(),
-                   FD = xD(this.valueOf(), JD, {
-                     timeZoneName: DD
-                   }).find((function(DD) {
-                     return "timezonename" === DD.type.toLowerCase()
-                   }));
-                 return FD && FD.value
-               };
-               var pD = uD.startOf;
-               uD.startOf = function(DD, JD) {
-                 if (!this.$x || !this.$x.$timezone) return pD.call(this, DD, JD);
-                 var FD = sD(this.format("YYYY-MM-DD HH:mm:ss:SSS"), {
-                   locale: this.$L
- ... (22 more removed lines; see GitHub link above)
+                   if (wI.issues.length) {
+                     "loose" === JI.mode ? iI.value[EI] = rI[EI] : iI.issues.push({
+                       code: "invalid_key",
+                       origin: "record",
+                       issues: wI.issues.map((II => FI(II, pI, gI()))),
+                       input: EI,
+                       path: [EI],
+                       inst: II
+                     });
+                     continue
+                   }
+                   const MI = JI.valueType._zod.run({
+                     value: rI[EI],
+                     issues: []
+                   }, pI);
+                   MI instanceof Promise ? mI.push(MI.then((II => {
+ ... (3 more added lines; see GitHub link above)
```

#### 848. `bundles/bloxd.io/main.js` (Changed code · before: `L18941-L18962` → after: `L18939-L18972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18939-L18972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18939-L18972) · [Before (L18941-L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18941-L18962)

```diff
-           }()
-         }, , (DD, JD, FD) => {
-           FD.d(JD, {
-             d: () => sD
-           });
-           const kD = {
-               timeRemaining: () => 1 / 0
-             },
-             sD = function(DD) {
-               var JD;
-               let {
-                 timeoutMs: FD
-               } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-               const sD = globalThis,
-                 UD = null !== (JD = sD.nativeRequestIdleCallback) && void 0 !== JD ? JD : sD.requestIdleCallback,
-                 xD = sD.cancelIdleCallback;
- ... (6 more removed lines; see GitHub link above)
+           }));
+           const PJ = pI("$ZodEnum", ((II, JI) => {
+               zI.init(II, JI);
+               const iI = wI(JI.entries),
+                 pI = new Set(iI);
+               II._zod.values = pI, II._zod.pattern = new RegExp(`^(${iI.filter((II=>hI.has(typeof II))).map((II=>"string"===typeof II?ZI(II):II.toString())).join("|")})$`), II._zod.parse = (JI, rI) => {
+                 const mI = JI.value;
+                 return pI.has(mI) || JI.issues.push({
+                   code: "invalid_value",
+                   values: iI,
+                   input: mI,
+                   inst: II
+                 }), JI
+               }
+             })),
+             DJ = pI("$ZodLiteral", ((II, JI) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 849. `bundles/bloxd.io/main.js` (Changed code · before: `L18965-L18969` → after: `L18977-L19111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R18977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L18977-L19111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L18977-L19111) · [Before (L18965-L18969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18965-L18969)

```diff
-               const dD = setTimeout((() => {
-                 DD(kD)
-               }), 100);
-               return () => {
-                 clearTimeout(dD)
+             }));
+ 
+           function XJ(II, JI) {
+             return II.issues.length && void 0 === JI ? {
+               issues: [],
+               value: void 0
+             } : II
+           }
+           const HJ = pI("$ZodOptional", ((II, JI) => {
+               zI.init(II, JI), II._zod.optin = "optional", II._zod.optout = "optional", PI(II._zod, "values", (() => JI.innerType._zod.values ? new Set([...JI.innerType._zod.values, void 0]) : void 0)), PI(II._zod, "pattern", (() => {
+                 const II = JI.innerType._zod.pattern;
+                 return II ? new RegExp(`^(${kI(II.source)})?$`) : void 0
+               })), II._zod.parse = (II, iI) => {
+                 if ("optional" === JI.innerType._zod.optin) {
+                   const pI = JI.innerType._zod.run(II, iI);
+                   return pI instanceof Promise ? pI.then((JI => XJ(JI, II.value))) : XJ(pI, II.value)
+ ... (119 more added lines; see GitHub link above)
```

#### 850. `bundles/bloxd.io/main.js` (Changed code · before: `L18972-L18983` → after: `L19118-L19119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19118-L19119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19118-L19119) · [Before (L18972-L18983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18972-L18983)

```diff
-         }, , , , (DD, JD, FD) => {
-           FD.d(JD, {
-             e: () => zD,
-             f: () => tD,
-             i: () => pD
-           });
-           var kD = FD(898),
-             sD = FD(905),
-             UD = FD(105),
-             xD = FD(913),
-             dD = FD(786);
-           let uD = null;
+           }(FJ = globalThis).__zod_globalRegistry ?? (FJ.__zod_globalRegistry = new NJ);
+           globalThis.__zod_globalRegistry;
```

#### 851. `bundles/bloxd.io/main.js` (Changed code · before: `L18985-L18991` → after: `L19121-L19126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19121-L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19121-L19126) · [Before (L18985-L18991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18985-L18991)

```diff
-           function pD() {
-             var DD, JD, FD, sD;
-             if ((0, xD.f)()) return !1;
-             if (null !== uD) return uD;
-             if ("intel" !== (0, UD.getGpuVendor)()) return !0;
-             const pD = null !== (DD = null !== (JD = null === (FD = (0, dD.q)()) || void 0 === FD ? void 0 : FD.renderer) && void 0 !== JD ? JD : null === (sD = (0, dD.E)()) || void 0 === sD ? void 0 : sD.renderer) && void 0 !== DD ? DD : "";
-             return eD((0, kD.e)(pD).family)
+           function AJ(II, JI) {
+             return new RI({
+               check: "max_length",
+               ...yI(JI),
+               maximum: II
+             })
```

#### 852. `bundles/bloxd.io/main.js` (Changed code · before: `L18994-L18995` → after: `L19129-L19143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19129-L19143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19129-L19143) · [Before (L18994-L18995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18994-L18995)

```diff
-           function zD(DD) {
-             return !(0, xD.f)() && jD(DD)
+           function VJ(II, JI) {
+             return new QI({
+               check: "min_length",
+               ...yI(JI),
+               minimum: II
+             })
+           }
+ 
+           function bJ(II, JI) {
+             return new lI({
+               check: "string_format",
+               format: "regex",
+               ...yI(JI),
+               pattern: II
+             })
```

#### 853. `bundles/bloxd.io/main.js` (Changed code · before: `L18999-L19002` → after: `L19174-L19179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19174-L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19174-L19179) · [Before (L18999-L19002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L18999-L19002)

```diff
-             if (null === DD || "" === DD.vendor) return null;
-             if ("intel" !== (0, UD.normaliseGpuVendor)(DD.vendor)) return !0;
-             const JD = (0, sD.i)(DD.vendor, DD.architecture);
-             return "other_intel" === JD ? null : eD(JD)
+             return function(II, JI) {
+               return new II({
+                 type: "string",
+                 ...yI(JI)
+               })
+             }(GJ, II)
```

#### 854. `bundles/bloxd.io/main.js` (Changed code · before: `L19006` → after: `L19186-L19192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19186-L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19186-L19192) · [Before (L19006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19006)

```diff
-             uD = jD(DD)
+             return function(II, JI) {
+               return new II({
+                 type: "number",
+                 checks: [],
+                 ...yI(JI)
+               })
+             }(oJ, II)
```

#### 855. `bundles/bloxd.io/main.js` (Changed code · before: `L19010` → after: `L19199-L19204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19199-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19199-L19204) · [Before (L19010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19010)

```diff
-             return "intel_arc" === DD || "intel_xe_lpg_plus" === DD
+             return function(II, JI) {
+               return new II({
+                 type: "boolean",
+                 ...yI(JI)
+               })
+             }(sJ, II)
```

#### 856. `bundles/bloxd.io/main.js` (Changed code · before: `L19012-L19022` → after: `L19206-L19208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19206-L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19206-L19208) · [Before (L19012-L19022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19012-L19022)

```diff
-         }, , (DD, JD, FD) => {
-           FD.d(JD, {
-             b: () => BD,
-             c: () => uD,
-             d: () => yD,
-             e: () => jD,
-             f: () => zD,
-             g: () => hD
-           });
-           var kD = FD(105),
-             sD = FD(786);
+           const SJ = pI("ZodMiniUnknown", ((II, JI) => {
+             iJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 857. `bundles/bloxd.io/main.js` (Changed code · before: `L19024-L19038` → after: `L19210-L19215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19210-L19215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19210-L19215) · [Before (L19024-L19038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19024-L19038)

```diff
-           function UD(DD, JD, FD) {
-             switch (DD) {
-               case "windows":
-                 return "intel" === JD ? `windows_intel_${FD()}` : "nvidia" === JD || "amd" === JD ? `windows_${JD}` : "other";
-               case "macos":
-                 return "apple" === JD ? "mac_apple" : "mac_other";
-               case "chrome_os":
-                 return "intel" === JD ? "chromeos_intel" : "chromeos_other";
-               case "android":
-                 return "qualcomm" === JD || "arm" === JD ? `android_${JD}` : "android_other";
-               case "ios":
-                 return "ios";
-               default:
-                 return "other"
-             }
+           function TJ() {
+             return function(II) {
+               return new II({
+                 type: "unknown"
+               })
+             }(SJ)
```

#### 858. `bundles/bloxd.io/main.js` (Changed code · before: `L19040-L19090` → after: `L19217-L19219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19217-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19217-L19219) · [Before (L19040-L19090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19040-L19090)

```diff
-           const xD = [
-               [
-                 ["46d0", "46d1", "46d2", "46d3", "46d4"], "intel_xe_lp", "low"
-               ]
-             ],
-             dD = [
-               [
-                 ["01", "04", "0a", "0d", "0f", "16", "22"], "intel_gen7_8", "low"
-               ],
-               [
-                 ["19", "59", "5a", "31", "3e", "87", "9b"], "intel_gen9", "low"
-               ],
-               [
-                 ["45", "4e", "98"], "intel_gen11", "low"
-               ],
-               [
- ... (35 more removed lines; see GitHub link above)
+           const dJ = pI("ZodMiniNever", ((II, JI) => {
+             pJ.init(II, JI), WJ.init(II, JI)
+           }));
```

#### 859. `bundles/bloxd.io/main.js` (Changed code · before: `L19093-L19094` → after: `L19222-L19227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19222-L19227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19222-L19227) · [Before (L19093-L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19093-L19094)

```diff
-             var JD, FD;
-             return null === (JD = /\(0x(?:0000)?([0-9a-f]{4})\)/i.exec(DD)) || void 0 === JD || null === (FD = JD[1]) || void 0 === FD ? void 0 : FD.toLowerCase()
+             return function(II, JI) {
+               return new II({
+                 type: "never",
+                 ...yI(JI)
+               })
+             }(dJ, II)
```

#### 860. `bundles/bloxd.io/main.js` (Changed code · before: `L19096` → after: `L19229-L19231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R19229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/43d660abf7569634433bb7a7497209db6e93d607...build/bloxd.io/kqlyxh.90a31328#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L19229-L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kqlyxh.90a31328/bundles/bloxd.io/main.js#L19229-L19231) · [Before (L19096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/43d660abf7569634433bb7a7497209db6e93d607/bundles/bloxd.io/main.js#L19096)

```diff
-           new Set(["0102", "0106", "010a", "0112", "0116", "0122", "0126"]);
+           const OJ = pI("ZodMiniArray", ((II, JI) => {
+             mJ.init(II, JI), WJ.init(II, JI)
+           }));
```
