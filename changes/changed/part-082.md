# Changed — Bundle Modifications Report (Part 082 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `82 / 82` (**131** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 081](part-081.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/main.js` (2076 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1946. `bundles/bloxd.io/main.js` (Changed code · before: `L29406-L29411` → after: `L29249-L29253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29249-L29253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29249-L29253) · [Before (L29406-L29411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29406-L29411)

```diff
-               return xx[-ax[13]] || this
-             }() || {}, bx = gx.TextDecoder, Fx = gx.Uint8Array, fx = gx.xs, zx = gx.String || String, kx = gx.Array || Array, sx = function(...xx) {
-               return cx(xx[ax[12]] = ax[1], xx[-ax[23]] = new kx(ax[46]), xx[ax[24]] = zx[ax[19]] || zx.fromCharCode, xx[ax[16]] = []),
-                 function(px) {
-                   var gx, Zx, Px, Ux;
-                   for (cx(Zx = void 0, Px = px[ax[12]], xx[ax[16]][ax[12]] = ax[1]), Ux = ax[1]; Ux < Px;) cx(Zx = px[Ux++], Zx <= ax[45] ? gx = Zx : Zx <= 223 ? gx = (31 & Zx) << ax[18] | px[Ux++] & ax[17] : Zx <= 239 ? gx = (15 & Zx) << ax[21] | (px[Ux++] & ax[17]) << ax[18] |  … [truncated]
+               return PP || this
+             }() || {}, SP = RP.TextDecoder, GP = RP.Uint8Array, lP = RP.Ig, wP = RP.String || String, IP = RP.Array || Array, gP = function(...PP) {
+               return LP(PP[jP[13]] = jP[1], PP[jP[24]] = new IP(128), PP[jP[2]] = wP[jP[21]] || wP.fromCharCode, PP[jP[16]] = []),
+                 function(...JP) {
+                   for (LP(JP[jP[13]] = jP[2], JP[jP[19]] = jP[15], JP[jP[18]] = jP[15], JP[jP[16]] = JP[jP[1]][jP[13]], PP[jP[16]][jP[13]] = jP[1]), JP[-jP[17]] = jP[1]; JP[-jP[17]] < JP[jP[16]];) LP(JP[jP[18]] = JP[jP[1]][JP[-jP[17]]++], JP[jP[18]] <= jP[60] ? JP[jP[19]] = JP[jP … [truncated]
```

#### 1947. `bundles/bloxd.io/main.js` (Changed code · before: `L29414-L29458` → after: `L29256-L29272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29256-L29272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29256-L29272) · [Before (L29414-L29458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29414-L29458)

```diff
-             }());
-             let lx = ax[41];
-             Zx = (...gx) => (gx[ax[12]] = ax[1], function(...gx) {
-               return gx[ax[12]] = ax[2], typeof xx[gx[ax[1]]] === ax[15] ? xx[gx[ax[1]]] = function(xx) {
-                 var px, gx, Zx, Px, Ux, bx, Fx;
-                 for (cx(px = "" + (xx || ""), gx = px.length, Zx = [], Px = ax[1], Ux = ax[1], bx = -ax[2]), Fx = ax[1]; Fx < gx; Fx++) {
-                   var fx = '8OXYqBRhgNZ;+esAxivV[!w)ayLMK31bC_p7U@?~>t}T^f260m=DcIoJ#F:Qr,nW]|j*$9"`k(./5HE{zG<&u%PlSd4'.indexOf(px[Fx]);
-                   if (fx !== -ax[2])
-                     if (bx < ax[1]) bx = fx;
-                     else {
-                       cx(bx += fx * ax[25], Px |= bx << Ux, Ux += (bx & ax[26]) > ax[27] ? ax[28] : ax[29]);
-                       do {
-                         cx(Zx.push(Px & ax[11]), Px >>= ax[3], Ux -= ax[3])
-                       } while (Ux > ax[20]);
-                       bx = -ax[2]
-                     }
- ... (29 more removed lines; see GitHub link above)
+             }()), vP(jP[25]) + "3" in zP && function() {
+               var PP = function(PP) {
+                 var JP, RP, AP, fP, sP = PP.length;
+                 for (LP(JP = [], RP = jP[1]), AP = jP[1]; AP < sP; AP++) JP.push(AP !== jP[1] && PP[AP] > PP[AP - jP[2]] ? JP[AP - jP[2]] + jP[2] : jP[2]);
+                 for (fP = sP - jP[2]; fP >= jP[1]; fP--) fP !== sP - jP[2] && PP[fP] > PP[fP + jP[2]] && (JP[fP] = Math.max(JP[fP], JP[fP + jP[2]] + jP[2])), RP += JP[fP];
+                 return RP
+               };
+               console.log(PP)
+             }();
+             let pP = jP[47];
+             AP = () => pP;
+             const xP = globalThis[vP(jP[46])];
+             if (LP(sP = (...RP) => (RP[jP[13]] = jP[1], function(...RP) {
+                 return RP[jP[13]] = jP[2], typeof PP[RP[jP[1]]] === jP[14] ? PP[RP[jP[1]]] = function(...PP) {
+                   for (LP(PP[jP[13]] = jP[2], PP[jP[2]] = 'KNXAijBlWkmf+GITpq?g2R.QOMo%CZ~uE9<F$LcnPbvJd`h4D#S"e^Y,)3Uw:H8Vs]{ar6;0x[}1>/&!*7=yz@_|5t(', PP[-jP[26]] = "" + (PP[jP[1]] || ""), PP[jP[28]] = PP[-jP[26]].length, PP[jP[36]] = [], PP[jP[31]] = jP[1], PP[jP[32]] = jP[1], … [truncated]
+                     if (PP[jP[29]] = PP[jP[2]].indexOf(PP[-jP[26]][PP[jP[27]]]), PP[jP[29]] !== -jP[2])
+ ... (1 more added lines; see GitHub link above)
```

#### 1948. `bundles/bloxd.io/main.js` (Changed code · before: `L29460` → after: `L29274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29274) · [Before (L29460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29460)

```diff
-                         cx(xx[ax[37]] += xx[ax[6]] * ax[25], xx[ax[7]] |= xx[ax[37]] << xx[ax[9]], xx[ax[9]] += (xx[ax[37]] & ax[26]) > ax[27] ? ax[28] : ax[29]);
+                         LP(PP[jP[30]] += PP[jP[29]] * jP[25], PP[jP[31]] |= PP[jP[30]] << PP[jP[32]], PP[jP[32]] += (PP[jP[30]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
```

#### 1949. `bundles/bloxd.io/main.js` (Changed code · before: `L29462-L29465` → after: `L29276-L29279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29276-L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29276-L29279) · [Before (L29462-L29465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29462-L29465)

```diff
-                           cx(xx[ax[24]].push(xx[ax[7]] & ax[11]), xx[ax[7]] >>= ax[3], xx[ax[9]] -= ax[3])
-                         } while (xx[ax[9]] > ax[20]);
-                         xx[ax[37]] = -ax[2]
-                       } return xx[ax[37]] > -ax[2] && xx[ax[24]].push((xx[ax[7]] | xx[ax[37]] << xx[ax[9]]) & ax[11]), wx(xx[ax[24]])
+                           LP(PP[jP[36]].push(PP[jP[31]] & jP[12]), PP[jP[31]] >>= jP[11], PP[jP[32]] -= jP[11])
+                         } while (PP[jP[32]] > jP[7]);
+                         PP[jP[30]] = -jP[2]
+                       } return PP[jP[30]] > -jP[2] && PP[jP[36]].push((PP[jP[31]] | PP[jP[30]] << PP[jP[32]]) & jP[12]), yP(PP[jP[36]])
```

#### 1950. `bundles/bloxd.io/main.js` (Changed code · before: `L29467-L29474` → after: `L29281-L29288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29281-L29288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29281-L29288) · [Before (L29467-L29474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29467-L29474)

```diff
-               }(125) in Nx && function(...xx) {
-                 cx(xx[ax[12]] = ax[1], xx[ax[5]] = function(...xx) {
-                   for (cx(xx[ax[12]] = ax[2], xx[ax[40]] = ax[1], xx[-ax[39]] = {}, xx[ax[4]] = ax[1], xx[ax[10]] = ax[1], xx[ax[33]] = ax[1], xx[ax[9]] = xx[ax[1]].length), xx[ax[38]] = ax[1]; xx[ax[38]] < xx[ax[9]]; xx[ax[38]]++) {
-                     for (cx(xx[-ax[39]] = {}, xx[ax[4]] = ax[1], xx[ax[10]] = ax[2]), xx[ax[3]] = xx[ax[38]] + ax[2]; xx[ax[3]] < xx[ax[9]]; xx[ax[3]]++) xx[ax[1]][xx[ax[38]]].x !== xx[ax[1]][xx[ax[3]]].x || xx[ax[1]][xx[ax[38]]].y !== xx[ax[1]][xx[ax[3]]].y ? (xx[ax[1]][xx[ax[38 … [truncated]
-                     cx(xx[ax[4]] += xx[ax[10]], xx[ax[40]] = Math.max(xx[ax[40]], xx[ax[4]]))
-                   }
-                   return xx[ax[40]]
-                 }, console.log(xx[ax[5]]))
+               }(93) in zP && function(...PP) {
+                 LP(PP[jP[13]] = jP[1], PP[jP[19]] = function(...PP) {
+                   if (LP(PP[jP[13]] = jP[2], PP[jP[37]] = PP[jP[1]].length), PP[jP[37]] < jP[0]) return jP[1];
+                   if (LP(PP[jP[0]] = Math.max(...PP[jP[1]]), PP[jP[4]] = Math.min(...PP[jP[1]])), PP[jP[0]] === PP[jP[4]]) return jP[1];
+                   for (LP(PP[jP[39]] = Array(PP[jP[37]] - jP[2]).fill(Number.MAX_SAFE_INTEGER), PP[-jP[40]] = Array(PP[jP[37]] - jP[2]).fill(Number.MIN_SAFE_INTEGER), PP[jP[30]] = Math.ceil((PP[jP[0]] - PP[jP[4]]) / (PP[jP[37]] - jP[2])), PP[jP[27]] = jP[1]), PP[-jP[38]] = jP[1]; … [truncated]
+                   for (LP(PP[jP[42]] = Number.MIN_SAFE_INTEGER, PP[jP[43]] = PP[jP[4]]), PP[jP[41]] = jP[1]; PP[jP[41]] < PP[jP[37]] - jP[2]; PP[jP[41]]++) PP[jP[39]][PP[jP[41]]] === Number.MAX_SAFE_INTEGER && PP[-jP[40]][PP[jP[41]]] === Number.MIN_SAFE_INTEGER || LP(PP[jP[42]] = … [truncated]
+                   return PP[jP[42]] = Math.max(PP[jP[42]], PP[jP[0]] - PP[jP[43]]), PP[jP[42]]
+                 }, console.log(PP[jP[19]]))
```

#### 1951. `bundles/bloxd.io/main.js` (Changed code · before: `L29476-L29477` → after: `L29290-L29300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29290-L29300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29290-L29300) · [Before (L29476-L29477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29476-L29477)

```diff
-                 lx === ax[41] && (lx = "v3")
-               }), ax[55]) {
+                 vP(94) + "y" in zP && function(...PP) {
+                   LP(PP[jP[13]] = jP[1], PP[jP[18]] = function(...JP) {
+                     return LP(JP[jP[13]] = jP[0], JP[jP[44]] = [], JP[jP[18]] = JP[jP[1]].length, JP[jP[1]].sort(((PP, JP) => PP - JP)), PP[jP[2]](JP[jP[44]], [], jP[1], JP[jP[18]], JP[jP[1]], JP[jP[2]])), JP[jP[44]]
+                   }, PP[jP[2]] = function(...JP) {
+                     if (LP(JP[jP[13]] = jP[9], JP[jP[19]] = null), !(JP[jP[45]] < jP[1])) {
+                       if (JP[jP[45]] === jP[1]) return JP[jP[1]].push(JP[jP[2]]);
+                       for (JP[-jP[46]] = JP[jP[0]]; JP[-jP[46]] < JP[jP[4]] && !(JP[jP[39]][JP[-jP[46]]] > JP[jP[45]]); JP[-jP[46]]++) JP[-jP[46]] > JP[jP[0]] && JP[jP[39]][JP[-jP[46]]] === JP[jP[39]][JP[-jP[46]] - jP[2]] || LP(JP[jP[19]] = Array.from(JP[jP[2]]), JP[jP[19]].push( … [truncated]
+                     }
+                   }, console.log(PP[jP[18]]))
+                 }(), pP === jP[47] && (pP = "v3")
+               }), jP[65]) {
```

#### 1952. `bundles/bloxd.io/main.js` (Changed code · before: `L29479-L29481` → after: `L29302-L29304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29302-L29304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29302-L29304) · [Before (L29479-L29481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29479-L29481)

```diff
-                 for (cx(xx[ax[12]] = ax[2], xx[ax[2]] = '|HGi.>q&$x~[f?WDO,B`c"r!Q8s7JFUupRbeM1)dTSvt]3Y6(+ZN0P5Ag2LIE=KVCmn{@9kz}/^*X<ya:lh4w_oj#%;', xx[ax[42]] = "" + (xx[ax[1]] || ""), xx[-ax[44]] = xx[ax[42]].length, xx[ax[10]] = [], xx[ax[7]] = ax[1], xx[ax[18]] = ax[1], xx[ … [truncated]
-                   if (xx[ax[6]] = xx[ax[2]].indexOf(xx[ax[42]][xx[ax[43]]]), xx[ax[6]] !== -ax[2])
-                     if (xx[ax[20]] < ax[1]) xx[ax[20]] = xx[ax[6]];
+                 for (LP(PP[jP[13]] = jP[2], PP[-jP[48]] = 'tv>DHKyP[2c&q9"%`Mxi)${|*f8G?r^ldFn(uz+S7YW1CjmUewX;a<g.JI:sN!V=T_#h560k@4]Q~/3,Zop}BAELORb', PP[jP[18]] = "" + (PP[jP[1]] || ""), PP[jP[16]] = PP[jP[18]].length, PP[jP[50]] = [], PP[jP[49]] = jP[1], PP[jP[9]] = jP[1], PP … [truncated]
+                   if (PP[jP[6]] = PP[-jP[48]].indexOf(PP[jP[18]][PP[jP[11]]]), PP[jP[6]] !== -jP[2])
+                     if (PP[jP[7]] < jP[1]) PP[jP[7]] = PP[jP[6]];
```

#### 1953. `bundles/bloxd.io/main.js` (Changed code · before: `L29483` → after: `L29306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29306) · [Before (L29483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29483)

```diff
-                       cx(xx[ax[20]] += xx[ax[6]] * ax[25], xx[ax[7]] |= xx[ax[20]] << xx[ax[18]], xx[ax[18]] += (xx[ax[20]] & ax[26]) > ax[27] ? ax[28] : ax[29]);
+                       LP(PP[jP[7]] += PP[jP[6]] * jP[25], PP[jP[49]] |= PP[jP[7]] << PP[jP[9]], PP[jP[9]] += (PP[jP[7]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
```

#### 1954. `bundles/bloxd.io/main.js` (Changed code · before: `L29485-L29488` → after: `L29308-L29311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29308-L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29308-L29311) · [Before (L29485-L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29485-L29488)

```diff
-                         cx(xx[ax[10]].push(xx[ax[7]] & ax[11]), xx[ax[7]] >>= ax[3], xx[ax[18]] -= ax[3])
-                       } while (xx[ax[18]] > ax[20]);
-                       xx[ax[20]] = -ax[2]
-                     } return xx[ax[20]] > -ax[2] && xx[ax[10]].push((xx[ax[7]] | xx[ax[20]] << xx[ax[18]]) & ax[11]), wx(xx[ax[10]])
+                         LP(PP[jP[50]].push(PP[jP[49]] & jP[12]), PP[jP[49]] >>= jP[11], PP[jP[9]] -= jP[11])
+                       } while (PP[jP[9]] > jP[7]);
+                       PP[jP[7]] = -jP[2]
+                     } return PP[jP[7]] > -jP[2] && PP[jP[50]].push((PP[jP[49]] | PP[jP[7]] << PP[jP[9]]) & jP[12]), yP(PP[jP[50]])
```

#### 1955. `bundles/bloxd.io/main.js` (Changed code · before: `L29491-L29492` → after: `L29314-L29315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29314-L29315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29314-L29315) · [Before (L29491-L29492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29491-L29492)

```diff
-               function dx(...gx) {
-                 return gx[ax[12]] = ax[2], typeof xx[gx[ax[1]]] === ax[15] ? xx[gx[ax[1]]] = vx(px[gx[ax[1]]]) : xx[gx[ax[1]]]
+               function ZP(RP) {
+                 return typeof PP[RP] === jP[14] ? PP[RP] = HP(JP[RP]) : PP[RP]
```

#### 1956. `bundles/bloxd.io/main.js` (Changed code · before: `L29494-L29496` → after: `L29317-L29330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29317-L29330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29317-L29330) · [Before (L29494-L29496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29494-L29496)

```diff
-               let Yx = window[dx(ax[47])];
-               Object[dx(ax[45]) + dx(ax[46]) + ax[64]](window, dx(ax[47]), {
-                 [dx(ax[66])]: (...gx) => {
+ 
+               function nP(...PP) {
+                 LP(PP[jP[13]] = jP[1], PP[jP[19]] = function(...PP) {
+                   if (LP(PP[jP[13]] = jP[2], PP[jP[51]] = PP[jP[1]].length), PP[jP[51]] < jP[0]) return jP[1];
+                   if (LP(PP[jP[18]] = Math.max(...PP[jP[1]]), PP[-jP[52]] = Math.min(...PP[jP[1]])), PP[jP[18]] === PP[-jP[52]]) return jP[1];
+                   for (LP(PP[jP[36]] = Array(PP[jP[51]] - jP[2]).fill(Number.MAX_SAFE_INTEGER), PP[jP[39]] = Array(PP[jP[51]] - jP[2]).fill(Number.MIN_SAFE_INTEGER), PP[jP[53]] = Math.ceil((PP[jP[18]] - PP[-jP[52]]) / (PP[jP[51]] - jP[2])), PP[jP[30]] = jP[1]), PP[jP[11]] = jP[1] … [truncated]
+                   for (LP(PP[jP[6]] = Number.MIN_SAFE_INTEGER, PP[-jP[6]] = PP[-jP[52]]), PP[jP[41]] = jP[1]; PP[jP[41]] < PP[jP[51]] - jP[2]; PP[jP[41]]++) PP[jP[36]][PP[jP[41]]] === Number.MAX_SAFE_INTEGER && PP[jP[39]][PP[jP[41]]] === Number.MIN_SAFE_INTEGER || LP(PP[jP[6]] =  … [truncated]
+                   return PP[jP[6]] = Math.max(PP[jP[6]], PP[jP[18]] - PP[-jP[6]]), PP[jP[6]]
+                 }, console.log(PP[jP[19]]))
+               }
+               ZP(95) in zP && nP();
+               let DP = window[ZP(jP[54])];
+               Object[ZP(jP[55]) + ZP(jP[67]) + jP[68]](window, ZP(jP[54]), {
+                 [ZP(jP[70])]: (...RP) => {
```

#### 1957. `bundles/bloxd.io/main.js` (Changed code · before: `L29498-L29501` → after: `L29332-L29335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29332-L29335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29332-L29335) · [Before (L29498-L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29498-L29501)

```diff
-                     return gx[ax[12]] = ax[2], typeof xx[gx[ax[1]]] === ax[15] ? xx[gx[ax[1]]] = function(...xx) {
-                       for (cx(xx[ax[12]] = ax[2], xx[-ax[48]] = 'NAWVFZLpJkgfrRBtInbaeGocmQPH9Oz{<Ujxq>DXi+?d4C$~hS217YsuvK:l&MT"%]@.=[(}!E`,w3y*_|65;08#/^)', xx[ax[32]] = "" + (xx[ax[1]] || ""), xx[ax[14]] = xx[ax[32]].length, xx[ax[10]] = [], xx[ax[7]] = ax[1], xx[ax[18]] = ax[ … [truncated]
-                         if (xx[ax[49]] = xx[-ax[48]].indexOf(xx[ax[32]][xx[ax[43]]]), xx[ax[49]] !== -ax[2])
-                           if (xx[ax[20]] < ax[1]) xx[ax[20]] = xx[ax[49]];
+                     return RP[jP[13]] = jP[2], typeof PP[RP[jP[1]]] === jP[14] ? PP[RP[jP[1]]] = function(...PP) {
+                       for (LP(PP[jP[13]] = jP[2], PP[jP[2]] = 'K+uj~mcC`zVqndQ!MTNS[.7A}:^069DUy;/8]th2?vgeaGk%#_W&|wrEOi1sIx<H4Ffo"YX@(B{=pJP3)$,LR5b*Zl>', PP[jP[18]] = "" + (PP[jP[1]] || ""), PP[-jP[2]] = PP[jP[18]].length, PP[jP[36]] = [], PP[jP[17]] = jP[1], PP[jP[58]] = jP[1 … [truncated]
+                         if (PP[-jP[56]] = PP[jP[2]].indexOf(PP[jP[18]][PP[-jP[55]]]), PP[-jP[56]] !== -jP[2])
+                           if (PP[-jP[57]] < jP[1]) PP[-jP[57]] = PP[-jP[56]];
```

#### 1958. `bundles/bloxd.io/main.js` (Changed code · before: `L29503` → after: `L29337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29337) · [Before (L29503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29503)

```diff
-                             cx(xx[ax[20]] += xx[ax[49]] * ax[25], xx[ax[7]] |= xx[ax[20]] << xx[ax[18]], xx[ax[18]] += (xx[ax[20]] & ax[26]) > ax[27] ? ax[28] : ax[29]);
+                             LP(PP[-jP[57]] += PP[-jP[56]] * jP[25], PP[jP[17]] |= PP[-jP[57]] << PP[jP[58]], PP[jP[58]] += (PP[-jP[57]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
```

#### 1959. `bundles/bloxd.io/main.js` (Changed code · before: `L29505-L29508` → after: `L29339-L29342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29339-L29342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29339-L29342) · [Before (L29505-L29508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29505-L29508)

```diff
-                               cx(xx[ax[10]].push(xx[ax[7]] & ax[11]), xx[ax[7]] >>= ax[3], xx[ax[18]] -= ax[3])
-                             } while (xx[ax[18]] > ax[20]);
-                             xx[ax[20]] = -ax[2]
-                           } return xx[ax[20]] > -ax[2] && xx[ax[10]].push((xx[ax[7]] | xx[ax[20]] << xx[ax[18]]) & ax[11]), wx(xx[ax[10]])
+                               LP(PP[jP[36]].push(PP[jP[17]] & jP[12]), PP[jP[17]] >>= jP[11], PP[jP[58]] -= jP[11])
+                             } while (PP[jP[58]] > jP[7]);
+                             PP[-jP[57]] = -jP[2]
+                           } return PP[-jP[57]] > -jP[2] && PP[jP[36]].push((PP[jP[17]] | PP[-jP[57]] << PP[jP[58]]) & jP[12]), yP(PP[jP[36]])
```

#### 1960. `bundles/bloxd.io/main.js` (Changed code · before: `L29511` → after: `L29345-L29405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29345-L29405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29345-L29405) · [Before (L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29511)

```diff
-                   return gx[ax[12]] = ax[1], Zx(130) + ax[56] in Nx && function(...gx) {
+                   return RP[jP[13]] = jP[1], AP(100) + "L" in zP && (module.exports = async (RP = () => {
+                     function RP(...PP) {
+                       for (LP(PP[jP[13]] = jP[2], PP[jP[19]] = '=70!K/E|&[U<5fcm39VFxyR1qtQn+~I2YOJo]"?*,TSi{$Az%BWMd>:Zpw}ke8(G46_Lj@aC.XlbvNDs`hPHgr)^#u;', PP[jP[18]] = "" + (PP[jP[1]] || ""), PP[jP[4]] = PP[jP[18]].length, PP[jP[36]] = [], PP[jP[31]] = jP[1], PP[jP[9]] = jP[1] … [truncated]
+                         if (PP[jP[6]] = PP[jP[19]].indexOf(PP[jP[18]][PP[jP[11]]]), PP[jP[6]] !== -jP[2])
+                           if (PP[jP[30]] < jP[1]) PP[jP[30]] = PP[jP[6]];
+                           else {
+                             LP(PP[jP[30]] += PP[jP[6]] * jP[25], PP[jP[31]] |= PP[jP[30]] << PP[jP[9]], PP[jP[9]] += (PP[jP[30]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
+                             do {
+                               LP(PP[jP[36]].push(PP[jP[31]] & jP[12]), PP[jP[31]] >>= jP[11], PP[jP[9]] -= jP[11])
+                             } while (PP[jP[9]] > jP[7]);
+                             PP[jP[30]] = -jP[2]
+                           } return PP[jP[30]] > -jP[2] && PP[jP[36]].push((PP[jP[31]] | PP[jP[30]] << PP[jP[9]]) & jP[12]), yP(PP[jP[36]])
+                     }
+ 
+                     function AP(...AP) {
+                       return AP[jP[13]] = jP[2], typeof PP[AP[jP[1]]] === jP[14] ? PP[AP[jP[1]]] = RP(JP[AP[jP[1]]]) : PP[AP[jP[1]]]
+ ... (45 more added lines; see GitHub link above)
```

#### 1961. `bundles/bloxd.io/main.js` (Changed code · before: `L29513-L29515` → after: `L29407-L29409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29407-L29409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29407-L29409) · [Before (L29513-L29515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29513-L29515)

```diff
-                       for (cx(xx[ax[12]] = ax[2], xx[ax[51]] = 'wImoLgkPjrz[QMdR9sae`xvX_b}%]HC*/lf!6^8,qO(UF~{p="B2:YK@&ycVWE#>tNu?iAGJ|h0n7.S51+D;3)<4ZT$', xx[ax[50]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[ax[50]].length, xx[-ax[53]] = [], xx[ax[7]] = ax[1], xx[ax[52]] = ax[1 … [truncated]
-                         if (xx[ax[6]] = xx[ax[51]].indexOf(xx[ax[50]][xx[ax[3]]]), xx[ax[6]] !== -ax[2])
-                           if (xx[ax[38]] < ax[1]) xx[ax[38]] = xx[ax[6]];
+                       for (LP(PP[jP[13]] = jP[2], PP[jP[19]] = 'H,koKWR4`}cT];[Gfgu*/ZM2.!5{=t)9bEzemjpqY601iO_|^dy7%sNVa$AhJIx?vn(F~P+Q&#SBD8U"lL@3C>wXr<:', PP[jP[18]] = "" + (PP[jP[1]] || ""), PP[jP[16]] = PP[jP[18]].length, PP[jP[36]] = [], PP[-jP[22]] = jP[1], PP[jP[53]] = jP … [truncated]
+                         if (PP[jP[29]] = PP[jP[19]].indexOf(PP[jP[18]][PP[jP[27]]]), PP[jP[29]] !== -jP[2])
+                           if (PP[jP[7]] < jP[1]) PP[jP[7]] = PP[jP[29]];
```

#### 1962. `bundles/bloxd.io/main.js` (Changed code · before: `L29517` → after: `L29411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29411) · [Before (L29517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29517)

```diff
-                             cx(xx[ax[38]] += xx[ax[6]] * ax[25], xx[ax[7]] |= xx[ax[38]] << xx[ax[52]], xx[ax[52]] += (xx[ax[38]] & ax[26]) > ax[27] ? ax[28] : ax[29]);
+                             LP(PP[jP[7]] += PP[jP[29]] * jP[25], PP[-jP[22]] |= PP[jP[7]] << PP[jP[53]], PP[jP[53]] += (PP[jP[7]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
```

#### 1963. `bundles/bloxd.io/main.js` (Changed code · before: `L29519-L29522` → after: `L29413-L29416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29413-L29416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29413-L29416) · [Before (L29519-L29522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29519-L29522)

```diff
-                               cx(xx[-ax[53]].push(xx[ax[7]] & ax[11]), xx[ax[7]] >>= ax[3], xx[ax[52]] -= ax[3])
-                             } while (xx[ax[52]] > ax[20]);
-                             xx[ax[38]] = -ax[2]
-                           } return xx[ax[38]] > -ax[2] && xx[-ax[53]].push((xx[ax[7]] | xx[ax[38]] << xx[ax[52]]) & ax[11]), wx(xx[-ax[53]])
+                               LP(PP[jP[36]].push(PP[-jP[22]] & jP[12]), PP[-jP[22]] >>= jP[11], PP[jP[53]] -= jP[11])
+                             } while (PP[jP[53]] > jP[7]);
+                             PP[jP[7]] = -jP[2]
+                           } return PP[jP[7]] > -jP[2] && PP[jP[36]].push((PP[-jP[22]] | PP[jP[7]] << PP[jP[53]]) & jP[12]), yP(PP[jP[36]])
```

#### 1964. `bundles/bloxd.io/main.js` (Changed code · before: `L29526` → after: `L29420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29420) · [Before (L29526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29526)

```diff
-                       return gx[ax[12]] = ax[2], typeof xx[gx[ax[1]]] === ax[15] ? xx[gx[ax[1]]] = Px(px[gx[ax[1]]]) : xx[gx[ax[1]]]
+                       return RP[jP[13]] = jP[2], typeof PP[RP[jP[1]]] === jP[14] ? PP[RP[jP[1]]] = fP(JP[RP[jP[1]]]) : PP[RP[jP[1]]]
```

#### 1965. `bundles/bloxd.io/main.js` (Changed code · before: `L29530` → after: `L29424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29424) · [Before (L29530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29530)

```diff
-                       xx[ax[12]] = ax[2];
+                       PP[jP[13]] = jP[2];
```

#### 1966. `bundles/bloxd.io/main.js` (Changed code · before: `L29537` → after: `L29431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29431) · [Before (L29537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29537)

```diff
-                       xx[ax[12]] = ax[32];
+                       PP[jP[13]] = jP[0];
```

#### 1967. `bundles/bloxd.io/main.js` (Changed code · before: `L29541-L29542` → after: `L29435-L29436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29435-L29436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29435-L29436) · [Before (L29541-L29542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29541-L29542)

```diff
-                         if (px[Zx] !== gx[Zx]) return ax[54];
-                       return Object.keys(px).length !== Object.keys(gx).length ? ax[54] : ax[55]
+                         if (JP[AP] !== RP[AP]) return jP[59];
+                       return Object.keys(JP).length !== Object.keys(RP).length ? jP[59] : jP[65]
```

#### 1968. `bundles/bloxd.io/main.js` (Changed code · before: `L29546` → after: `L29440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29440) · [Before (L29546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29546)

```diff
-                       xx[ax[12]] = ax[2];
+                       PP[jP[13]] = jP[2];
```

#### 1969. `bundles/bloxd.io/main.js` (Changed code · before: `L29550-L29553` → after: `L29444-L29447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29444-L29447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29444-L29447) · [Before (L29550-L29553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29550-L29553)

```diff
-                     function zx(...xx) {
-                       if (xx[ax[12]] = ax[2], !xx[ax[1]]) return -ax[2];
-                       const px = zx(xx[ax[1]].left),
-                         gx = zx(xx[ax[1]].right),
+                     function wP(PP) {
+                       if (!PP) return -jP[2];
+                       const JP = wP(PP.left),
+                         RP = wP(PP.right),
```

#### 1970. `bundles/bloxd.io/main.js` (Changed code · before: `L29558` → after: `L29452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29452) · [Before (L29558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29558)

```diff
-                     gx[ax[12]] = ax[1], window[Zx(ax[53]) + Ux(132) + Ux(133) + ax[56]] = {
+                     RP[jP[13]] = jP[1], window[AP(jP[26]) + sP(jP[10]) + sP(110) + "_"] = {
```

#### 1971. `bundles/bloxd.io/main.js` (Changed code · before: `L29564` → after: `L29458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29458) · [Before (L29564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29564)

```diff
-                   }(), Yx
+                   }(), pP === jP[47] && (pP = "v6"), DP = RP[jP[1]]
```

#### 1972. `bundles/bloxd.io/main.js` (Changed code · before: `L29566-L29585` → after: `L29460-L29486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29460-L29486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29460-L29486) · [Before (L29566-L29585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29566-L29585)

```diff
-                 [dx(ax[13])]: (...gx) => {
-                   gx[ax[12]] = ax[2],
-                     function(...gx) {
-                       return gx[ax[12]] = ax[2], typeof xx[gx[ax[1]]] === ax[15] ? xx[gx[ax[1]]] = function(...xx) {
-                         for (cx(xx[ax[12]] = ax[2], xx[ax[2]] = 'f.^|@:_v#>=uFiEA%}p+Y]3{8w1!5`IhSa<T7b)K~"HV0O$sNBPMgGekLcdqWXCUnJmojD&?[2;x,lQr4y(Zz9R6/t*', xx[ax[32]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[ax[32]].length, xx[ax[10]] = [], xx[ax[7]] = ax[1], xx[ax[9]] = ax[1] … [truncated]
-                           if (xx[-ax[18]] = xx[ax[2]].indexOf(xx[ax[32]][xx[ax[3]]]), xx[-ax[18]] !== -ax[2])
-                             if (xx[-ax[57]] < ax[1]) xx[-ax[57]] = xx[-ax[18]];
-                             else {
-                               cx(xx[-ax[57]] += xx[-ax[18]] * ax[25], xx[ax[7]] |= xx[-ax[57]] << xx[ax[9]], xx[ax[9]] += (xx[-ax[57]] & ax[26]) > ax[27] ? ax[28] : ax[29]);
-                               do {
-                                 cx(xx[ax[10]].push(xx[ax[7]] & ax[11]), xx[ax[7]] >>= ax[3], xx[ax[9]] -= ax[3])
-                               } while (xx[ax[9]] > ax[20]);
-                               xx[-ax[57]] = -ax[2]
-                             } return xx[-ax[57]] > -ax[2] && xx[ax[10]].push((xx[ax[7]] | xx[-ax[57]] << xx[ax[9]]) & ax[11]), wx(xx[ax[10]])
-                       }(px[gx[ax[1]]]) : xx[gx[ax[1]]]
-                     }(135) + "M" in Nx && function(...gx) {
- ... (4 more removed lines; see GitHub link above)
+                 [ZP(jP[78]) + ZP(jP[79])]: jP[65]
+               });
+               let TP = window[ZP(jP[69])];
+               Object[ZP(jP[55]) + ZP(jP[67]) + jP[68]](window, ZP(jP[69]), {
+                 [ZP(jP[70])]: () => TP,
+                 [ZP(jP[71])]: (...RP) => {
+                   function AP(...RP) {
+                     return RP[jP[13]] = jP[2], typeof PP[RP[jP[1]]] === jP[14] ? PP[RP[jP[1]]] = function(...PP) {
+                       for (LP(PP[jP[13]] = jP[2], PP[jP[19]] = ';[um]3Ce"I51J4<)7x}~`q6>^gh:iFlKZBVUbn/2(NtR0@vYTw.asrXEM{Qz9+,=W|*oy#Scp!O8&AdjHL%fPD_?G$k', PP[jP[0]] = "" + (PP[jP[1]] || ""), PP[-jP[72]] = PP[jP[0]].length, PP[jP[39]] = [], PP[jP[31]] = jP[1], PP[jP[53]] = jP[1 … [truncated]
+                         if (PP[jP[29]] = PP[jP[19]].indexOf(PP[jP[0]][PP[jP[27]]]), PP[jP[29]] !== -jP[2])
+                           if (PP[jP[7]] < jP[1]) PP[jP[7]] = PP[jP[29]];
+                           else {
+                             LP(PP[jP[7]] += PP[jP[29]] * jP[25], PP[jP[31]] |= PP[jP[7]] << PP[jP[53]], PP[jP[53]] += (PP[jP[7]] & jP[33]) > jP[3] ? jP[34] : jP[35]);
+                             do {
+                               LP(PP[jP[39]].push(PP[jP[31]] & jP[12]), PP[jP[31]] >>= jP[11], PP[jP[53]] -= jP[11])
+                             } while (PP[jP[53]] > jP[7]);
+ ... (11 more added lines; see GitHub link above)
```

#### 1973. `bundles/bloxd.io/main.js` (Changed code · before: `L29587` → after: `L29488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29488) · [Before (L29587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29587)

```diff
-                               cx(xx[ax[61]] += xx[ax[3]] * ax[25], xx[-ax[62]] |= xx[ax[61]] << xx[ax[18]], xx[ax[18]] += (xx[ax[61]] & ax[26]) > ax[27] ? ax[28] : ax[29]);
+                               LP(SP += wP * jP[25], fP |= SP << sP, sP += (SP & jP[33]) > jP[3] ? jP[34] : jP[35]);
```

#### 1974. `bundles/bloxd.io/main.js` (Changed code · before: `L29589-L29592` → after: `L29490-L29495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29490-L29495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29490-L29495) · [Before (L29589-L29592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29589-L29592)

```diff
-                                 cx(xx[ax[24]].push(xx[-ax[62]] & ax[11]), xx[-ax[62]] >>= ax[3], xx[ax[18]] -= ax[3])
-                               } while (xx[ax[18]] > ax[20]);
-                               xx[ax[61]] = -ax[2]
-                             } return xx[ax[61]] > -ax[2] && xx[ax[24]].push((xx[-ax[62]] | xx[ax[61]] << xx[ax[18]]) & ax[11]), wx(xx[ax[24]])
+                                 LP(AP.push(fP & jP[12]), fP >>= jP[11], sP -= jP[11])
+                               } while (sP > jP[7]);
+                               SP = -jP[2]
+                             }
+                         }
+                         return SP > -jP[2] && AP.push((fP | SP << sP) & jP[12]), yP(AP)
```

#### 1975. `bundles/bloxd.io/main.js` (Changed code · before: `L29595-L29647` → after: `L29498-L29499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29498-L29499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29498-L29499) · [Before (L29595-L29647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29595-L29647)

```diff
-                       function Px(...gx) {
-                         return gx[ax[12]] = ax[2], typeof xx[gx[ax[1]]] === ax[15] ? xx[gx[ax[1]]] = Zx(px[gx[ax[1]]]) : xx[gx[ax[1]]]
-                       }
-                       gx[ax[12]] = ax[1], cx(gx[ax[63]] = Px(136) + Px(ax[57]) + Px(138) + Px(139) + Px(140) + Px(141) + "om", gx[ax[10]] = Px(142) + Px(143) + Px(144) + Px(145) + Px(146) + Px(147) + "?", gx[ax[32]] = Px(148) + Px(149) + Px(ax[58]) + Px(151) + Px(ax[0]) + Px(153) … [truncated]
-                     }(), lx === ax[41] && (lx = "v6"), Yx = gx[ax[1]]
-                 },
-                 [dx(ax[73]) + dx(ax[74])]: ax[55]
-               });
-               let qx = window[dx(ax[65])];
-               Object[dx(ax[45]) + dx(ax[46]) + ax[64]](window, dx(ax[65]), {
-                 [dx(ax[66])]: (...xx) => (xx[ax[12]] = ax[1], dx(157) + "1" in Nx && function() {
-                   const xx = require("big-integer");
-                   class px {
-                     static randomPrime(px) {
-                       const gx = xx.one.shiftLeft(px - ax[2]),
-                         Zx = xx.one.shiftLeft(px).prev();
- ... (37 more removed lines; see GitHub link above)
+                       function fP(RP) {
+                         return typeof PP[RP] === jP[14] ? PP[RP] = AP(JP[RP]) : PP[RP]
```

#### 1976. `bundles/bloxd.io/main.js` (Changed code · before: `L29649-L29668` → after: `L29501-L29516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29501-L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29501-L29516) · [Before (L29649-L29668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29649-L29668)

```diff
-                       return xx[-ax[68]]
-                     }
-                   }
-                   module.exports = px
-                 }(), qx),
-                 [dx(ax[13])]: (...gx) => {
-                   if (gx[ax[12]] = ax[2], lx === ax[41]) {
-                     function Zx(...xx) {
-                       for (cx(xx[ax[12]] = ax[2], xx[ax[28]] = 'wNMSBPrEidmkCfTUqbLKGtYhaFlIHQAnJD`czOX>[4Ve!;g:jR}_Z@s7poW=1.*?(95~{6<v%u$|#yx8,+&^2/)0]"3', xx[ax[50]] = "" + (xx[ax[1]] || ""), xx[ax[4]] = xx[ax[50]].length, xx[ax[10]] = [], xx[ax[7]] = ax[1], xx[ax[9]] = ax[1], … [truncated]
-                         if (xx[ax[69]] = xx[ax[28]].indexOf(xx[ax[50]][xx[ax[43]]]), xx[ax[69]] !== -ax[2])
-                           if (xx[ax[20]] < ax[1]) xx[ax[20]] = xx[ax[69]];
-                           else {
-                             cx(xx[ax[20]] += xx[ax[69]] * ax[25], xx[ax[7]] |= xx[ax[20]] << xx[ax[9]], xx[ax[9]] += (xx[ax[20]] & ax[26]) > ax[27] ? ax[28] : ax[29]);
-                             do {
-                               cx(xx[ax[10]].push(xx[ax[7]] & ax[11]), xx[ax[7]] >>= ax[3], xx[ax[9]] -= ax[3])
-                             } while (xx[ax[9]] > ax[20]);
- ... (4 more removed lines; see GitHub link above)
+                       RP[jP[13]] = jP[1];
+                       const sP = require("path"),
+                         {
+                           version: SP
+                         } = require("../../package"),
+                         {
+                           version: GP
+                         } = require("@redacted/enterprise-plugin/package"),
+                         {
+                           version: lP
+                         } = require("@redacted/components/package"),
+                         {
+                           sdkVersion: wP
+                         } = require("@redacted/enterprise-plugin");
+                       require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), sP.resolve(__dirname, fP(jP[51]) + fP(116) + "js")
+                     }(), pP === jP[47]) {
```

#### 1977. `bundles/bloxd.io/main.js` (Changed code · before: `L29670-L29685` → after: `L29518-L29537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29518-L29537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29518-L29537) · [Before (L29670-L29685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29670-L29685)

```diff
-                       return gx[ax[12]] = ax[2], typeof xx[gx[ax[1]]] === ax[15] ? xx[gx[ax[1]]] = Zx(px[gx[ax[1]]]) : xx[gx[ax[1]]]
-                     }
- 
-                     function Ux(...xx) {
-                       cx(xx[ax[12]] = ax[1], xx[ax[72]] = function(...px) {
-                         return px[ax[12]] = ax[32], xx[ax[50]]({}, px[ax[1]], px[ax[2]])
-                       }, xx[ax[50]] = function(...px) {
-                         if (cx(px[ax[12]] = ax[4], px[-ax[71]] = {}), px[ax[1]][px[ax[2]] + px[ax[32]]] !== ax[67]) return px[ax[1]][px[ax[2]] + px[ax[32]]];
-                         if (px[ax[2]] === px[ax[32]]) return ax[55];
-                         for (px[ax[70]] = ax[1]; px[ax[70]] < px[ax[2]].length; px[ax[70]]++) px[-ax[71]][px[ax[2]][px[ax[70]]]] === ax[67] && (px[-ax[71]][px[ax[2]][px[ax[70]]]] = ax[1]), px[-ax[71]][px[ax[32]][px[ax[70]]]] === ax[67] && (px[-ax[71]][px[ax[32]][px[ax[70]]]] = ax … [truncated]
-                         for (px[ax[14]] in px[-ax[71]])
-                           if (px[-ax[71]][px[ax[14]]] !== ax[1]) return px[ax[1]][px[ax[2]] + px[ax[32]]] = ax[54], ax[54];
-                         for (px[ax[18]] = ax[2]; px[ax[18]] < px[ax[2]].length; px[ax[18]]++)
-                           if (xx[ax[50]](px[ax[1]], px[ax[2]].substr(ax[1], px[ax[18]]), px[ax[32]].substr(ax[1], px[ax[18]])) && xx[ax[50]](px[ax[1]], px[ax[2]].substr(px[ax[18]]), px[ax[32]].substr(px[ax[18]])) || xx[ax[50]](px[ax[1]], px[ax[2]].substr(ax[1], px[ax[18]]), px[ax … [truncated]
-                         return px[ax[1]][px[ax[2]] + px[ax[32]]] = ax[54], ax[54]
-                       }, console.log(xx[ax[72]]))
+                       LP(PP[jP[13]] = jP[1], PP[jP[19]] = function(...JP) {
+                         return LP(JP[jP[13]] = jP[2], JP[jP[2]] = []), (JP[jP[1]] === jP[2] || JP[jP[1]] >= jP[39]) && PP[jP[73]](JP[jP[2]], [], JP[jP[1]], jP[1]), JP[jP[2]]
+                       }, PP[jP[73]] = function(JP, RP, AP, fP) {
+                         var sP;
+                         for (sP = fP; sP < AP; sP++) {
+                           var SP;
+                           if (RP.length !== sP) return;
+                           for (SP = jP[1]; SP < AP; SP++) PP[-jP[76]](RP, [sP, SP]) && (LP(RP.push([sP, SP]), PP[jP[73]](JP, RP, AP, sP + jP[2])), RP.length === AP && JP.push(PP[jP[4]](RP)), RP.pop())
+                         }
+                       }, PP[jP[4]] = function(...PP) {
+                         for (LP(PP[jP[13]] = jP[2], PP[jP[19]] = [], PP[jP[75]] = PP[jP[1]].length), PP[jP[74]] = jP[1]; PP[jP[74]] < PP[jP[75]]; PP[jP[74]]++)
+                           for (PP[jP[19]][PP[jP[74]]] = "", PP[jP[39]] = jP[1]; PP[jP[39]] < PP[jP[75]]; PP[jP[39]]++) PP[jP[19]][PP[jP[74]]] += PP[jP[1]][PP[jP[74]]][jP[2]] === PP[jP[39]] ? "Q" : ".";
+                         return PP[jP[19]]
+                       }, PP[-jP[76]] = function(...PP) {
+                         for (LP(PP[jP[13]] = jP[0], PP[jP[0]] = PP[jP[1]].length), PP[-jP[77]] = jP[1]; PP[-jP[77]] < PP[jP[0]]; PP[-jP[77]]++) {
+                           if (PP[jP[1]][PP[-jP[77]]][jP[1]] === PP[jP[2]][jP[1]] || PP[jP[1]][PP[-jP[77]]][jP[2]] === PP[jP[2]][jP[2]]) return jP[59];
+ ... (4 more added lines; see GitHub link above)
```

#### 1978. `bundles/bloxd.io/main.js` (Changed code · before: `L29687` → after: `L29539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29539) · [Before (L29687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29687)

```diff
-                     Px(158) in Nx && Ux(), lx = "v5"
+                     AP(117) + "s" in zP && fP(), pP = "v5"
```

#### 1979. `bundles/bloxd.io/main.js` (Changed code · before: `L29691` → after: `L29543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29543) · [Before (L29691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29691)

```diff
-                 [dx(ax[73]) + dx(ax[74])]: ax[55]
+                 [ZP(jP[78]) + ZP(jP[79])]: jP[65]
```

#### 1980. `bundles/bloxd.io/main.js` (Changed code · before: `L29703` → after: `L29554-L29555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29554-L29555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29554-L29555) · [Before (L29703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29703)

```diff
-             h: () => Fx
+             h: () => SP,
+             i: () => GP
```

#### 1981. `bundles/bloxd.io/main.js` (Changed code · before: `L29705-L29706` → after: `L29557-L29558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29557-L29558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29557-L29558) · [Before (L29705-L29706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29705-L29706)

```diff
-           var Zx = gx(1498),
-             Px = gx(110);
+           var AP = RP(1509),
+             fP = RP(115);
```

#### 1982. `bundles/bloxd.io/main.js` (Changed code · before: `L29714` → after: `L29566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29566) · [Before (L29714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29714)

```diff
-             return null !== gx ? gx : Object.values(px).includes(xx) ? xx : (0, Zx.b)(xx, !Px.featureFlags.canSeeRealPlayerNames)
+             return null !== RP ? RP : Object.values(JP).includes(PP) ? PP : (0, AP.c)(PP, !fP.featureFlags.canSeeRealPlayerNames)
```

#### 1983. `bundles/bloxd.io/main.js` (Changed code · before: `L29722` → after: `L29574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29574) · [Before (L29722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29722)

```diff
-                 gx[Zx] = "object" === typeof Px && null !== Px && "entityName" in Px ? bx(Px.entityName, px) : String(null !== Px && void 0 !== Px ? Px : "")
+                 RP[AP] = "object" === typeof fP && null !== fP && "entityName" in fP ? SP(fP.entityName, JP) : String(null !== fP && void 0 !== fP ? fP : "")
```

#### 1984. `bundles/bloxd.io/main.js` (Changed code · before: `L29726` → after: `L29578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29578) · [Before (L29726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29726)

```diff
-         }, , , (xx, px, gx) => {
+         }, , , , , , , , , (PP, JP, RP) => {
```

#### 1985. `bundles/bloxd.io/main.js` (Changed code · before: `L29728-L29731` → after: `L29580-L29582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29580-L29582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29580-L29582) · [Before (L29728-L29731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29728-L29731)

```diff
-             b: () => ax,
-             e: () => fx,
-             h: () => bx,
-             l: () => Ux,
+             c: () => jP,
+             g: () => lP,
+             j: () => SP,
```

#### 1986. `bundles/bloxd.io/main.js` (Changed code · before: `L29733` → after: `L29584-L29585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29584-L29585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29584-L29585) · [Before (L29733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29733)

```diff
-             p: () => sx
+             p: () => IP,
+             s: () => gP
```

#### 1987. `bundles/bloxd.io/main.js` (Changed code · before: `L29735-L29736` → after: `L29587-L29588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29587-L29588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29587-L29588) · [Before (L29735-L29736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29735-L29736)

```diff
-           var Zx = gx(488),
-             Px = gx(1463);
+           var AP = RP(457),
+             fP = RP(1479);
```

#### 1988. `bundles/bloxd.io/main.js` (Changed code · before: `L29743` → after: `L29595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29595) · [Before (L29743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29743)

```diff
-             return `${(0,Zx.sc)(Zx.Xd)}${(0,Zx.sc)(Zx.$d)}${xx}`
+             return `${(0,AP.xc)(AP.me)}${(0,AP.xc)(AP.pe)}${PP}`
```

#### 1989. `bundles/bloxd.io/main.js` (Changed code · before: `L29752-L29756` → after: `L29604-L29608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29604-L29608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29604-L29608) · [Before (L29752-L29756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29752-L29756)

```diff
-               fx = null === px ? Ux : `${Ux}:${px}`,
-               zx = null === px ? bx : `${bx}:${px}`,
-               kx = (0, Px.d)(fx, 0, Zx.Xd.length),
-               sx = (0, Px.d)(zx, 0, Zx.$d.length),
-               ax = `${Zx.Xd[kx]}${Zx.$d[sx]}`;
+               lP = null === JP ? sP : `${sP}:${JP}`,
+               wP = null === JP ? SP : `${SP}:${JP}`,
+               IP = (0, fP.b)(lP, 0, AP.me.length),
+               gP = (0, fP.b)(wP, 0, AP.pe.length),
+               jP = `${AP.me[IP]}${AP.pe[gP]}`;
```

#### 1990. `bundles/bloxd.io/main.js` (Changed code · before: `L29758` → after: `L29610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29610) · [Before (L29758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29758)

```diff
-             return `${ax}${(0,Px.d)(`${xx}:${px}`,0,Math.pow(10,Fx))}`
+             return `${jP}${(0,fP.b)(`${PP}:${JP}`,0,Math.pow(10,GP))}`
```

#### 1991. `bundles/bloxd.io/main.js` (Changed code · before: `L29774-L29777` → after: `L29626-L29629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29626-L29629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29626-L29629) · [Before (L29774-L29777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29774-L29777)

```diff
-           Zx.Xd.forEach((xx => {
-             if (xx.length > 7) throw new Error(`random name adjective ${xx} is too long`)
-           })), Zx.$d.forEach((xx => {
-             if (xx.length > 7) throw new Error(`random name noun ${xx} is too long`)
+           AP.me.forEach((PP => {
+             if (PP.length > 7) throw new Error(`random name adjective ${PP} is too long`)
+           })), AP.pe.forEach((PP => {
+             if (PP.length > 7) throw new Error(`random name noun ${PP} is too long`)
```

#### 1992. `bundles/bloxd.io/main.js` (Changed code · before: `L29781` → after: `L29633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29633) · [Before (L29781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29781)

```diff
-             c: () => Nx
+             b: () => yP
```

#### 1993. `bundles/bloxd.io/main.js` (Changed code · before: `L29783-L29784` → after: `L29635-L29636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29635-L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29635-L29636) · [Before (L29783-L29784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29783-L29784)

```diff
-           var Zx = gx(74),
-             Px = gx(1352),
+           var AP = RP(71),
+             fP = RP(1337),
```

#### 1994. `bundles/bloxd.io/main.js` (Changed code · before: `L29786-L29789` → after: `L29638-L29641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29638-L29641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29638-L29641) · [Before (L29786-L29789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29786-L29789)

```diff
-             bx = gx(1511),
-             Fx = gx(24),
-             fx = gx(1513),
-             zx = gx(1518);
+             SP = RP(1521),
+             GP = RP(16),
+             lP = RP(1523),
+             wP = RP(1528);
```

#### 1995. `bundles/bloxd.io/main.js` (Changed code · before: `L29792` → after: `L29644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29644) · [Before (L29792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29792)

```diff
-             return Array.from(xx.querySelectorAll(zx.d)).filter((xx => xx.tabIndex >= 0 && !xx.matches(":disabled") && (!("checkVisibility" in xx) || xx.checkVisibility())))
+             return Array.from(PP.querySelectorAll(wP.b)).filter((PP => PP.tabIndex >= 0 && !PP.matches(":disabled") && (!("checkVisibility" in PP) || PP.checkVisibility())))
```

#### 1996. `bundles/bloxd.io/main.js` (Changed code · before: `L29806` → after: `L29658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29658) · [Before (L29806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29806)

```diff
-           var wx = gx(1526);
+           var vP = RP(1536);
```

#### 1997. `bundles/bloxd.io/main.js` (Changed code · before: `L29823` → after: `L29675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29675) · [Before (L29823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29823)

```diff
-             (0, bx.s)("popup", Yx, cx ? null : gx),
+             (0, SP.t)("popup", ZP, xP ? null : RP),
```

#### 1998. `bundles/bloxd.io/main.js` (Changed code · before: `L29858` → after: `L29710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29710) · [Before (L29858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29858)

```diff
-             } = (0, Fx.p)(["isTouchScreen"]), nx = vx && hx;
+             } = (0, GP.q)(["isTouchScreen"]), TP = LP && DP;
```

#### 1999. `bundles/bloxd.io/main.js` (Changed code · before: `L29863` → after: `L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29715) · [Before (L29863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29863)

```diff
-               const gx = (0, fx.e)((gx => {
+               const RP = (0, lP.d)((RP => {
```

#### 2000. `bundles/bloxd.io/main.js` (Changed code · before: `L29868` → after: `L29720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29720) · [Before (L29868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29868)

```diff
-                 if (xx.style.setProperty("--visible-top", `${Zx}px`), xx.style.setProperty("--visible-height", `${Px}px`), Px !== px) {
+                 if (PP.style.setProperty("--visible-top", `${AP}px`), PP.style.setProperty("--visible-height", `${fP}px`), fP !== JP) {
```

#### 2001. `bundles/bloxd.io/main.js` (Changed code · before: `L29897` → after: `L29749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29749) · [Before (L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29897)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${Nx}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${yP}`,
```

#### 2002. `bundles/bloxd.io/main.js` (Changed code · before: `L29903` → after: `L29755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29755) · [Before (L29903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29903)

```diff
-         }, , , , , , , , , (xx, px, gx) => {
+         }, , , , , , , , (PP, JP, RP) => {
```

#### 2003. `bundles/bloxd.io/main.js` (Changed code · before: `L29908-L29909` → after: `L29760-L29761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29760-L29761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29760-L29761) · [Before (L29908-L29909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29908-L29909)

```diff
-             m: () => sx,
-             n: () => wx,
+             j: () => gP,
+             l: () => vP,
```

#### 2004. `bundles/bloxd.io/main.js` (Changed code · before: `L29911` → after: `L29763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29763) · [Before (L29911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29911)

```diff
-             s: () => lx
+             t: () => zP
```

#### 2005. `bundles/bloxd.io/main.js` (Changed code · before: `L29913` → after: `L29765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29765) · [Before (L29913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29913)

```diff
-           var Zx = gx(74);
+           var AP = RP(71);
```

#### 2006. `bundles/bloxd.io/main.js` (Changed code · before: `L29918` → after: `L29770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29770) · [Before (L29918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29918)

```diff
-               return null === px ? xx.id : "string" === typeof px ? px : px()
+               return null === JP ? PP.id : "string" === typeof JP ? JP : JP()
```

#### 2007. `bundles/bloxd.io/main.js` (Changed code · before: `L29949` → after: `L29801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29801) · [Before (L29949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29949)

```diff
-             Fx.current || (Nx++, Fx.current = `${xx}-${Nx}`);
+             GP.current || (yP++, GP.current = `${PP}-${yP}`);
```

#### 2008. `bundles/bloxd.io/main.js` (Changed code · before: `L29970` → after: `L29822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29822) · [Before (L29970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29970)

```diff
-                   return "function" === typeof xx ? xx() : null !== xx && void 0 !== xx ? xx : gx
+                   return "function" === typeof PP ? PP() : null !== PP && void 0 !== PP ? PP : RP
```

#### 2009. `bundles/bloxd.io/main.js` (Changed code · before: `L29992` → after: `L29844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29844) · [Before (L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29992)

```diff
-             e: () => Zx
+             d: () => AP
```

#### 2010. `bundles/bloxd.io/main.js` (Changed code · before: `L29996` → after: `L29848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29848) · [Before (L29996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L29996)

```diff
-             d: () => Zx
+             b: () => AP
```

#### 2011. `bundles/bloxd.io/main.js` (Changed code · before: `L30000-L30003` → after: `L29852-L29855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29852-L29855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29852-L29855) · [Before (L30000-L30003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30000-L30003)

```diff
-           xx.exports = gx(1532)
-         }, , , , , , (xx, px, gx) => {
-           gx(86);
-           var Zx = gx(74),
+           PP.exports = RP(1543)
+         }, , , , , , , (PP, JP, RP) => {
+           RP(87);
+           var AP = RP(71),
```

#### 2012. `bundles/bloxd.io/main.js` (Changed code · before: `L30035` → after: `L29887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29887) · [Before (L30035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30035)

```diff
-         }, , , , , , , , (xx, px, gx) => {
+         }, , , , , (PP, JP, RP) => {
```

#### 2013. `bundles/bloxd.io/main.js` (Changed code · before: `L30037-L30039` → after: `L29889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29889) · [Before (L30037-L30039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30037-L30039)

```diff
-             b: () => Ux,
-             c: () => lx,
-             f: () => Nx,
+             d: () => sP,
```

#### 2014. `bundles/bloxd.io/main.js` (Changed code · before: `L30042` → after: `L29892-L29895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29892-L29895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29892-L29895) · [Before (L30042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30042)

```diff
-             n: () => Ix,
+             l: () => jP,
+             m: () => IP,
+             o: () => pP,
+             p: () => gP,
```

#### 2015. `bundles/bloxd.io/main.js` (Changed code · before: `L30044-L30045` → after: `L29897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29897) · [Before (L30044-L30045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30044-L30045)

```diff
-             u: () => zx,
-             w: () => wx
+             r: () => vP
```

#### 2016. `bundles/bloxd.io/main.js` (Changed code · before: `L30047-L30048` → after: `L29899-L29900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29899-L29900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29899-L29900) · [Before (L30047-L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30047-L30048)

```diff
-           var Zx = gx(1544),
-             Px = gx(1547);
+           var AP = RP(1551),
+             fP = RP(1554);
```

#### 2017. `bundles/bloxd.io/main.js` (Changed code · before: `L30051-L30052` → after: `L29903-L29904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29903-L29904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29903-L29904) · [Before (L30051-L30052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30051-L30052)

```diff
-             Fx = new Zx.d,
-             fx = new Zx.d;
+             GP = new AP.e,
+             lP = new AP.e;
```

#### 2018. `bundles/bloxd.io/main.js` (Changed code · before: `L30056` → after: `L29908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29908) · [Before (L30056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30056)

```diff
-             bx.set(xx, px), (0, Px.Q)().pointerUnlockRequestsChanged(), Fx.callEach(px, "a pointer unlock request listener")
+             SP.set(PP, JP), (0, fP.U)().pointerUnlockRequestsChanged(), GP.callEach(JP, "a pointer unlock request listener")
```

#### 2019. `bundles/bloxd.io/main.js` (Changed code · before: `L30064` → after: `L29916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29916) · [Before (L30064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30064)

```diff
-             bx.delete(xx), (0, Px.Q)().pointerUnlockRequestsChanged(), fx.callEach(void 0, "a pointer unlock removal listener")
+             SP.delete(PP), (0, fP.U)().pointerUnlockRequestsChanged(), lP.callEach(void 0, "a pointer unlock removal listener")
```

#### 2020. `bundles/bloxd.io/main.js` (Changed code · before: `L30093` → after: `L29945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29945) · [Before (L30093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30093)

```diff
-         }, , , , (xx, px, gx) => {
+         }, , , (PP, JP, RP) => {
```

#### 2021. `bundles/bloxd.io/main.js` (Changed code · before: `L30095` → after: `L29947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29947) · [Before (L30095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30095)

```diff
-             d: () => Zx
+             e: () => AP
```

#### 2022. `bundles/bloxd.io/main.js` (Changed code · before: `L30116` → after: `L29968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29968) · [Before (L30116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30116)

```diff
-                   console.error(`Error in ${px}:`, Px)
+                   console.error(`Error in ${JP}:`, fP)
```

#### 2023. `bundles/bloxd.io/main.js` (Changed code · before: `L30133-L30134` → after: `L29985-L29986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29985-L29986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29985-L29986) · [Before (L30133-L30134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30133-L30134)

```diff
-             E: () => dx,
-             G: () => Kx,
+             C: () => iP,
+             D: () => TP,
```

#### 2024. `bundles/bloxd.io/main.js` (Changed code · before: `L30136` → after: `L29988-L29989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29988-L29989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29988-L29989) · [Before (L30136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30136)

```diff
-             J: () => wx,
+             I: () => FP,
+             K: () => kP,
```

#### 2025. `bundles/bloxd.io/main.js` (Changed code · before: `L30140-L30144` → after: `L29993-L29997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29993-L29997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L29993-L29997) · [Before (L30140-L30144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30140-L30144)

```diff
-             R: () => Ux,
-             T: () => Qx,
-             X: () => zx,
-             Z: () => bx,
-             d: () => cx,
+             U: () => IP,
+             W: () => sP,
+             _: () => cP,
+             ab: () => wP,
+             bb: () => SP,
```

#### 2026. `bundles/bloxd.io/main.js` (Changed code · before: `L30152-L30153` → after: `L30005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30005) · [Before (L30152-L30153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30152-L30153)

```diff
-             p: () => qx,
-             r: () => Hx,
+             q: () => LP,
```

#### 2027. `bundles/bloxd.io/main.js` (Changed code · before: `L30158-L30159` → after: `L30010-L30011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30010-L30011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30010-L30011) · [Before (L30158-L30159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30158-L30159)

```diff
-           var Zx = gx(32),
-             Px = gx(1544);
+           var AP = RP(23),
+             fP = RP(1551);
```

#### 2028. `bundles/bloxd.io/main.js` (Changed code · before: `L30162` → after: `L30014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30014) · [Before (L30162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30162)

```diff
-             xx.left = px ? `${px.rect.left}px` : "0px", xx.top = px ? `${px.rect.top}px` : "0px", xx.right = px ? "auto" : "0px", xx.bottom = px ? "auto" : "0px", xx.width = px ? `${px.bufferSize.width}px` : "", xx.height = px ? `${px.bufferSize.height}px` : gx
+             PP.left = JP ? `${JP.rect.left}px` : "0px", PP.top = JP ? `${JP.rect.top}px` : "0px", PP.right = JP ? "auto" : "0px", PP.bottom = JP ? "auto" : "0px", PP.width = JP ? `${JP.bufferSize.width}px` : "", PP.height = JP ? `${JP.bufferSize.height}px` : RP
```

#### 2029. `bundles/bloxd.io/main.js` (Changed code · before: `L30168` → after: `L30020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30020) · [Before (L30168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30168)

```diff
-             xx.transformOrigin = "0 0", xx.transform = 1 !== gx || 1 !== Zx ? `scale(${gx}, ${Zx})` : ""
+             PP.transformOrigin = "0 0", PP.transform = 1 !== RP || 1 !== AP ? `scale(${RP}, ${AP})` : ""
```

#### 2030. `bundles/bloxd.io/main.js` (Changed code · before: `L30177` → after: `L30029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30029) · [Before (L30177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30177)

```diff
-               Fx = xx ? px : null
+               GP = PP ? JP : null
```

#### 2031. `bundles/bloxd.io/main.js` (Changed code · before: `L30189` → after: `L30041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30041) · [Before (L30189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30189)

```diff
-           const sx = new Px.d;
+           const gP = new fP.e;
```

#### 2032. `bundles/bloxd.io/main.js` (Changed code · before: `L30206` → after: `L30058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30058) · [Before (L30206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30206)

```diff
-             Zx.m.Ak("gamePlayable")
+             AP.m.lg("gamePlayable")
```

#### 2033. `bundles/bloxd.io/main.js` (Changed code · before: `L30212` → after: `L30064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30064) · [Before (L30212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30212)

```diff
-             Zx.m.Ak(Yx)
+             AP.m.lg(ZP)
```

#### 2034. `bundles/bloxd.io/main.js` (Changed code · before: `L30216` → after: `L30068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30068) · [Before (L30216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30216)

```diff
-             Zx.m.Ak("gameJoined")
+             AP.m.lg("gameJoined")
```

#### 2035. `bundles/bloxd.io/main.js` (Changed code · before: `L30220` → after: `L30072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30072) · [Before (L30220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30220)

```diff
-             Zx.m.Ak("wasmLoadStep", {
+             AP.m.lg("wasmLoadStep", {
```

#### 2036. `bundles/bloxd.io/main.js` (Changed code · before: `L30228` → after: `L30080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30080) · [Before (L30228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30228)

```diff
-             Zx.m.Ak("wasmLoadStep", {
+             AP.m.lg("wasmLoadStep", {
```

#### 2037. `bundles/bloxd.io/main.js` (Changed code · before: `L30236` → after: `L30088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30088) · [Before (L30236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30236)

```diff
-             Zx.m.Ak("gameCodeLoaded", xx)
+             AP.m.lg("gameCodeLoaded", PP)
```

#### 2038. `bundles/bloxd.io/main.js` (Changed code · before: `L30240` → after: `L30092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30092) · [Before (L30240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30240)

```diff
-             Zx.m.Ak("midFramesFallBack", xx)
+             AP.m.lg("midFramesFallBack", PP)
```

#### 2039. `bundles/bloxd.io/main.js` (Changed code · before: `L30244` → after: `L30096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30096) · [Before (L30244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30244)

```diff
-             Zx.m.Ak("viewWait", xx)
+             AP.m.lg("viewWait", PP)
```

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L30248` → after: `L30100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30100) · [Before (L30248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30248)

```diff
-             Zx.m.Ak("joinAdHoldEnded")
+             AP.m.lg("joinAdHoldEnded")
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L30258` → after: `L30110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30110) · [Before (L30258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30258)

```diff
-               this.watch = px, this.listeners = new Px.d, this.stop = null, this.label = void 0, this.fire = xx => {
+               this.watch = JP, this.listeners = new fP.e, this.stop = null, this.label = void 0, this.fire = PP => {
```

#### 2042. `bundles/bloxd.io/main.js` (Changed code · before: `L30260` → after: `L30112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30112) · [Before (L30260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30260)

```diff
-               }, this.label = `a shell ${xx} listener`
+               }, this.label = `a shell ${PP} listener`
```

#### 2043. `bundles/bloxd.io/main.js` (Changed code · before: `L30304` → after: `L30156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30156) · [Before (L30304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30304)

```diff
-         }, , , , (xx, px, gx) => {
+         }, , (PP, JP, RP) => {
```

#### 2044. `bundles/bloxd.io/main.js` (Changed code · before: `L30310` → after: `L30162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30162) · [Before (L30310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30310)

```diff
-             Jl: () => jx,
+             kz: () => VP,
```

#### 2045. `bundles/bloxd.io/main.js` (Changed code · before: `L30321-L30329` → after: `L30173-L30181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30173-L30181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30173-L30181) · [Before (L30321-L30329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30321-L30329)

```diff
-           var Zx = gx(449),
-             Px = gx(766),
-             Ux = gx(1449),
-             bx = gx(1085),
-             Fx = gx(1071),
-             fx = gx(825),
-             zx = gx(1555),
-             kx = gx(1061),
-             sx = gx(1564),
+           var AP = RP(416),
+             fP = RP(770),
+             sP = RP(1462),
+             SP = RP(1102),
+             GP = RP(1077),
+             lP = RP(832),
+             wP = RP(1559),
+             IP = RP(1070),
+             gP = RP(1563),
```

#### 2046. `bundles/bloxd.io/main.js` (Changed code · before: `L30339` → after: `L30191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30191) · [Before (L30339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30339)

```diff
-             return !(0, Zx.l)()
+             return !(0, AP.k)()
```

#### 2047. `bundles/bloxd.io/main.js` (Changed code · before: `L30344` → after: `L30196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30196) · [Before (L30344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30344)

```diff
-             return dx() && ((0, Zx.e)() || xx() < Nx)
+             return HP() && ((0, AP.f)() || PP() < yP)
```

#### 2048. `bundles/bloxd.io/main.js` (Changed code · before: `L30346-L30347` → after: `L30198-L30199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30198-L30199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30198-L30199) · [Before (L30346-L30347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30346-L30347)

```diff
-           const qx = Yx() || dx() && (0, bx.l)(),
-             hx = null === bx.o ? 10 : 50,
+           const nP = ZP() || HP() && (0, SP.j)(),
+             DP = null === SP.l ? 10 : 50,
```

#### 2049. `bundles/bloxd.io/main.js` (Changed code · before: `L30362` → after: `L30214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30214) · [Before (L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30362)

```diff
-             const gx = null !== (px = xx.toLowerCase().split("/")[1]) && void 0 !== px ? px : "";
+             const RP = null !== (JP = PP.toLowerCase().split("/")[1]) && void 0 !== JP ? JP : "";
```

#### 2050. `bundles/bloxd.io/main.js` (Changed code · before: `L30380` → after: `L30232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30232) · [Before (L30380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30380)

```diff
-                   filename: `app:///wasm/${Zx[1]}`,
+                   filename: `app:///wasm/${AP[1]}`,
```

#### 2051. `bundles/bloxd.io/main.js` (Changed code · before: `L30386` → after: `L30238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30238) · [Before (L30386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30386)

```diff
-                   filename: `app:///${xx.filename.slice(px.length).split(/[?#]/)[0]}`
+                   filename: `app:///${PP.filename.slice(JP.length).split(/[?#]/)[0]}`
```

#### 2052. `bundles/bloxd.io/main.js` (Changed code · before: `L30411-L30412` → after: `L30263-L30264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30263-L30264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30263-L30264) · [Before (L30411-L30412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30411-L30412)

```diff
-                 const xx = (null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.frames) && void 0 !== px ? px : []).find((xx => Ix.test(xx.filename)));
-                 if (xx && (0, zx.u)(xx.filename)) return null
+                 const PP = (null !== (JP = null === AP || void 0 === AP ? void 0 : AP.frames) && void 0 !== JP ? JP : []).find((PP => pP.test(PP.filename)));
+                 if (PP && (0, wP.s)(PP.filename)) return null
```

#### 2053. `bundles/bloxd.io/main.js` (Changed code · before: `L30434-L30436` → after: `L30286-L30288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30286-L30288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30286-L30288) · [Before (L30434-L30436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30434-L30436)

```diff
-               Zx && (gx.longest_script_source_url = (0, ax.r)(Zx));
-               Px && (gx.longest_script_invoker = (0, ax.j)(Px, Ux));
-               bx && (gx.longest_script_source_function_name = (0, ax.g)(bx));
+               AP && (RP.longest_script_source_url = (0, jP.w)(AP));
+               fP && (RP.longest_script_invoker = (0, jP.m)(fP, sP));
+               SP && (RP.longest_script_source_function_name = (0, jP.j)(SP));
```

#### 2054. `bundles/bloxd.io/main.js` (Changed code · before: `L30438` → after: `L30290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30290) · [Before (L30438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30438)

```diff
-               "number" === typeof Fx && Object.assign(gx, (0, sx.d)(Fx, gx));
+               "number" === typeof GP && Object.assign(RP, (0, gP.b)(GP, RP));
```

#### 2055. `bundles/bloxd.io/main.js` (Changed code · before: `L30475-L30476` → after: `L30327-L30328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30327-L30328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30327-L30328) · [Before (L30475-L30476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30475-L30476)

```diff
-             return Hx ??= gx.e(41).then((() => gx(8753))).then((xx => xx.initializeFaro({
-               url: (0, fx.isThroughDiscordProxy)() ? `https://${Ux.d.discordDomain}/jotunn/r` : wx,
+             return WP ??= RP.e(41).then((() => RP(8777))).then((PP => PP.initializeFaro({
+               url: (0, lP.isThroughDiscordProxy)() ? `https://${sP.d.discordDomain}/jotunn/r` : vP,
```

#### 2056. `bundles/bloxd.io/main.js` (Changed code · before: `L30479-L30481` → after: `L30331-L30333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30331-L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30331-L30333) · [Before (L30479-L30481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30479-L30481)

```diff
-                 version: String(Px.e),
-                 release: String(Px.e),
-                 environment: (0, Zx.e)() ? "preprod" : "prod"
+                 version: String(fP.c),
+                 release: String(fP.c),
+                 environment: (0, AP.f)() ? "preprod" : "prod"
```

#### 2057. `bundles/bloxd.io/main.js` (Changed code · before: `L30525` → after: `L30377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30377) · [Before (L30525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30525)

```diff
-                   Ux = null !== (px = (0, kx.peekVisitSessionId)()) && void 0 !== px ? px : null === Px || void 0 === Px ? void 0 : Px.id;
+                   sP = null !== (JP = (0, IP.peekVisitSessionId)()) && void 0 !== JP ? JP : null === fP || void 0 === fP ? void 0 : fP.id;
```

#### 2058. `bundles/bloxd.io/main.js` (Changed code · before: `L30550` → after: `L30402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30402) · [Before (L30550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30550)

```diff
-             qx && ((0, sx.i)(), ix((() => {}), "Failed to start web vitals logging"))
+             nP && ((0, gP.g)(), MP((() => {}), "Failed to start web vitals logging"))
```

#### 2059. `bundles/bloxd.io/main.js` (Changed code · before: `L30589` → after: `L30441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30441) · [Before (L30589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30589)

```diff
-                   ...(0, Fx.e)(),
+                   ...(0, GP.c)(),
```

#### 2060. `bundles/bloxd.io/main.js` (Changed code · before: `L30593` → after: `L30445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30445) · [Before (L30593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30593)

```diff
-                   return xx instanceof Error ? xx : new Error("string" === typeof xx ? xx : String(xx))
+                   return PP instanceof Error ? PP : new Error("string" === typeof PP ? PP : String(PP))
```

#### 2061. `bundles/bloxd.io/main.js` (Changed code · before: `L30595-L30597` → after: `L30447-L30449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30447-L30449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30447-L30449) · [Before (L30595-L30597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30595-L30597)

```diff
-                 Px = `${Zx.name}: ${Zx.message}`;
-               if ((0, zx.n)(Px)) return;
-               const Ux = `${Px}|${JSON.stringify(gx)}`,
+                 fP = `${AP.name}: ${AP.message}`;
+               if ((0, wP.m)(fP)) return;
+               const sP = `${fP}|${JSON.stringify(RP)}`,
```

#### 2062. `bundles/bloxd.io/main.js` (Changed code · before: `L30614` → after: `L30466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30466) · [Before (L30614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30614)

```diff
-         }, , , , (xx, px, gx) => {
+         }, , , (PP, JP, RP) => {
```

#### 2063. `bundles/bloxd.io/main.js` (Changed code · before: `L30616-L30617` → after: `L30468-L30470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30468-L30470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30468-L30470) · [Before (L30616-L30617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30616-L30617)

```diff
-             e: () => Zx,
-             i: () => Px,
+             d: () => AP,
+             h: () => fP,
+             l: () => wP,
```

#### 2064. `bundles/bloxd.io/main.js` (Changed code · before: `L30619-L30621` → after: `L30472-L30473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30472-L30473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30472-L30473) · [Before (L30619-L30621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30619-L30621)

```diff
-             n: () => kx,
-             q: () => fx,
-             u: () => bx
+             p: () => lP,
+             s: () => SP
```

#### 2065. `bundles/bloxd.io/main.js` (Changed code · before: `L30643` → after: `L30495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30495) · [Before (L30643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30643)

```diff
-         }, , , , , , , , , (xx, px, gx) => {
+         }, , , , (PP, JP, RP) => {
```

#### 2066. `bundles/bloxd.io/main.js` (Changed code · before: `L30645-L30647` → after: `L30497-L30499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30497-L30499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30497-L30499) · [Before (L30645-L30647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30645-L30647)

```diff
-             d: () => Ix,
-             f: () => vx,
-             i: () => lx
+             b: () => pP,
+             c: () => LP,
+             g: () => zP
```

#### 2067. `bundles/bloxd.io/main.js` (Changed code · before: `L30649-L30650` → after: `L30501-L30502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30501-L30502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30501-L30502) · [Before (L30649-L30650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30649-L30650)

```diff
-           var Zx = gx(1555);
-           const Px = [...Zx.e, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
+           var AP = RP(1559);
+           const fP = [...AP.d, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
```

#### 2068. `bundles/bloxd.io/main.js` (Changed code · before: `L30665-L30667` → after: `L30517-L30519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30517-L30519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30517-L30519) · [Before (L30665-L30667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30665-L30667)

```diff
-             const zx = `.${fx}`,
-               kx = xx => zx.includes(`.${xx}`);
-             return Px.some(kx) || Zx.i.some((xx => gx.pathname.includes(xx))) ? "ad" : Ux.some(kx) ? "portal" : bx.some(kx) ? "analytics" : "other"
+             const wP = `.${lP}`,
+               IP = PP => wP.includes(`.${PP}`);
+             return fP.some(IP) || AP.h.some((PP => RP.pathname.includes(PP))) ? "ad" : sP.some(IP) ? "portal" : SP.some(IP) ? "analytics" : "other"
```

#### 2069. `bundles/bloxd.io/main.js` (Changed code · before: `L30671` → after: `L30523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30523) · [Before (L30671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30671)

```diff
-             return "finished" === xx ? xx : px.responseEnd <= gx ? "finished" : "started"
+             return "finished" === PP ? PP : JP.responseEnd <= RP ? "finished" : "started"
```

#### 2070. `bundles/bloxd.io/main.js` (Changed code · before: `L30678-L30679` → after: `L30530-L30531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30530-L30531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30530-L30531) · [Before (L30678-L30679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30678-L30679)

```diff
-             const Px = null !== (gx = xx.split(">").pop()) && void 0 !== gx ? gx : "",
-               Ux = Px.startsWith("#") ? "" : null !== (Zx = Px.split(".")[0]) && void 0 !== Zx ? Zx : "";
+             const fP = null !== (RP = PP.split(">").pop()) && void 0 !== RP ? RP : "",
+               sP = fP.startsWith("#") ? "" : null !== (AP = fP.split(".")[0]) && void 0 !== AP ? AP : "";
```

#### 2071. `bundles/bloxd.io/main.js` (Changed code · before: `L30707` → after: `L30559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30559) · [Before (L30707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30707)

```diff
-               const Px = null !== (gx = null === (Zx = performance.getEntriesByType("navigation")[0]) || void 0 === Zx ? void 0 : Zx.activationStart) && void 0 !== gx ? gx : 0,
+               const fP = null !== (RP = null === (AP = performance.getEntriesByType("navigation")[0]) || void 0 === AP ? void 0 : AP.activationStart) && void 0 !== RP ? RP : 0,
```

#### 2072. `bundles/bloxd.io/main.js` (Changed code · before: `L30746` → after: `L30598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30598) · [Before (L30746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30746)

```diff
-         }, , , , , , , (xx, px, gx) => {
+         }, , , , , , , , (PP, JP, RP) => {
```

#### 2073. `bundles/bloxd.io/main.js` (Changed code · before: `L30752-L30754` → after: `L30603-L30606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30603-L30606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30603-L30606) · [Before (L30752-L30754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30752-L30754)

```diff
-             n: () => bx,
-             q: () => Ux,
-             r: () => Fx
+             m: () => lP,
+             p: () => SP,
+             t: () => sP,
+             w: () => GP
```

#### 2074. `bundles/bloxd.io/main.js` (Changed code · before: `L30781` → after: `L30633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30633) · [Before (L30781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30781)

```diff
-             return "data:" === px.protocol ? "data:" : "blob:" === px.protocol ? `blob:${px.origin}` : `${px.protocol}//${px.host}${px.pathname}`.slice(0, gx)
+             return "data:" === JP.protocol ? "data:" : "blob:" === JP.protocol ? `blob:${JP.origin}` : `${JP.protocol}//${JP.host}${JP.pathname}`.slice(0, RP)
```

#### 2075. `bundles/bloxd.io/main.js` (Changed code · before: `L30786` → after: `L30638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30638) · [Before (L30786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30786)

```diff
-             return "classic-script" === px || "module-script" === px ? Fx(xx, gx) : xx.replace(/(\[src=)(.*)(\][^\]]*)$/, ((xx, px, gx, Zx) => `${px}${function(xx){let px;try{px=new URL(xx)}catch{return""}return""===px.host?"":`
+             return "classic-script" === JP || "module-script" === JP ? GP(PP, RP) : PP.replace(/(\[src=)(.*)(\][^\]]*)$/, ((PP, JP, RP, AP) => `${JP}${function(PP){let JP;try{JP=new URL(PP)}catch{return""}return""===JP.host?"":`
```

#### 2076. `bundles/bloxd.io/main.js` (Changed code · before: `L30789` → after: `L30641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/main.js#L30641) · [Before (L30789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/main.js#L30789)

```diff
-                   } //${px.host}`}(gx)}${Zx}`)).slice(0,gx)}function zx(xx){return xx.slice(0,Px)}class kx{constructor(xx,px){this.client=xx,this.send=px,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(xx){this.windowLo … [truncated]
+                   } //${JP.host}`}(RP)}${AP}`)).slice(0,RP)}function wP(PP){return PP.slice(0,fP)}class IP{constructor(PP,JP){this.client=PP,this.send=JP,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(PP){this.windowLo … [truncated]
```
