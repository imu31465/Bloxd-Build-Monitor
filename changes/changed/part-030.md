# Changed — Bundle Modifications Report (Part 030 / 145)

- **Updated at**: `2026-12-18T04:27 JST`
- **Part**: `30 / 145` (**426** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (kq0h7.48001e13 → a7xjci.ad8fa6df · continued)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (1829 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1319. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L14914-L14949` → after: `L15105-L15111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15105-L15111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15105-L15111) · [Before (L14914-L14949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L14914-L14949)

```diff
- 
-             function aO(...DO) {
-               function MO(...OO) {
-                 for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = '^28)x?"<@AFs:Bu0MW5~KVS[eoQ9ZNrqyJTYCtf+]mGl1{I*%#jUhL3z=>$H`b6w;gR}iXa&(d!kvD|P.O_,cnE4/7p', OO[LP[52]] = "" + (OO[LP[1]] || ""), OO[LP[68]] = OO[LP[52]].length, OO[LP[45]] = [], OO[-LP[69]] = LP[1], OO[LP[70]] = LP[1], OO … [truncated]
-                   if (OO[LP[6]] = OO[LP[2]].indexOf(OO[LP[52]][OO[-LP[68]]]), OO[LP[6]] !== -LP[2])
-                     if (OO[LP[44]] < LP[1]) OO[LP[44]] = OO[LP[6]];
-                     else {
-                       PP(OO[LP[44]] += OO[LP[6]] * LP[33], OO[-LP[69]] |= OO[LP[44]] << OO[LP[70]], OO[LP[70]] += (OO[LP[44]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
-                       do {
-                         PP(OO[LP[45]].push(OO[-LP[69]] & LP[12]), OO[-LP[69]] >>= LP[11], OO[LP[70]] -= LP[11])
-                       } while (OO[LP[70]] > LP[7]);
-                       OO[LP[44]] = -LP[2]
-                     } return OO[LP[44]] > -LP[2] && OO[LP[45]].push((OO[-LP[69]] | OO[LP[44]] << OO[LP[70]]) & LP[12]), zP(OO[LP[45]])
-               }
- 
-               function TO(...OO) {
- ... (20 more removed lines; see GitHub link above)
+             static decode(...UU) {
+               UU[aW[12]] = aW[2];
+               const jU = UU[aW[1]].toString();
+               UU[aW[5]] = "";
+               for (let eU = aW[1]; eU < jU.length; eU += aW[0]) {
+                 let nU = Number(jU.substr(eU, aW[0]));
+                 nU <= aW[66] ? (UU[aW[5]] += String.fromCharCode(Number(jU.substr(eU, aW[4]))), eU++) : UU[aW[5]] += String.fromCharCode(nU)
```

#### 1320. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L14951-L14952` → after: `L15113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15113) · [Before (L14951-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L14951-L14952)

```diff
-               if (PP(DO[LP[74]] = OO[LP[45]][OO[-LP[73]]] & LP[12], OO[-LP[73]]++), (DO[LP[74]] & LP[75]) == LP[64]) return DO[LP[74]] & LP[25];
-               throw Error(TO(LP[60]))
+               return UU[aW[5]]
```

#### 1321. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L14955-L15007` → after: `L15118-L15119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15118-L15119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15118-L15119) · [Before (L14955-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L14955-L15007)

```diff
-             function QO(...DO) {
-               function MO(...OO) {
-                 for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = '&UgdXEs+^HJqOK{Rh)|ub~%:Tjze`k#8/pv!i95_m47PrG,fS6Y}*l3w"o$MN]LnDVcWA.a(t0yQ<2F?xBCI;Z@1=[>', OO[-LP[61]] = "" + (OO[LP[1]] || ""), OO[LP[50]] = OO[-LP[61]].length, OO[-LP[78]] = [], OO[-LP[77]] = LP[1], OO[LP[35]] = LP[1], … [truncated]
-                   if (OO[LP[6]] = OO[LP[5]].indexOf(OO[-LP[61]][OO[LP[3]]]), OO[LP[6]] !== -LP[2])
-                     if (OO[-LP[76]] < LP[1]) OO[-LP[76]] = OO[LP[6]];
-                     else {
-                       PP(OO[-LP[76]] += OO[LP[6]] * LP[33], OO[-LP[77]] |= OO[-LP[76]] << OO[LP[35]], OO[LP[35]] += (OO[-LP[76]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
-                       do {
-                         PP(OO[-LP[78]].push(OO[-LP[77]] & LP[12]), OO[-LP[77]] >>= LP[11], OO[LP[35]] -= LP[11])
-                       } while (OO[LP[35]] > LP[7]);
-                       OO[-LP[76]] = -LP[2]
-                     } return OO[-LP[76]] > -LP[2] && OO[-LP[78]].push((OO[-LP[77]] | OO[-LP[76]] << OO[LP[35]]) & LP[12]), zP(OO[-LP[78]])
-               }
- 
-               function TO(...OO) {
-                 return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = MO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
- ... (37 more removed lines; see GitHub link above)
+         function WU(...jU) {
+           var eU;
```

#### 1322. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15009-L15010` → after: `L15121-L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15121-L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15121-L15166) · [Before (L15009-L15010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15009-L15010)

```diff
-                   function kO(...OO) {
-                     return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = uO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
+           function FU(...UU) {
+             return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
+               for (RW(UU[aW[12]] = aW[2], UU[aW[69]] = '[DaWjOKL!k=`$dVQ&G@P67JtxiXyU83{<g|}pC4*zrEH?RqBI1Fwco;vf)u+l5esm(.bNh%~A^_n:YTM>9#/,0]Z"S2', UU[aW[61]] = "" + (UU[aW[1]] || ""), UU[aW[67]] = UU[aW[61]].length, UU[aW[20]] = [], UU[aW[70]] = aW[1], UU[aW[9]] = aW[1], UU[aW … [truncated]
+                 if (UU[-aW[39]] = UU[aW[69]].indexOf(UU[aW[61]][UU[aW[68]]]), UU[-aW[39]] !== -aW[2])
+                   if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[-aW[39]];
+                   else {
+                     RW(UU[aW[31]] += UU[-aW[39]] * aW[32], UU[aW[70]] |= UU[aW[31]] << UU[aW[9]], UU[aW[9]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
+                     do {
+                       RW(UU[aW[20]].push(UU[aW[70]] & aW[11]), UU[aW[70]] >>= aW[3], UU[aW[9]] -= aW[3])
+                     } while (UU[aW[9]] > aW[7]);
+                     UU[aW[31]] = -aW[2]
+                   } return UU[aW[31]] > -aW[2] && UU[aW[20]].push((UU[aW[70]] | UU[aW[31]] << UU[aW[9]]) & aW[11]), fW(UU[aW[20]])
+             }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
+           }
+           if (jU[aW[12]] = aW[1], FU(aW[88]) in tW && function(...UU) {
+               var jU;
+ ... (30 more added lines; see GitHub link above)
```

#### 1323. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15012-L15013` → after: `L15168-L15169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15168-L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15168-L15169) · [Before (L15012-L15013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15012-L15013)

```diff
-                   throw Error(kO(102))
-                 }
+                   return pU > -aW[2] && nU.push((FU | pU << OU) & aW[11]), fW(nU)
+                 }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
```

#### 1324. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15015-L15016` → after: `L15171-L15172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15171-L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15171-L15172) · [Before (L15015-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15015-L15016)

```diff
-               if ((DO[LP[45]] & LP[87]) == LP[82]) {
-                 if (PP(DO[LP[33]] = aO(), DO[-LP[88]] = aO(), DO[-LP[66]] = (DO[LP[45]] & LP[43]) << LP[28] | DO[LP[33]] << LP[26] | DO[-LP[88]]), DO[-LP[66]] >= 2048) return HO(DO[-LP[66]]), DO[-LP[66]];
+               UU[aW[12]] = aW[1];
+               const eU = require("path"),
```

#### 1325. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15018-L15044` → after: `L15174-L15185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15174-L15185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15174-L15185) · [Before (L15018-L15044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15018-L15044)

```diff
-                   function QO(...OO) {
-                     for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = 'Lv=u>Q9Xk5%<aV^{}R+qe?Uzi"2Hw#]l&Ir$|xKm`PhBA(sSf3j_M!y68bpWE@4TZ0~c1Jg)7Yd/,.CDN*:On;[FGto', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[50]] = OO[LP[0]].length, OO[LP[18]] = [], OO[LP[90]] = LP[1], OO[LP[35]] = LP[1], O … [truncated]
-                       if (OO[LP[72]] = OO[LP[2]].indexOf(OO[LP[0]][OO[LP[3]]]), OO[LP[72]] !== -LP[2])
-                         if (OO[LP[89]] < LP[1]) OO[LP[89]] = OO[LP[72]];
-                         else {
-                           PP(OO[LP[89]] += OO[LP[72]] * LP[33], OO[LP[90]] |= OO[LP[89]] << OO[LP[35]], OO[LP[35]] += (OO[LP[89]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
-                           do {
-                             PP(OO[LP[18]].push(OO[LP[90]] & LP[12]), OO[LP[90]] >>= LP[11], OO[LP[35]] -= LP[11])
-                           } while (OO[LP[35]] > LP[7]);
-                           OO[LP[89]] = -LP[2]
-                         } return OO[LP[89]] > -LP[2] && OO[LP[18]].push((OO[LP[90]] | OO[LP[89]] << OO[LP[35]]) & LP[12]), zP(OO[LP[18]])
-                   }
- 
-                   function LO(...OO) {
-                     return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = QO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
-                   }
- ... (11 more removed lines; see GitHub link above)
+                   version: nU
+                 } = require("../../package"),
+                 {
+                   version: FU
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+                   version: OU
+                 } = require("@redacted/components/package"),
+                 {
+                   sdkVersion: pU
+                 } = require("@redacted/enterprise-plugin");
+               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), eU.resolve(__dirname, jU(aW[73]) + jU(129) + aW[74])
```

#### 1326. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15046-L15063` → after: `L15187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15187) · [Before (L15046-L15063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15046-L15063)

```diff
-             OO[LP[13]] = LP[2], OO[-LP[49]] = String.fromCharCode, PP(OO[LP[45]] = LP[20], OO[LP[14]] = LP[20], OO[-LP[73]] = LP[20]), PP(OO[LP[1]].version = MO(105), OO[LP[1]].encode = kO, OO[LP[1]].decode = LO)
-           }(typeof exports === MO(106) + MO(107) ? this.utf8 = {} : exports)
-       }();
-       const MO = function(OO) {
-           var DO;
-           return {
-             meta: {
-               ...OO.meta,
-               formatVersion: 9,
-               variation: null !== (DO = OO.meta.variation) && void 0 !== DO ? DO : null
-             },
-             initialChunks: OO.initialChunks.map((OO => ({
-               chunkPos: OO.chunkPos,
-               rle: eE(OO.rle),
-               sharedBlockData: WE("sharedBlockData", OO.sharedBlockData)
-             }))),
- ... (2 more removed lines; see GitHub link above)
+             FU(aW[72]) + "U" in tW && OU(), DW(eU, jU[aW[22]])
```

#### 1327. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15065-L15068` → after: `L15189-L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15189-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15189-L15193) · [Before (L15065-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15065-L15068)

```diff
-         }(OO[LP[1]]),
-         TO = Bz(9);
-       OO[LP[2]] = LP[20];
-       try {
+           return eU
+         }
+         lU(125) + "t" in tW && JU(), KU = JW[UU] || (JW[UU] = WU())
+       } else KU = TU[UU]();
+       if (eU === OU(130) + OU(131)) {
```

#### 1328. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15070-L15072` → after: `L15195-L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15195-L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15195-L15197) · [Before (L15070-L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15070-L15072)

```diff
-           for (PP(OO[LP[13]] = LP[2], OO[LP[5]] = 'GFrKaOj;IuC2|Nqig1/JWM[f^kQv5%]#$*@{D!~=Tts9BwP8LoRzA+S_,bypUhxZ:d7e0X3?)"m(.>Yc}4<HV6nl&E`', OO[-LP[92]] = "" + (OO[LP[1]] || ""), OO[-LP[94]] = OO[-LP[92]].length, OO[LP[97]] = [], OO[LP[17]] = LP[1], OO[-LP[96]] = LP[1], OO[LP … [truncated]
-             if (OO[-LP[95]] = OO[LP[5]].indexOf(OO[-LP[92]][OO[LP[93]]]), OO[-LP[95]] !== -LP[2])
-               if (OO[LP[44]] < LP[1]) OO[LP[44]] = OO[-LP[95]];
+           for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'hy+1!2NJ7>aXp]69MCr_LHA%Z~etO,Fl&js*E3BwR8Dc[bk@UQoT/=:SqY<Pf4K|iGg?n(I^u;V{"mW.z5}v$x#)0`d', UU[aW[22]] = "" + (UU[aW[1]] || ""), UU[aW[4]] = UU[aW[22]].length, UU[aW[20]] = [], UU[aW[33]] = aW[1], UU[aW[76]] = aW[1], UU[aW[31]] … [truncated]
+             if (UU[aW[6]] = UU[aW[2]].indexOf(UU[aW[22]][UU[-aW[75]]]), UU[aW[6]] !== -aW[2])
+               if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[aW[6]];
```

#### 1329. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15074` → after: `L15199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15199) · [Before (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15074)

```diff
-                 PP(OO[LP[44]] += OO[-LP[95]] * LP[33], OO[LP[17]] |= OO[LP[44]] << OO[-LP[96]], OO[-LP[96]] += (OO[LP[44]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
+                 RW(UU[aW[31]] += UU[aW[6]] * aW[32], UU[aW[33]] |= UU[aW[31]] << UU[aW[76]], UU[aW[76]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
```

#### 1330. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15076-L15083` → after: `L15201-L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15201-L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15201-L15204) · [Before (L15076-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15076-L15083)

```diff
-                   PP(OO[LP[97]].push(OO[LP[17]] & LP[12]), OO[LP[17]] >>= LP[11], OO[-LP[96]] -= LP[11])
-                 } while (OO[-LP[96]] > LP[7]);
-                 OO[LP[44]] = -LP[2]
-               } return OO[LP[44]] > -LP[2] && OO[LP[97]].push((OO[LP[17]] | OO[LP[44]] << OO[-LP[96]]) & LP[12]), zP(OO[LP[97]])
-         }
- 
-         function kO(...OO) {
-           return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = uO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
+                   RW(UU[aW[20]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[aW[76]] -= aW[3])
+                 } while (UU[aW[76]] > aW[7]);
+                 UU[aW[31]] = -aW[2]
+               } return UU[aW[31]] > -aW[2] && UU[aW[20]].push((UU[aW[33]] | UU[aW[31]] << UU[aW[76]]) & aW[11]), fW(UU[aW[20]])
```

#### 1331. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15087` → after: `L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15208) · [Before (L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15087)

```diff
-           OO[LP[13]] = LP[1]
+           return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = aU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
```

#### 1332. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15089-L15101` → after: `L15210-L15211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15210-L15211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15210-L15211) · [Before (L15089-L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15089-L15101)

```diff
-         kO(108) in EP && aO(), OO[LP[2]] = TO[kO(LP[81])](MO)
-       } catch (IO) {
-         function QO(...OO) {
-           for (PP(OO[LP[13]] = LP[2], OO[-LP[99]] = '/=!CuI9ONo8<yq~3RvctHjh:w2,Kp{Y%*d?7[@>b`(QBf1#)"5Li4MZT.0|+k$A^JPz6DgVWXr_}nseSxU&lE]GmF;a', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[0]].length, OO[LP[18]] = [], OO[LP[102]] = LP[1], OO[LP[35]] = LP[1], OO[LP[10 … [truncated]
-             if (OO[-LP[100]] = OO[-LP[99]].indexOf(OO[LP[0]][OO[LP[3]]]), OO[-LP[100]] !== -LP[2])
-               if (OO[LP[101]] < LP[1]) OO[LP[101]] = OO[-LP[100]];
-               else {
-                 PP(OO[LP[101]] += OO[-LP[100]] * LP[33], OO[LP[102]] |= OO[LP[101]] << OO[LP[35]], OO[LP[35]] += (OO[LP[101]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
-                 do {
-                   PP(OO[LP[18]].push(OO[LP[102]] & LP[12]), OO[LP[102]] >>= LP[11], OO[LP[35]] -= LP[11])
-                 } while (OO[LP[35]] > LP[7]);
-                 OO[LP[101]] = -LP[2]
-               } return OO[LP[101]] > -LP[2] && OO[LP[18]].push((OO[LP[102]] | OO[LP[101]] << OO[LP[35]]) & LP[12]), zP(OO[LP[18]])
+         return {
+           [OU(aW[56]) + zU(133)]: KU
```

#### 1333. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15103-L15105` → after: `L15213-L15235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15213-L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15213-L15235) · [Before (L15103-L15105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15103-L15105)

```diff
- 
-         function LO(...OO) {
-           return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = QO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
+       }
+       return OU(aW[59]) + "9" in tW && (module.exports = async (UU = () => {
+         throw new Error(function(...UU) {
+           if (UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17]) return OW[UU[aW[1]]] = function(...UU) {
+             for (RW(UU[aW[12]] = aW[2], UU[aW[5]] = '1x_20|w5`69y%$*^z="[.{3H<uh7/:&)v,anUYtIjqCZXclPfeAKmLpTQNRoiOk~4]Frs!W(}Sdg#8b+D@;>?MEBVJG', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[30]] = UU[aW[0]].length, UU[aW[77]] = [], UU[aW[8]] = aW[1], UU[aW[24]] = aW[1], UU[aW[31]] … [truncated]
+               if (UU[aW[45]] = UU[aW[5]].indexOf(UU[aW[0]][UU[aW[68]]]), UU[aW[45]] !== -aW[2])
+                 if (UU[aW[31]] < aW[1]) UU[aW[31]] = UU[aW[45]];
+                 else {
+                   RW(UU[aW[31]] += UU[aW[45]] * aW[32], UU[aW[8]] |= UU[aW[31]] << UU[aW[24]], UU[aW[24]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
+                   do {
+                     RW(UU[aW[77]].push(UU[aW[8]] & aW[11]), UU[aW[8]] >>= aW[3], UU[aW[24]] -= aW[3])
+                   } while (UU[aW[24]] > aW[7]);
+                   UU[aW[31]] = -aW[2]
+                 } UU[aW[31]] > -aW[2] && UU[aW[77]].push((UU[aW[8]] | UU[aW[31]] << UU[aW[24]]) & aW[11]);
+             return fW(UU[aW[77]])
+           }(pW[UU[aW[1]]]);
+ ... (7 more added lines; see GitHub link above)
```

#### 1334. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15107-L15120` → after: `L15237-L15242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15237-L15242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15237-L15242) · [Before (L15107-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15107-L15120)

```diff
-         throw PP(console[DO(LP[93])](MO), TO[DO(111)](MO, {
-           [LO(112) + LO(113)]: (...OO) => (LO(114) + "9" in EP && function(...OO) {
-             PP(OO[LP[13]] = LP[1], OO[LP[5]] = function(...OO) {
-               for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = OO[LP[1]].length, OO[LP[0]] = [], OO[LP[14]] = LP[1]), OO[LP[18]] = LP[1]; OO[LP[18]] < OO[LP[2]]; OO[LP[18]]++) OO[LP[0]].push(OO[LP[18]] !== LP[1] && OO[LP[1]][OO[LP[18]]] > OO[LP[1]][OO[LP[18]] - LP[2]] ? OO[LP[0]][OO[LP[18 … [truncated]
-               for (OO[-LP[92]] = OO[LP[2]] - LP[2]; OO[-LP[92]] >= LP[1]; OO[-LP[92]]--) OO[-LP[92]] !== OO[LP[2]] - LP[2] && OO[LP[1]][OO[-LP[92]]] > OO[LP[1]][OO[-LP[92]] + LP[2]] && (OO[LP[0]][OO[-LP[92]]] = Math.max(OO[LP[0]][OO[-LP[92]]], OO[LP[0]][OO[-LP[92]] + LP[2]] + LP[ … [truncated]
-               return OO[LP[14]]
-             }, console.log(OO[LP[5]]))
-           }(), function([OO, DO, MO], TO, SO, HO) {
-             HO || (HO = function(...OO) {
-               return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = SO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
-             }), SO || (SO = function(...OO) {
-               for (PP(OO[LP[13]] = LP[2], OO[LP[2]] = 'khDCGUtIf0vJ.F/7q3$BS9|}j{H4MWP`x>rpynN;5dowu,Ae)QER%V2Lb#g[mTailc1KZ^6:Xs@"]O!+z(<Y*&=_8?~', OO[LP[0]] = "" + (OO[LP[1]] || ""), OO[LP[14]] = OO[LP[0]].length, OO[LP[18]] = [], OO[LP[34]] = LP[1], OO[LP[35]] = LP[1], OO[-LP[ … [truncated]
-                 if (OO[-LP[31]] = OO[LP[2]].indexOf(OO[LP[0]][OO[LP[3]]]), OO[-LP[31]] !== -LP[2])
-                   if (OO[-LP[32]] < LP[1]) OO[-LP[32]] = OO[-LP[31]];
+         return await (async () => {
+           function jU(...UU) {
+             return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
+               for (RW(UU[aW[12]] = aW[2], UU[aW[79]] = 'L!t8?>WShu(MZoxnV}sbP)<=Y/IU.9]AQK7p^kg@d5*B$&,vNw%r1mlFCXRT2i+J[6Of0E3;y{H|#_G~azqDe`j4:"c', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[82]] = UU[aW[0]].length, UU[aW[19]] = [], UU[aW[33]] = aW[1], UU[aW[80]] = aW[1], UU[aW[ … [truncated]
+                 if (UU[-aW[83]] = UU[aW[79]].indexOf(UU[aW[0]][UU[-aW[81]]]), UU[-aW[83]] !== -aW[2])
+                   if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[-aW[83]];
```

#### 1335. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15122` → after: `L15244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15244) · [Before (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15122)

```diff
-                     PP(OO[-LP[32]] += OO[-LP[31]] * LP[33], OO[LP[34]] |= OO[-LP[32]] << OO[LP[35]], OO[LP[35]] += (OO[-LP[32]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
+                     RW(UU[aW[7]] += UU[-aW[83]] * aW[32], UU[aW[33]] |= UU[aW[7]] << UU[aW[80]], UU[aW[80]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
```

#### 1336. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15124-L15142` → after: `L15246-L15334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15246-L15334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15246-L15334) · [Before (L15124-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15124-L15142)

```diff
-                       PP(OO[LP[18]].push(OO[LP[34]] & LP[12]), OO[LP[34]] >>= LP[11], OO[LP[35]] -= LP[11])
-                     } while (OO[LP[35]] > LP[7]);
-                     OO[-LP[32]] = -LP[2]
-                   } return OO[-LP[32]] > -LP[2] && OO[LP[18]].push((OO[LP[34]] | OO[-LP[32]] << OO[LP[35]]) & LP[12]), zP(OO[LP[18]])
-             }), console[gP(85)]("" + OO[HO(LP[41])](".") + (HO(87) + HO(LP[37])) + MO[HO(LP[42]) + "me"] + HO(90) + DO)
-           }(OO))
-         })), IO
-       }
-       const SO = tz(9, OO[LP[2]]),
-         HO = Fg[LP[103]][DO(115)](LP[18]);
-       return HO[DO(116) + DO(117) + LP[104]](9), Fg[LP[103]].concat([HO, SO])
-     }, DP = (...OO) => {
-       OO[LP[13]] = LP[2];
-       const DO = LE(OO[LP[1]]);
-       if (DO[gP(118) + function(...OO) {
-           return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = function(...OO) {
- ... (3 more removed lines; see GitHub link above)
+                       RW(UU[aW[19]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[aW[80]] -= aW[3])
+                     } while (UU[aW[80]] > aW[7]);
+                     UU[aW[7]] = -aW[2]
+                   } UU[aW[7]] > -aW[2] && UU[aW[19]].push((UU[aW[33]] | UU[aW[7]] << UU[aW[80]]) & aW[11]);
+               return fW(UU[aW[19]])
+             }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
+           }
+           return void 0 === await UU() ? jU(139) + aW[98] : ""
+         })(), aW[62]
+       }), KU
+     }
+ 
+     function DW(...UU) {
+       UU[aW[12]] = aW[1], zW(140) in tW && function(...UU) {
+         RW(UU[aW[12]] = aW[1], UU[aW[22]] = function(...jU) {
+           return RW(jU[aW[12]] = aW[2], jU[aW[5]] = []), (jU[aW[1]] === aW[2] || jU[aW[1]] >= aW[20]) && UU[aW[30]](jU[aW[5]], [], jU[aW[1]], aW[1]), jU[aW[5]]
+ ... (73 more added lines; see GitHub link above)
```

#### 1337. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15144` → after: `L15336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15336) · [Before (L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15144)

```diff
-                   PP(OO[LP[105]] += OO[LP[72]] * LP[33], OO[LP[34]] |= OO[LP[105]] << OO[LP[35]], OO[LP[35]] += (OO[LP[105]] & LP[36]) > LP[37] ? LP[38] : LP[39]);
+                   RW(UU[aW[31]] += UU[-aW[67]] * aW[32], UU[aW[33]] |= UU[aW[31]] << UU[-aW[95]], UU[-aW[95]] += (UU[aW[31]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
```

#### 1338. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15146-L15149` → after: `L15338-L15341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15338-L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15338-L15341) · [Before (L15146-L15149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15146-L15149)

```diff
-                     PP(OO[LP[45]].push(OO[LP[34]] & LP[12]), OO[LP[34]] >>= LP[11], OO[LP[35]] -= LP[11])
-                   } while (OO[LP[35]] > LP[7]);
-                   OO[LP[105]] = -LP[2]
-                 } return OO[LP[105]] > -LP[2] && OO[LP[45]].push((OO[LP[34]] | OO[LP[105]] << OO[LP[35]]) & LP[12]), zP(OO[LP[45]])
+                     RW(UU[aW[20]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[-aW[95]] -= aW[3])
+                   } while (UU[-aW[95]] > aW[7]);
+                   UU[aW[31]] = -aW[2]
+                 } return UU[aW[31]] > -aW[2] && UU[aW[20]].push((UU[aW[33]] | UU[aW[31]] << UU[-aW[95]]) & aW[11]), fW(UU[aW[20]])
```

#### 1339. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15165-L15167` → after: `L15387-L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15387-L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15387-L15411) · [Before (L15165-L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15165-L15167)

```diff
-         function TO(...OO) {
-           return OO[LP[13]] = LP[2], typeof MP[OO[LP[1]]] === LP[19] ? MP[OO[LP[1]]] = MO(TP[OO[LP[1]]]) : MP[OO[LP[1]]]
-         }
+           function KU(...UU) {
+             return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = pU(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
+           }
+ 
+           function TU(...UU) {
+             RW(UU[aW[12]] = aW[1], UU[-aW[0]] = function(...UU) {
+               for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = UU[aW[1]].length, UU[aW[0]] = [], UU[aW[30]] = aW[1]), UU[aW[20]] = aW[1]; UU[aW[20]] < UU[aW[2]]; UU[aW[20]]++) UU[aW[0]].push(UU[aW[20]] !== aW[1] && UU[aW[1]][UU[aW[20]]] > UU[aW[1]][UU[aW[20]] - aW[2]] ? UU[aW[0]][UU[aW[20 … [truncated]
+               for (UU[aW[33]] = UU[aW[2]] - aW[2]; UU[aW[33]] >= aW[1]; UU[aW[33]]--) UU[aW[33]] !== UU[aW[2]] - aW[2] && UU[aW[1]][UU[aW[33]]] > UU[aW[1]][UU[aW[33]] + aW[2]] && (UU[aW[0]][UU[aW[33]]] = Math.max(UU[aW[0]][UU[aW[33]]], UU[aW[0]][UU[aW[33]] + aW[2]] + aW[2])), UU[ … [truncated]
+               return UU[aW[30]]
+             }, console.log(UU[-aW[0]]))
+           }
+           jU(148) + aW[19] in tW && TU(), UU[aW[102]] = nU[KU(aW[95])](eU)
+         } catch (zW) {
+           function qU(...UU) {
+             for (RW(UU[aW[12]] = aW[2], UU[aW[5]] = '7MQjcfNqmPlYLIAJEG#T?6r0<[zaZ~5(:Oy*3=i$xV@/!^wvB"W)X_;,p}81F2%d{HnUg4tkR`C&boD9K.hu>s|e+S]', UU[aW[22]] = "" + (UU[aW[1]] || ""), UU[-aW[53]] = UU[aW[22]].length, UU[aW[19]] = [], UU[aW[8]] = aW[1], UU[aW[9]] = aW[1], UU[aW[7] … [truncated]
+               if (UU[aW[45]] = UU[aW[5]].indexOf(UU[aW[22]][UU[aW[3]]]), UU[aW[45]] !== -aW[2])
+ ... (9 more added lines; see GitHub link above)
```

#### 1340. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15170-L15174` → after: `L15460-L15471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15460-L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15460-L15471) · [Before (L15170-L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15170-L15174)

```diff
-           PP(OO[LP[13]] = LP[1], OO[LP[5]] = function(DO, MO, TO) {
-             return TO.length !== DO.length + MO.length ? LP[91] : OO[LP[2]](DO, MO, TO, LP[1], LP[1], LP[1], {})
-           }, OO[LP[2]] = function(...DO) {
-             return PP(DO[LP[13]] = LP[7], DO[LP[108]] = LP[91]), DO[LP[17]] >= DO[LP[52]].length || (DO[LP[26]]["" + DO[LP[50]] + DO[LP[18]] + DO[LP[17]]] !== LP[20] ? DO[LP[26]]["" + DO[LP[50]] + DO[LP[18]] + DO[LP[17]]] : (DO[LP[52]][DO[LP[17]]] === DO[LP[1]][DO[LP[50]]] && DO[ … [truncated]
-           }, console.log(OO[LP[5]]))
+           return UU[aW[12]] = aW[2], typeof OW[UU[aW[1]]] === aW[17] ? OW[UU[aW[1]]] = function(...UU) {
+             for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'CBtdET3xo@]PNglKwZp9v0,?GfhnsIQO!=%|`&[$1{:y}8u*.6z2/^_7;qaecHAmV4MX(jSr)Lk<i5UJ#WD>~bFR"+Y', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[95]] = UU[aW[0]].length, UU[aW[20]] = [], UU[aW[33]] = aW[1], UU[aW[24]] = aW[1], UU[aW[7]] … [truncated]
+               if (UU[-aW[106]] = UU[aW[2]].indexOf(UU[aW[0]][UU[aW[68]]]), UU[-aW[106]] !== -aW[2])
+                 if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[-aW[106]];
+                 else {
+                   RW(UU[aW[7]] += UU[-aW[106]] * aW[32], UU[aW[33]] |= UU[aW[7]] << UU[aW[24]], UU[aW[24]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
+                   do {
+                     RW(UU[aW[20]].push(UU[aW[33]] & aW[11]), UU[aW[33]] >>= aW[3], UU[aW[24]] -= aW[3])
+                   } while (UU[aW[24]] > aW[7]);
+                   UU[aW[7]] = -aW[2]
+                 } return UU[aW[7]] > -aW[2] && UU[aW[20]].push((UU[aW[33]] | UU[aW[7]] << UU[aW[24]]) & aW[11]), fW(UU[aW[20]])
+           }(pW[UU[aW[1]]]) : OW[UU[aW[1]]]
```

#### 1341. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15176-L15177` → after: `L15473-L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15473-L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15473-L15492) · [Before (L15176-L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15176-L15177)

```diff
-         return TO(120) + "L" in EP && SO(),
-           function(OO) {
+         UU[aW[12]] = aW[2];
+         const eU = WJ(UU[aW[1]]);
+         if (eU[jU(165) + jU(166)]) {
+           function nU(...UU) {
+             for (RW(UU[aW[12]] = aW[2], UU[aW[2]] = 'IgBlNqCKdLcbaPOFVUWfTteQhAEJnsikwoXM8p.HvS!mj%G5ZyRrY_u=z+~|02{)3(]?*#"};@6>4$`9/[^:7,x&1D<', UU[aW[0]] = "" + (UU[aW[1]] || ""), UU[aW[4]] = UU[aW[0]].length, UU[aW[20]] = [], UU[-aW[108]] = aW[1], UU[aW[9]] = aW[1], UU[aW[7]] … [truncated]
+               if (UU[aW[107]] = UU[aW[2]].indexOf(UU[aW[0]][UU[aW[3]]]), UU[aW[107]] !== -aW[2])
+                 if (UU[aW[7]] < aW[1]) UU[aW[7]] = UU[aW[107]];
+                 else {
+                   RW(UU[aW[7]] += UU[aW[107]] * aW[32], UU[-aW[108]] |= UU[aW[7]] << UU[aW[9]], UU[aW[9]] += (UU[aW[7]] & aW[35]) > aW[36] ? aW[37] : aW[38]);
+                   do {
+                     RW(UU[aW[20]].push(UU[-aW[108]] & aW[11]), UU[-aW[108]] >>= aW[3], UU[aW[9]] -= aW[3])
+                   } while (UU[aW[9]] > aW[7]);
+                   UU[aW[7]] = -aW[2]
+                 } return UU[aW[7]] > -aW[2] && UU[aW[20]].push((UU[-aW[108]] | UU[aW[7]] << UU[aW[9]]) & aW[11]), fW(UU[aW[20]])
+           }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 1342. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15180` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15495) · [Before (L15180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15180)

```diff
-             if (!(0, QE.h)(IO)) throw new Error(`Unsupported recording format version: ${IO}`);
+             if (!(0, JJ.i)(pU)) throw new Error(`Unsupported recording format version: ${pU}`);
```

#### 1343. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15187` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15502) · [Before (L15187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15187)

```diff
-             return uO.formatVersion = 9, (0, zD.B)(uO.variation) && delete uO.variation, {
+             return KU.formatVersion = 9, (0, lj.I)(KU.variation) && delete KU.variation, {
```

#### 1344. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15194` → after: `L15509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15509) · [Before (L15194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15194)

```diff
-                   sharedBlockData: null !== (DO = fE("sharedBlockData", OO.sharedBlockData)) && void 0 !== DO ? DO : []
+                   sharedBlockData: null !== (jU = hJ("sharedBlockData", UU.sharedBlockData)) && void 0 !== jU ? jU : []
```

#### 1345. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15199-L15200` → after: `L15514-L15515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15514-L15515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15514-L15515) · [Before (L15199-L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15199-L15200)

```diff
-                 cameraKeyframes: null !== (MO = null === (TO = OO.editState) || void 0 === TO ? void 0 : TO.cameraKeyframes) && void 0 !== MO ? MO : [],
-                 playbackMark: null !== (SO = null === (HO = OO.editState) || void 0 === HO ? void 0 : HO.playbackMark) && void 0 !== SO ? SO : null
+                 cameraKeyframes: null !== (eU = null === (nU = UU.editState) || void 0 === nU ? void 0 : nU.cameraKeyframes) && void 0 !== eU ? eU : [],
+                 playbackMark: null !== (FU = null === (OU = UU.editState) || void 0 === OU ? void 0 : OU.playbackMark) && void 0 !== FU ? FU : null
```

#### 1346. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15203-L15207` → after: `L15518-L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15518-L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15518-L15522) · [Before (L15203-L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15203-L15207)

```diff
-           }(Bz(DO[LP[109]])[TO(121)](DO[TO(LP[102]) + TO(123)]))
-       }
-       throw new CE(DO[LP[109]])
-     });
-     var xP = MO(809);
+           }(bl(eU[aW[109]])[FU(167)](eU[FU(aW[10]) + FU(169)]))
+         }
+         throw new LJ(eU[aW[109]])
+       });
+     var LW = eU(889);
```

#### 1347. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15211` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15526) · [Before (L15211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15211)

```diff
-         [Bg.f]: Bg.c
+         [bA.f]: bA.e
```

#### 1348. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15216` → after: `L15531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15531) · [Before (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15216)

```diff
-       return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, xP.d)()
+       return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, LW.e)()
```

#### 1349. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15231` → after: `L15546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15546) · [Before (L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15231)

```diff
-           suggestedName: (0, Bg.m)(),
+           suggestedName: (0, bA.k)(),
```

#### 1350. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15245` → after: `L15560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15560) · [Before (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15245)

```diff
-     var KP = MO(12899);
+     var EW = eU(13204);
```

#### 1351. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15253-L15254` → after: `L15568-L15569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15568-L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15568-L15569) · [Before (L15253-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15253-L15254)

```diff
-       if (UP) throw new Error(KP.e.saveBusy.text);
-       const IO = null !== (MO = null === (TO = SO.saveRefusal) || void 0 === TO ? void 0 : TO.call(SO)) && void 0 !== MO ? MO : null;
+       if (BW) throw new Error(EW.c.saveBusy.text);
+       const pU = null !== (eU = null === (nU = FU.saveRefusal) || void 0 === nU ? void 0 : nU.call(FU)) && void 0 !== eU ? eU : null;
```

#### 1352. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15256` → after: `L15571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15571) · [Before (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15256)

```diff
-       if (!DO.pickerSupported() && !DO.downloadSupported()) throw new Error(KP.e.appCantSave.text);
+       if (!jU.pickerSupported() && !jU.downloadSupported()) throw new Error(EW.c.appCantSave.text);
```

#### 1353. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15268` → after: `L15583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15583) · [Before (L15268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15268)

```diff
-               if (IO = await DO.chooseFile(OO ? null : TO.fileHandle()), null === IO) return "WO"
+               if (pU = await jU.chooseFile(UU ? null : nU.fileHandle()), null === pU) return "ZU"
```

#### 1354. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15272` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15587) · [Before (L15272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15272)

```diff
-             if (!SO()) throw new Error(KP.e.saveClosed.text)
+             if (!FU()) throw new Error(EW.c.saveClosed.text)
```

#### 1355. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15276` → after: `L15591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15591) · [Before (L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15276)

```diff
-             if (null !== IO) throw new Error(KP.e.saveClosed.text);
+             if (null !== pU) throw new Error(EW.c.saveClosed.text);
```

#### 1356. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15290-L15291` → after: `L15605-L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15605-L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15605-L15606) · [Before (L15290-L15291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15290-L15291)

```diff
-     var AP = MO(42394),
-       RP = MO(12892);
+     var rW = eU(42757),
+       YW = eU(13196);
```

#### 1357. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15311` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15626) · [Before (L15311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15311)

```diff
-       return `${MO.toString().padStart(2,"0")}:${TO.toString().padStart(2,"0")}:${SO.toString().padStart(2,"0")}`
+       return `${eU.toString().padStart(2,"0")}:${nU.toString().padStart(2,"0")}:${FU.toString().padStart(2,"0")}`
```

#### 1358. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15315` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15630) · [Before (L15315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15315)

```diff
-       return Number.isInteger(OO) || jP.includes(OO) ? `${Math.round(OO)}\xd7` : `${OO.toFixed(1)}\xd7`
+       return Number.isInteger(UU) || IW.includes(UU) ? `${Math.round(UU)}\xd7` : `${UU.toFixed(1)}\xd7`
```

#### 1359. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15348` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15663) · [Before (L15348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15348)

```diff
-     var qP = MO(42397);
+     var kW = eU(42762);
```

#### 1360. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15370` → after: `L15685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15685) · [Before (L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15370)

```diff
-       return `cubic-bezier(${DO(OO[0])}, ${DO(OO[1])}, ${DO(OO[2])}, ${DO(OO[3])})`
+       return `cubic-bezier(${jU(UU[0])}, ${jU(UU[1])}, ${jU(UU[2])}, ${jU(UU[3])})`
```

#### 1361. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15391-L15392` → after: `L15706-L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15706-L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15706-L15707) · [Before (L15391-L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15391-L15392)

```diff
-         x: (0, qP.t)(OO, MO, SO),
-         y: (0, qP.t)(DO, TO, SO)
+         x: (0, kW.z)(UU, eU, FU),
+         y: (0, kW.z)(jU, nU, FU)
```

#### 1362. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15450` → after: `L15765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15765) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15450)

```diff
-             ("p1" === xO ? EO : PO) > .12 || (HO.current = xO, uO(xO), MO.setPointerCapture(OO.pointerId), aO(OO.clientX, OO.clientY))
+             ("p1" === aU ? JU : WU) > .12 || (OU.current = aU, KU(aU), eU.setPointerCapture(UU.pointerId), wU(UU.clientX, UU.clientY))
```

#### 1363. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15516` → after: `L15831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15831) · [Before (L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15516)

```diff
-       (0, SO.useEffect)((() => (0, ga.b)("pointerdown", (TO => {
+       (0, FU.useEffect)((() => (0, Ww.c)("pointerdown", (nU => {
```

#### 1364. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15519` → after: `L15834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15834) · [Before (L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15519)

```diff
-         IO instanceof Node && (null !== (SO = OO.current) && void 0 !== SO && SO.contains(IO) || null !== MO && void 0 !== MO && null !== (HO = MO.current) && void 0 !== HO && HO.contains(IO) || (0, kM.k)(IO) || DO())
+         pU instanceof Node && (null !== (FU = UU.current) && void 0 !== FU && FU.contains(pU) || null !== eU && void 0 !== eU && null !== (OU = eU.current) && void 0 !== OU && OU.contains(pU) || (0, Te.n)(pU) || jU())
```

#### 1365. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15576` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15891) · [Before (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15576)

```diff
-               fL: HO.fL,
+               yu: OU.yu,
```

#### 1366. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15581` → after: `L15896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15896) · [Before (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15581)

```diff
-           }), [pO, CO, HO.fL, LO, aO, xO]),
+           }), [fU, HU, OU.yu, uU, wU, aU]),
```

#### 1367. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15583-L15584` → after: `L15898-L15899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15898-L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15898-L15899) · [Before (L15583-L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15583-L15584)

```diff
-             gO(HO.fL), aO()
-           }), [HO.fL, gO, aO]),
+             AU(OU.yu), wU()
+           }), [OU.yu, AU, wU]),
```

#### 1368. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15590` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15905) · [Before (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15590)

```diff
-         return (0, QO.jsxs)(CS.b, {
+         return (0, qU.jsxs)(LF.c, {
```

#### 1369. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15598-L15599` → after: `L15913-L15914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15913-L15914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15913-L15914) · [Before (L15598-L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15598-L15599)

```diff
-             left: `${null!==(MO=null===PO||void 0===PO?void 0:PO.left)&&void 0!==MO?MO:AO.left}px`,
-             top: `${null!==(TO=null===PO||void 0===PO?void 0:PO.top)&&void 0!==TO?TO:AO.top}px`
+             left: `${null!==(eU=null===WU||void 0===WU?void 0:WU.left)&&void 0!==eU?eU:cU.left}px`,
+             top: `${null!==(nU=null===WU||void 0===WU?void 0:WU.top)&&void 0!==nU?nU:cU.top}px`
```

#### 1370. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15611` → after: `L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15926) · [Before (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15611)

```diff
-               children: ["Tick ", uO.fL]
+               children: ["Tick ", KU.yu]
```

#### 1371. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15631` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15946) · [Before (L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15631)

```diff
-                 return (0, QO.jsx)(KS.X, {
+                 return (0, qU.jsx)(cF.Z, {
```

#### 1372. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15651` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15966) · [Before (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15651)

```diff
-             }), (0, QO.jsx)(KS.m, {
+             }), (0, qU.jsx)(cF.o, {
```

#### 1373. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15655` → after: `L15970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15970) · [Before (L15655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15655)

```diff
-             }), (0, QO.jsx)(KS.R, {
+             }), (0, qU.jsx)(cF.T, {
```

#### 1374. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15683` → after: `L15998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R15998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L15998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L15998) · [Before (L15683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15683)

```diff
-         return bP(PO, kO), (0, QO.jsx)(CS.b, {
+         return Fa(WU, TU), (0, qU.jsx)(LF.c, {
```

#### 1375. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15691-L15692` → after: `L16006-L16007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16006-L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16006-L16007) · [Before (L15691-L15692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15691-L15692)

```diff
-             left: `${null!==(MO=null===xO||void 0===xO?void 0:xO.left)&&void 0!==MO?MO:XO.left}px`,
-             top: `${null!==(TO=null===xO||void 0===xO?void 0:xO.top)&&void 0!==TO?TO:XO.top}px`
+             left: `${null!==(eU=null===aU||void 0===aU?void 0:aU.left)&&void 0!==eU?eU:zU.left}px`,
+             top: `${null!==(nU=null===aU||void 0===aU?void 0:aU.top)&&void 0!==nU?nU:zU.top}px`
```

#### 1376. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15699` → after: `L16014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16014) · [Before (L15699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15699)

```diff
-             children: [(0, QO.jsx)(KS.m, {
+             children: [(0, qU.jsx)(cF.o, {
```

#### 1377. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15716` → after: `L16031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16031) · [Before (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15716)

```diff
-             }), (0, QO.jsx)(KS.X, {
+             }), (0, qU.jsx)(cF.Z, {
```

#### 1378. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15725` → after: `L16040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16040) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15725)

```diff
-             }), (0, QO.jsx)(KS.X, {
+             }), (0, qU.jsx)(cF.Z, {
```

#### 1379. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15733` → after: `L16048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16048) · [Before (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15733)

```diff
-             }), uO && (0, QO.jsx)(KS.X, {
+             }), KU && (0, qU.jsx)(cF.Z, {
```

#### 1380. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15745` → after: `L16060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16060) · [Before (L15745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15745)

```diff
-     var Dx = MO(4987);
+     var Ta = eU(5158);
```

#### 1381. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15754` → after: `L16069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16069) · [Before (L15754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15754)

```diff
-         Sg: MO,
+         uA: eU,
```

#### 1382. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15758` → after: `L16073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16073) · [Before (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15758)

```diff
-       return (0, QO.jsx)(lO.d, {
+       return (0, qU.jsx)(GU.f, {
```

#### 1383. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15766` → after: `L16081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16081) · [Before (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15766)

```diff
-               children: YP(OO.fL, MO)
+               children: yW(UU.yu, eU)
```

#### 1384. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15775` → after: `L16090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16090) · [Before (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15775)

```diff
-             left: `${DO.left}%`
+             left: `${jU.left}%`
```

#### 1385. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15779` → after: `L16094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16094) · [Before (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15779)

```diff
-             TO(SO.fL)
+             nU(FU.yu)
```

#### 1386. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15781-L15782` → after: `L16096-L16097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16096-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16096-L16097) · [Before (L15781-L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15781-L15782)

```diff
-           "aria-label": 1 === HO ? SO.label : `${HO} moments, the first: ${SO.label}`,
-           children: 1 === HO ? (0, QO.jsx)(dO.b, {
+           "aria-label": 1 === OU ? FU.label : `${OU} moments, the first: ${FU.label}`,
+           children: 1 === OU ? (0, qU.jsx)(hU.c, {
```

#### 1387. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15793` → after: `L16108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16108) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15793)

```diff
-           Sg: HO,
+           uA: OU,
```

#### 1388. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15819` → after: `L16134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16134) · [Before (L15819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15819)

```diff
-             const OO = yP(IO.fL, DO, MO),
+             const UU = hW(pU.yu, jU, eU),
```

#### 1389. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15827-L15828` → after: `L16142-L16143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16142-L16143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16142-L16143) · [Before (L15827-L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15827-L15828)

```diff
-             const TO = OO.markers.filter((OO => OO.fL >= DO)),
-               SO = 0 === TO.length ? -1 : yP(TO[0].fL, DO, MO);
+             const nU = UU.markers.filter((UU => UU.yu >= jU)),
+               FU = 0 === nU.length ? -1 : hW(nU[0].yu, jU, eU);
```

#### 1390. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15840` → after: `L16155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16155) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15840)

```diff
-             Sg: HO,
+             uA: OU,
```

#### 1391. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15842` → after: `L16157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16157) · [Before (L15842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15842)

```diff
-           }, OO.markers[0].fL)))
+           }, UU.markers[0].yu)))
```

#### 1392. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15849` → after: `L16164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16164) · [Before (L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15849)

```diff
-         return null === DO.followed ? null : (0, QO.jsx)(Dx.c, {
+         return null === jU.followed ? null : (0, qU.jsx)(Ta.b, {
```

#### 1393. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15872` → after: `L16187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16187) · [Before (L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15872)

```diff
-           Sg: uO,
+           uA: KU,
```

#### 1394. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15905-L15906` → after: `L16220-L16221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16220-L16221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16220-L16221) · [Before (L15905-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15905-L15906)

```diff
-           oO = (0, SO.useMemo)((() => kO.map((OO => OO.fL))), [kO]),
-           vO = null !== NO && void 0 !== NO ? NO : HO,
+           bU = (0, FU.useMemo)((() => TU.map((UU => UU.yu))), [TU]),
+           MU = null !== IU && void 0 !== IU ? IU : OU,
```

#### 1395. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15941` → after: `L16256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16256) · [Before (L15941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15941)

```diff
-                 fL: Math.max(0, OO - 3 * DO),
+                 yu: Math.max(0, UU - 3 * jU),
```

#### 1396. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15945-L15946` → after: `L16260-L16261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16260-L16261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16260-L16261) · [Before (L15945-L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15945-L15946)

```diff
-             }(OO, uO, aO, null !== (DO = null === LO || void 0 === LO ? void 0 : LO.gameMark) && void 0 !== DO ? DO : null);
-             MO.clearMark && KO(), MO.pastMark ? (zO(), gO(MO.fL, {
+             }(UU, KU, wU, null !== (jU = null === uU || void 0 === uU ? void 0 : uU.gameMark) && void 0 !== jU ? jU : null);
+             eU.clearMark && RU(), eU.pastMark ? (lU(), AU(eU.yu, {
```

#### 1397. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15948` → after: `L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16263) · [Before (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15948)

```diff
-             })) : gO(MO.fL)
+             })) : AU(eU.yu)
```

#### 1398. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15981` → after: `L16296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16296) · [Before (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15981)

```diff
-             return cO && null !== (OO = kO.find((OO => OO.fL === cO.fL))) && void 0 !== OO ? OO : null
+             return gU && null !== (UU = TU.find((UU => UU.yu === gU.yu))) && void 0 !== UU ? UU : null
```

#### 1399. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15983` → after: `L16298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16298) · [Before (L15983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15983)

```diff
-           kD = (0, SO.useMemo)((() => !!uD && kO.some((OO => OO.fL > uD.fL))), [kO, uD]);
+           Tj = (0, FU.useMemo)((() => !!Kj && TU.some((UU => UU.yu > Kj.yu))), [TU, Kj]);
```

#### 1400. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L15999` → after: `L16314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16314) · [Before (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L15999)

```diff
-               fL: OO,
+               yu: UU,
```

#### 1401. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16166-L16167` → after: `L16481-L16482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16481-L16482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16481-L16482) · [Before (L16166-L16167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16166-L16167)

```diff
-           WD = null !== (DO = null === aO || void 0 === aO ? void 0 : aO.inTick) && void 0 !== DO ? DO : 0,
-           fD = null !== (MO = null === aO || void 0 === aO ? void 0 : aO.outTick) && void 0 !== MO ? MO : TO,
+           rj = null !== (jU = null === wU || void 0 === wU ? void 0 : wU.inTick) && void 0 !== jU ? jU : 0,
+           Yj = null !== (eU = null === wU || void 0 === wU ? void 0 : wU.outTick) && void 0 !== eU ? eU : nU,
```

#### 1402. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16180` → after: `L16495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16495) · [Before (L16180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16180)

```diff
-           oD = null !== BO && void 0 !== BO ? BO : FO ? {
+           bj = null !== CU && void 0 !== CU ? CU : kU ? {
```

#### 1403. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16194` → after: `L16509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16509) · [Before (L16194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16194)

```diff
-               uO = null !== cO && cO.fL === MO;
+               KU = null !== gU && gU.yu === eU;
```

#### 1404. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16202` → after: `L16517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16517) · [Before (L16202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16202)

```diff
-                 left: `${SO}%`
+                 left: `${FU}%`
```

#### 1405. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16208-L16209` → after: `L16523-L16524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16523-L16524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16523-L16524) · [Before (L16208-L16209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16208-L16209)

```diff
-               "aria-label": `Camera keyframe at tick ${MO}`
-             }, `cam-${DO}-${MO}`)
+               "aria-label": `Camera keyframe at tick ${eU}`
+             }, `cam-${jU}-${eU}`)
```

#### 1406. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16258` → after: `L16573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16573) · [Before (L16258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16258)

```diff
-                     left: `${DO}%`
+                     left: `${jU}%`
```

#### 1407. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16265-L16266` → after: `L16580-L16581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16580-L16581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16580-L16581) · [Before (L16265-L16266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16265-L16266)

```diff
-                     left: `${ND}%`,
-                     width: `${lD}%`
+                     left: `${Ij}%`,
+                     width: `${Gj}%`
```

#### 1408. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16271` → after: `L16586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16586) · [Before (L16271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16271)

```diff
-                     left: `${FD}%`
+                     left: `${kj}%`
```

#### 1409. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16277` → after: `L16592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16592) · [Before (L16277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16277)

```diff
-                     left: `${tD}%`
+                     left: `${sj}%`
```

#### 1410. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16284-L16285` → after: `L16599-L16600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16599-L16600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16599-L16600) · [Before (L16284-L16285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16284-L16285)

```diff
-                   left: `${yD}%`,
-                   width: `${Math.max(iD-yD,.5)}%`
+                   left: `${Ej}%`,
+                   width: `${Math.max(Bj-Ej,.5)}%`
```

#### 1411. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16293` → after: `L16608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16608) · [Before (L16293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16293)

```diff
-                   left: `${eD}%`
+                   left: `${oj}%`
```

#### 1412. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16336` → after: `L16651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16651) · [Before (L16336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16336)

```diff
-                     left: `${DO}%`
+                     left: `${jU}%`
```

#### 1413. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16342-L16343` → after: `L16657-L16658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16657-L16658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16657-L16658) · [Before (L16342-L16343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16342-L16343)

```diff
-                   left: `${dD}%`,
-                   width: `${hD}%`
+                   left: `${hj}%`,
+                   width: `${yj}%`
```

#### 1414. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16348` → after: `L16663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16663) · [Before (L16348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16348)

```diff
-                   left: `${cD}%`
+                   left: `${gj}%`
```

#### 1415. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16350` → after: `L16665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16665) · [Before (L16350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16350)

```diff
-                 "aria-label": `Play range start at tick ${WD}`
+                 "aria-label": `Play range start at tick ${rj}`
```

#### 1416. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16354` → after: `L16669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16669) · [Before (L16354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16354)

```diff
-                   left: `${JD}%`
+                   left: `${Qj}%`
```

#### 1417. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16356` → after: `L16671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16671) · [Before (L16356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16356)

```diff
-                 "aria-label": `Play range end at tick ${fD}`
+                 "aria-label": `Play range end at tick ${Yj}`
```

#### 1418. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16360-L16361` → after: `L16675-L16676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16675-L16676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16675-L16676) · [Before (L16360-L16361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16360-L16361)

```diff
-                   left: `${vD}%`,
-                   width: `${bD}%`
+                   left: `${Mj}%`,
+                   width: `${vj}%`
```

#### 1419. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16367` → after: `L16682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16682) · [Before (L16367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16367)

```diff
-                 Sg: uO,
+                 uA: KU,
```

#### 1420. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16375` → after: `L16690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16690) · [Before (L16375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16375)

```diff
-                   left: `${jD}%`
+                   left: `${Xj}%`
```

#### 1421. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16393` → after: `L16708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16708) · [Before (L16393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16393)

```diff
-     var ux = MO(39173);
+     var Ja = eU(39606);
```

#### 1422. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16433-L16435` → after: `L16748-L16750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16748-L16750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16748-L16750) · [Before (L16433-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16433-L16435)

```diff
-     var ax = MO(7221),
-       Qx = MO(7215),
-       Lx = MO(6797);
+     var aa = eU(7391),
+       za = eU(7383),
+       fa = eU(6948);
```

#### 1423. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16445` → after: `L16760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16760) · [Before (L16445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16445)

```diff
-           [zO, EO] = (0, SO.useState)(Qx.b),
+           [lU, JU] = (0, FU.useState)(za.c),
```

#### 1424. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16448` → after: `L16763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16763) · [Before (L16448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16448)

```diff
-           EO((0, Qx.b)())
+           JU((0, za.c)())
```

#### 1425. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16451` → after: `L16766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16766) · [Before (L16451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16451)

```diff
-             (0, Qx.j)(OO, DO), EO((0, Qx.b)())
+             (0, za.h)(UU, jU), JU((0, za.c)())
```

#### 1426. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16457-L16458` → after: `L16772-L16773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16772-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16772-L16773) · [Before (L16457-L16458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16457-L16458)

```diff
-               of ax.f)(0, Qx.j)(DO, OO);
-             EO((0, Qx.b)())
+               of aa.h)(0, za.h)(jU, UU);
+             JU((0, za.c)())
```

#### 1427. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16461` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16776) · [Before (L16461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16461)

```diff
-         return (0, VI.createPortal)((0, QO.jsxs)(CS.b, {
+         return (0, UK.createPortal)((0, qU.jsxs)(LF.c, {
```

#### 1428. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16469-L16470` → after: `L16784-L16785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16784-L16785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16784-L16785) · [Before (L16469-L16470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16469-L16470)

```diff
-             left: `${null!==(MO=null===gO||void 0===gO?void 0:gO.left)&&void 0!==MO?MO:pO.left}px`,
-             top: `${null!==(TO=null===gO||void 0===gO?void 0:gO.top)&&void 0!==TO?TO:pO.top}px`
+             left: `${null!==(eU=null===AU||void 0===AU?void 0:AU.left)&&void 0!==eU?eU:fU.left}px`,
+             top: `${null!==(nU=null===AU||void 0===AU?void 0:AU.top)&&void 0!==nU?nU:fU.top}px`
```

#### 1429. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16485` → after: `L16800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16800) · [Before (L16485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16485)

```diff
-               children: [(0, QO.jsx)(Lx.c, {
+               children: [(0, qU.jsx)(fa.d, {
```

#### 1430. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16493` → after: `L16808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16808) · [Before (L16493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16493)

```diff
-             }), ax.f.map((OO => {
+             }), aa.h.map((UU => {
```

#### 1431. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16500` → after: `L16815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16815) · [Before (L16500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16500)

```diff
-                 children: [(0, QO.jsx)(Lx.c, {
+                 children: [(0, qU.jsx)(fa.d, {
```

#### 1432. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16588` → after: `L16903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16903) · [Before (L16588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16588)

```diff
-             children: (0, QO.jsx)(dO.b, {
+             children: (0, qU.jsx)(hU.c, {
```

#### 1433. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16597` → after: `L16912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16912) · [Before (L16597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16597)

```diff
-             children: (0, QO.jsx)(dO.b, {
+             children: (0, qU.jsx)(hU.c, {
```

#### 1434. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16605-L16609` → after: `L16920-L16924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16920-L16924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16920-L16924) · [Before (L16605-L16609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16605-L16609)

```diff
-     var Xx = MO(6020),
-       px = MO(39197),
-       wx = MO(39171),
-       Cx = MO(39184),
-       Zx = MO(39193);
+     var Sa = eU(6202),
+       ca = eU(39637),
+       Na = eU(39601),
+       Xa = eU(39621),
+       oa = eU(39633);
```

#### 1435. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16612` → after: `L16927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16927) · [Before (L16612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16612)

```diff
-         const OO = (0, iD.k)(),
+         const UU = (0, Bj.j)(),
```

#### 1436. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16615` → after: `L16930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16930) · [Before (L16615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16615)

```diff
-           } = (0, CO.n)(["gameState"]),
+           } = (0, HU.p)(["gameState"]),
```

#### 1437. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16618` → after: `L16933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16933) · [Before (L16618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16618)

```diff
-           (0, iD.j)("toggle" === OO ? !(0, iD.h)() : "open" === OO)
+           (0, Bj.g)("toggle" === UU ? !(0, Bj.e)() : "open" === UU)
```

#### 1438. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16621-L16623` → after: `L16936-L16938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16936-L16938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16936-L16938) · [Before (L16621-L16623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16621-L16623)

```diff
-           const OO = (0, RP.i)();
-           (0, AP.d)().then((DO => null !== DO ? ((0, iD.j)(!0), (0, ux.e)(DO.bytes, DO.source)) : null === OO ? void 0 : (0, wx.g)(OO))).catch((OO => {
-             (0, iD.j)(!0), (0, px.g)(OO)
+           const UU = (0, YW.k)();
+           (0, rW.g)().then((jU => null !== jU ? ((0, Bj.g)(!0), (0, Ja.g)(jU.bytes, jU.source)) : null === UU ? void 0 : (0, Na.d)(UU))).catch((UU => {
+             (0, Bj.g)(!0), (0, ca.d)(UU)
```

#### 1439. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16635-L16637` → after: `L16950-L16952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16950-L16952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16950-L16952) · [Before (L16635-L16637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16635-L16637)

```diff
-           } = (0, CO.n)(["isTouchScreen"]),
-           RO = (0, vO.i)("replay"),
-           jO = (0, vO.i)("replayEdits"),
+           } = (0, HU.p)(["isTouchScreen"]),
+           NU = (0, MU.j)("replay"),
+           XU = (0, MU.j)("replayEdits"),
```

#### 1440. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16639-L16640` → after: `L16954-L16955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16954-L16955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16954-L16955) · [Before (L16639-L16640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16639-L16640)

```diff
-           yO = null !== (OO = null === RO || void 0 === RO ? void 0 : RO.fL) && void 0 !== OO ? OO : 0,
-           iO = null !== (DO = null === RO || void 0 === RO ? void 0 : RO.totalTicks) && void 0 !== DO ? DO : 0,
+           EU = null !== (UU = null === NU || void 0 === NU ? void 0 : NU.yu) && void 0 !== UU ? UU : 0,
+           BU = null !== (jU = null === NU || void 0 === NU ? void 0 : NU.totalTicks) && void 0 !== jU ? jU : 0,
```

#### 1441. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16643-L16645` → after: `L16958-L16960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16958-L16960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16958-L16960) · [Before (L16643-L16645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16643-L16645)

```diff
-           fO = null !== (TO = null === RO || void 0 === RO ? void 0 : RO.speed) && void 0 !== TO ? TO : 1,
-           NO = null !== (HO = null === RO || void 0 === RO ? void 0 : RO.Sg) && void 0 !== HO ? HO : 20,
-           qO = null !== ZO && void 0 !== ZO ? ZO : yO,
+           YU = null !== (nU = null === NU || void 0 === NU ? void 0 : NU.speed) && void 0 !== nU ? nU : 1,
+           IU = null !== (OU = null === NU || void 0 === NU ? void 0 : NU.uA) && void 0 !== OU ? OU : 20,
+           VU = null !== DU && void 0 !== DU ? DU : EU,
```

#### 1442. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16647-L16651` → after: `L16962-L16966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16962-L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16962-L16966) · [Before (L16647-L16651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16647-L16651)

```diff
-           rO = null !== (kO = null === RO || void 0 === RO ? void 0 : RO.cameraMode) && void 0 !== kO ? kO : "recording",
-           cO = null !== (aO = null === jO || void 0 === jO ? void 0 : jO.cameraKeyframes) && void 0 !== aO ? aO : Kx,
-           JO = null !== (LO = null === jO || void 0 === jO ? void 0 : jO.playbackMark) && void 0 !== LO ? LO : null,
-           BO = (0, ux.g)(null !== (gO = null === RO || void 0 === RO ? void 0 : RO.id) && void 0 !== gO ? gO : null),
-           mO = null !== (zO = null === jO || void 0 === jO ? void 0 : jO.fileName) && void 0 !== zO ? zO : null,
+           iU = null !== (TU = null === NU || void 0 === NU ? void 0 : NU.cameraMode) && void 0 !== TU ? TU : "recording",
+           gU = null !== (wU = null === XU || void 0 === XU ? void 0 : XU.cameraKeyframes) && void 0 !== wU ? wU : Ea,
+           QU = null !== (uU = null === XU || void 0 === XU ? void 0 : XU.playbackMark) && void 0 !== uU ? uU : null,
+           CU = (0, Ja.k)(null !== (AU = null === NU || void 0 === NU ? void 0 : NU.id) && void 0 !== AU ? AU : null),
+           mU = null !== (lU = null === XU || void 0 === XU ? void 0 : XU.fileName) && void 0 !== lU ? lU : null,
```

#### 1443. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16654` → after: `L16969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16969) · [Before (L16654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16654)

```diff
-           oO = (0, vO.i)("replayVideoExporting"),
+           bU = (0, MU.j)("replayVideoExporting"),
```

#### 1444. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16657` → after: `L16972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16972) · [Before (L16657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16657)

```diff
-         (0, SM.e)(!0, !0, "ReplayViewerOverlay"), (0, SO.useEffect)((() => {
+         (0, Fe.c)(!0, !0, "ReplayViewerOverlay"), (0, FU.useEffect)((() => {
```

#### 1445. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16662` → after: `L16977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R16977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L16977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L16977) · [Before (L16662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16662)

```diff
-               fL: OO,
+               yu: UU,
```

#### 1446. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16724` → after: `L17039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17039) · [Before (L16724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16724)

```diff
-             wO(1), KO(null), (0, ux.e)(OO, DO).catch(px.g)
+             tU(1), RU(null), (0, Ja.g)(UU, jU).catch(ca.d)
```

#### 1447. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16727` → after: `L17042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17042) · [Before (L16727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16727)

```diff
-             (0, Cx.c)().then((MO => {
+             (0, Xa.b)().then((eU => {
```

#### 1448. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16741` → after: `L17056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17056) · [Before (L16741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16741)

```diff
-               (0, px.g)(TO.error)
+               (0, ca.d)(nU.error)
```

#### 1449. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16768` → after: `L17083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17083) · [Before (L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16768)

```diff
-                 title: px.c,
+                 title: ca.b,
```

#### 1450. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16781` → after: `L17096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17096) · [Before (L16781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16781)

```diff
-                 files: (0, cg.c)(),
+                 files: (0, kA.d)(),
```

#### 1451. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16785-L16786` → after: `L17100-L17101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17100-L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17100-L17101) · [Before (L16785-L16786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16785-L16786)

```diff
-                 downloadSupported: Bg.h,
-                 download: Bg.k,
+                 downloadSupported: bA.g,
+                 download: bA.j,
```

#### 1452. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16790` → after: `L17105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17105) · [Before (L16790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16790)

```diff
-               return void(0, px.i)("Failed to save recording", MO)
+               return void(0, ca.e)("Failed to save recording", eU)
```

#### 1453. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16830-L16832` → after: `L17145-L17147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17145-L17147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17145-L17147) · [Before (L16830-L16832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16830-L16832)

```diff
-           pD = eO ? KS.f : KS.m,
-           wD = FO && !tO ? KS.m : KS.f,
-           CD = FO && tO ? KS.m : KS.f;
+           fj = oU ? cF.f : cF.o,
+           tj = kU && !sU ? cF.o : cF.f,
+           Hj = kU && sU ? cF.o : cF.f;
```

#### 1454. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16840` → after: `L17155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17155) · [Before (L16840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16840)

```diff
-             accept: Bg.c,
+             accept: bA.e,
```

#### 1455. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16851` → after: `L17166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17166) · [Before (L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16851)

```diff
-                 UO ? sO(!1) : eO ? sO(!0) : (0, iD.e)()
+                 LU ? SU(!1) : oU ? SU(!0) : (0, Bj.b)()
```

#### 1456. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16855` → after: `L17170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17170) · [Before (L16855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16855)

```diff
-               children: (0, QO.jsx)(dO.b, {
+               children: (0, qU.jsx)(hU.c, {
```

#### 1457. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16863` → after: `L17178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17178) · [Before (L16863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16863)

```diff
-                 Sg: NO,
+                 uA: IU,
```

#### 1458. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16888` → after: `L17203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17203) · [Before (L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16888)

```diff
-                       children: [null !== mO && void 0 !== mO ? mO : "Unsaved recording", FO ? " *" : ""]
+                       children: [null !== mU && void 0 !== mU ? mU : "Unsaved recording", kU ? " *" : ""]
```

#### 1459. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16894` → after: `L17209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17209) · [Before (L16894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16894)

```diff
-                       children: [(0, QO.jsx)(Pg.c, {
+                       children: [(0, qU.jsx)(tA.d, {
```

#### 1460. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16902-L16903` → after: `L17217-L17218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17217-L17218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17217-L17218) · [Before (L16902-L16903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16902-L16903)

```diff
-                       onClick: iD.e,
-                       children: [(0, QO.jsx)(Pg.c, {
+                       onClick: Bj.b,
+                       children: [(0, qU.jsx)(tA.d, {
```

#### 1461. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16915` → after: `L17230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17230) · [Before (L16915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16915)

```diff
-                       children: [(0, QO.jsx)(Pg.c, {
+                       children: [(0, qU.jsx)(tA.d, {
```

#### 1462. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16925` → after: `L17240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17240) · [Before (L16925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16925)

```diff
-                           reloadPath: (0, Zx.e)()
+                           reloadPath: (0, oa.i)()
```

#### 1463. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16929` → after: `L17244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17244) · [Before (L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16929)

```diff
-                       children: [(0, QO.jsx)(Pg.c, {
+                       children: [(0, qU.jsx)(tA.d, {
```

#### 1464. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16941` → after: `L17256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17256) · [Before (L16941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16941)

```diff
-                       children: [(0, QO.jsx)(Pg.c, {
+                       children: [(0, qU.jsx)(tA.d, {
```

#### 1465. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16953` → after: `L17268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17268) · [Before (L16953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16953)

```diff
-                       children: [(0, QO.jsx)(Pg.c, {
+                       children: [(0, qU.jsx)(tA.d, {
```

#### 1466. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16966` → after: `L17281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17281) · [Before (L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16966)

```diff
-                       }), (0, QO.jsx)(Pg.c, {
+                       }), (0, qU.jsx)(tA.d, {
```

#### 1467. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16972` → after: `L17287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17287) · [Before (L16972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16972)

```diff
-                       children: [(0, QO.jsx)(lO.d, {
+                       children: [(0, qU.jsx)(GU.f, {
```

#### 1468. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16977` → after: `L17292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17292) · [Before (L16977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16977)

```diff
-                         children: (0, QO.jsxs)(KS.X, {
+                         children: (0, qU.jsxs)(cF.Z, {
```

#### 1469. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16984` → after: `L17299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17299) · [Before (L16984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16984)

```diff
-                           children: ["Recorded ", (0, QO.jsx)(dO.b, {
+                           children: ["Recorded ", (0, qU.jsx)(hU.c, {
```

#### 1470. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16988` → after: `L17303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17303) · [Before (L16988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16988)

```diff
-                       }), (0, QO.jsx)(lO.d, {
+                       }), (0, qU.jsx)(GU.f, {
```

#### 1471. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L16993` → after: `L17308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17308) · [Before (L16993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L16993)

```diff
-                         children: (0, QO.jsxs)(KS.X, {
+                         children: (0, qU.jsxs)(cF.Z, {
```

#### 1472. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17000` → after: `L17315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17315) · [Before (L17000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17000)

```diff
-                           children: ["Free ", (0, QO.jsx)(dO.b, {
+                           children: ["Free ", (0, qU.jsx)(hU.c, {
```

#### 1473. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17004` → after: `L17319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17319) · [Before (L17004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17004)

```diff
-                       }), (0, QO.jsx)(lO.d, {
+                       }), (0, qU.jsx)(GU.f, {
```

#### 1474. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17009` → after: `L17324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17324) · [Before (L17009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17009)

```diff
-                         children: (0, QO.jsxs)(KS.X, {
+                         children: (0, qU.jsxs)(cF.Z, {
```

#### 1475. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17016` → after: `L17331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17331) · [Before (L17016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17016)

```diff
-                           children: ["Preview ", (0, QO.jsx)(dO.b, {
+                           children: ["Preview ", (0, qU.jsx)(hU.c, {
```

#### 1476. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17052` → after: `L17367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17367) · [Before (L17052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17052)

```diff
-                         children: [" ", (0, QO.jsx)(dO.b, {
+                         children: [" ", (0, qU.jsx)(hU.c, {
```

#### 1477. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17055` → after: `L17370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17370) · [Before (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17055)

```diff
-                       }), (0, QO.jsx)(Pg.c, {
+                       }), (0, qU.jsx)(tA.d, {
```

#### 1478. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17059` → after: `L17374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17374) · [Before (L17059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17059)

```diff
-                     }), (0, QO.jsxs)(KS.m, {
+                     }), (0, qU.jsxs)(cF.o, {
```

#### 1479. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17066` → after: `L17381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17381) · [Before (L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17066)

```diff
-                         children: [" ", WO ? (0, QO.jsx)(dO.b, {
+                         children: [" ", rU ? (0, qU.jsx)(hU.c, {
```

#### 1480. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17068` → after: `L17383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17383) · [Before (L17068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17068)

```diff
-                         }) : (0, QO.jsx)(dO.b, {
+                         }) : (0, qU.jsx)(hU.c, {
```

#### 1481. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17071` → after: `L17386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17386) · [Before (L17071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17071)

```diff
-                       }), (0, QO.jsx)(Pg.c, {
+                       }), (0, qU.jsx)(tA.d, {
```

#### 1482. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17082` → after: `L17397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17397) · [Before (L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17082)

```diff
-                         children: [" ", (0, QO.jsx)(dO.b, {
+                         children: [" ", (0, qU.jsx)(hU.c, {
```

#### 1483. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17085` → after: `L17400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17400) · [Before (L17085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17085)

```diff
-                       }), (0, QO.jsx)(Pg.c, {
+                       }), (0, qU.jsx)(tA.d, {
```

#### 1484. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17095` → after: `L17410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17410) · [Before (L17095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17095)

```diff
-                     children: [(0, QO.jsxs)(KS.m, {
+                     children: [(0, qU.jsxs)(cF.o, {
```

#### 1485. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17101` → after: `L17416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17416) · [Before (L17101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17101)

```diff
-                       children: [(0, QO.jsx)(Pg.c, {
+                       children: [(0, qU.jsx)(tA.d, {
```

#### 1486. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17109` → after: `L17424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17424) · [Before (L17109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17109)

```diff
-                     }), JO && (0, QO.jsx)(KS.X, {
+                     }), QU && (0, qU.jsx)(cF.Z, {
```

#### 1487. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17129` → after: `L17444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17444) · [Before (L17129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17129)

```diff
-                         disabled: !eO || (0, Jg.d)(fO),
+                         disabled: !oU || (0, sA.f)(YU),
```

#### 1488. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17141` → after: `L17456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17456) · [Before (L17141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17141)

```diff
-                         disabled: !eO || (0, Jg.c)(fO),
+                         disabled: !oU || (0, sA.b)(YU),
```

#### 1489. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17162` → after: `L17477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17477) · [Before (L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17162)

```diff
-                         }), (0, QO.jsx)(Pg.c, {
+                         }), (0, qU.jsx)(tA.d, {
```

#### 1490. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17177` → after: `L17492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17492) · [Before (L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17177)

```diff
-                         }), (0, QO.jsx)(Pg.c, {
+                         }), (0, qU.jsx)(tA.d, {
```

#### 1491. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17193` → after: `L17508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17508) · [Before (L17193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17193)

```diff
-     var Ax = MO(1779);
+     var ra = eU(1827);
```

#### 1492. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17203` → after: `L17518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17518) · [Before (L17203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17203)

```diff
-           if (!(0, Ax.c)()) return {};
+           if (!(0, ra.f)()) return {};
```

#### 1493. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17205` → after: `L17520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17520) · [Before (L17205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17205)

```diff
-               [ax.c]: "true"
+               [aa.d]: "true"
```

#### 1494. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17207` → after: `L17522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17522) · [Before (L17207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17207)

```diff
-             DO = (0, Qx.b)();
+             jU = (0, za.c)();
```

#### 1495. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17212` → after: `L17527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17527) · [Before (L17212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17212)

```diff
-             of ax.f) TO && !DO[MO] && (OO[TO] = "true");
+             of aa.h) nU && !jU[eU] && (UU[nU] = "true");
```

#### 1496. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17216-L17218` → after: `L17531-L17533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17531-L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17531-L17533) · [Before (L17216-L17218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17216-L17218)

```diff
-     var jx = MO(38931),
-       ex = MO(12580);
-     const yx = new Set(Object.values(tO.w));
+     var Ia = eU(39354),
+       Ga = eU(12917);
+     const ha = new Set(Object.values(sU.s));
```

#### 1497. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17229` → after: `L17544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17544) · [Before (L17229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17229)

```diff
-     var Yx = MO(12567);
+     var ya = eU(12907);
```

#### 1498. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17232-L17233` → after: `L17547-L17548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17547-L17548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17547-L17548) · [Before (L17232-L17233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17232-L17233)

```diff
-       const TO = (0, ZO.i)("customButtons");
-       (0, SO.useEffect)((() => TO ? (EO.gameBridge.send("bindCustomButtonKeys", TO.filter(ex.i).map((OO => {
+       const nU = (0, DU.h)("customButtons");
+       (0, FU.useEffect)((() => nU ? (JU.gameBridge.send("bindCustomButtonKeys", nU.filter(Ga.e).map((UU => {
```

#### 1499. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17245` → after: `L17560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17560) · [Before (L17245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17245)

```diff
-       const HO = (0, mO.c)(),
+       const OU = (0, mU.g)(),
```

#### 1500. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17247` → after: `L17562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17562) · [Before (L17247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17247)

```diff
-           return (0, ex.i)(OO) && !(HO && (DO = OO.id, yx.has(DO)));
+           return (0, Ga.e)(UU) && !(OU && (jU = UU.id, ha.has(jU)));
```

#### 1501. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17249` → after: `L17564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17564) · [Before (L17249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17249)

```diff
-         }))) && void 0 !== OO ? OO : [],
+         }))) && void 0 !== UU ? UU : [],
```

#### 1502. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17251` → after: `L17566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17566) · [Before (L17251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17251)

```diff
-         kO = null !== (DO = null === (MO = (0, QM.c)()) || void 0 === MO ? void 0 : MO.hideButtonHints) && void 0 !== DO && DO,
+         TU = null !== (jU = null === (eU = (0, qe.d)()) || void 0 === eU ? void 0 : eU.hideButtonHints) && void 0 !== jU && jU,
```

#### 1503. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17260` → after: `L17575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17575) · [Before (L17260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17260)

```diff
-             DO.style.setProperty("--custom-buttons-top", `${OO.offsetTop}px`)
+             jU.style.setProperty("--custom-buttons-top", `${UU.offsetTop}px`)
```

#### 1504. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17274` → after: `L17589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17589) · [Before (L17274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17274)

```diff
-             padGlyph: OO.id === aO && null !== (DO = null === (MO = (0, tD.d)()) || void 0 === MO ? void 0 : MO.getBoundButton("actionButton")) && void 0 !== DO ? DO : null
+             padGlyph: UU.id === wU && null !== (jU = null === (eU = (0, sj.f)()) || void 0 === eU ? void 0 : eU.getBoundButton("actionButton")) && void 0 !== jU ? jU : null
```

#### 1505. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17293` → after: `L17608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17608) · [Before (L17293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17293)

```diff
-       const IO = (0, wT.d)(HO, {
+       const pU = (0, Hn.c)(OU, {
```

#### 1506. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17303` → after: `L17618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17618) · [Before (L17303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17303)

```diff
-         children: [(0, QO.jsx)(JO.c, {
+         children: [(0, qU.jsx)(QU.d, {
```

#### 1507. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17305` → after: `L17620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17620) · [Before (L17305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17305)

```diff
-           keyboardHint: (0, ex.e)(DO.keycode),
+           keyboardHint: (0, Ga.b)(jU.keycode),
```

#### 1508. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17329-L17334` → after: `L17644-L17649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17644-L17649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17644-L17649) · [Before (L17329-L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17329-L17334)

```diff
-         [tO.w.previous]: "sessionBasedGame:spectatorPreviousPlayer",
-         [tO.w.next]: "sessionBasedGame:spectatorNextPlayer",
-         [tO.w.swapView]: "sessionBasedGame:spectatorSwapView",
-         [tO.w.flyFree]: "sessionBasedGame:spectatorFreecam",
-         [tO.w.watch]: "sessionBasedGame:spectatorWatchPlayers",
-         [tO.w.playAgain]: "sessionBasedGame:spectatorPlayAgain"
+         [sU.s.previous]: "sessionBasedGame:spectatorPreviousPlayer",
+         [sU.s.next]: "sessionBasedGame:spectatorNextPlayer",
+         [sU.s.swapView]: "sessionBasedGame:spectatorSwapView",
+         [sU.s.flyFree]: "sessionBasedGame:spectatorFreecam",
+         [sU.s.watch]: "sessionBasedGame:spectatorWatchPlayers",
+         [sU.s.playAgain]: "sessionBasedGame:spectatorPlayAgain"
```

#### 1509. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17336` → after: `L17651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17651) · [Before (L17336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17336)

```diff
-       lx = new Set([tO.w.previous, tO.w.next, tO.w.swapView]);
+       Ca = new Set([sU.s.previous, sU.s.next, sU.s.swapView]);
```

#### 1510. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17349` → after: `L17664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17664) · [Before (L17349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17349)

```diff
-         const OO = (0, ZO.i)("_spectatorHud"),
+         const UU = (0, DU.h)("_spectatorHud"),
```

#### 1511. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17352` → after: `L17667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17667) · [Before (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17352)

```diff
-           } = (0, UO.E)();
+           } = (0, LU.P)();
```

#### 1512. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17360` → after: `L17675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17675) · [Before (L17360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17360)

```diff
-               children: [(0, QO.jsx)(dO.b, {
+               children: [(0, qU.jsx)(hU.c, {
```

#### 1513. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17368-L17369` → after: `L17683-L17684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17683-L17684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17683-L17684) · [Before (L17368-L17369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17368-L17369)

```diff
-         const OO = (0, ZO.i)("_spectatorHud"),
-           DO = (0, ZO.i)("customButtons"),
+         const UU = (0, DU.h)("_spectatorHud"),
+           jU = (0, DU.h)("customButtons"),
```

#### 1514. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17372` → after: `L17687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17687) · [Before (L17372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17372)

```diff
-           } = (0, UO.E)();
+           } = (0, LU.P)();
```

#### 1515. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17374` → after: `L17689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17689) · [Before (L17374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17374)

```diff
-         const TO = (null !== DO && void 0 !== DO ? DO : []).filter((OO => void 0 !== Nx[OO.id]));
+         const nU = (null !== jU && void 0 !== jU ? jU : []).filter((UU => void 0 !== Qa[UU.id]));
```

#### 1516. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17390` → after: `L17705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17705) · [Before (L17390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17390)

```diff
-         } = (0, CO.n)(["isTouchScreen"]),
+         } = (0, HU.p)(["isTouchScreen"]),
```

#### 1517. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17392` → after: `L17707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17707) · [Before (L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17392)

```diff
-       return (0, kO.f)(PD.e, (() => {
+       return (0, TU.f)(Wj.b, (() => {
```

#### 1518. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17402` → after: `L17717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17717) · [Before (L17402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17402)

```diff
-             TO = (0, PD.o)(DO.left, DO.right, -1 / 0);
+             nU = (0, Wj.j)(jU.left, jU.right, -1 / 0);
```

#### 1519. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17412` → after: `L17727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17727) · [Before (L17412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17412)

```diff
-           SO > 0 && OO.style.setProperty("translate", `0 ${-Math.ceil(SO)}px`)
+           FU > 0 && UU.style.setProperty("translate", `0 ${-Math.ceil(FU)}px`)
```

#### 1520. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17431` → after: `L17746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17746) · [Before (L17431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17431)

```diff
-       const TO = DO.id === tO.w.playAgain,
+       const nU = jU.id === sU.s.playAgain,
```

#### 1521. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17433-L17434` → after: `L17748-L17749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17748-L17749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17748-L17749) · [Before (L17433-L17434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17433-L17434)

```diff
-         HO = TO ? KS.m : KS.f,
-         uO = (0, ex.e)(DO.keycode);
+         OU = nU ? cF.o : cF.f,
+         KU = (0, Ga.b)(jU.keycode);
```

#### 1522. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17445-L17446` → after: `L17760-L17761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17760-L17761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17760-L17761) · [Before (L17445-L17446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17445-L17446)

```diff
-         ariaLabel: SO ? MO : void 0,
-         title: SO ? void 0 === uO ? MO : `${MO} (${uO})` : void 0,
+         ariaLabel: FU ? eU : void 0,
+         title: FU ? void 0 === KU ? eU : `${eU} (${KU})` : void 0,
```

#### 1523. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17449` → after: `L17764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17764) · [Before (L17449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17449)

```diff
-           children: [(0, QO.jsx)(dO.b, {
+           children: [(0, qU.jsx)(hU.c, {
```

#### 1524. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17455` → after: `L17770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17770) · [Before (L17455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17455)

```diff
-             }), (0, QO.jsx)(Pg.c, {
+             }), (0, qU.jsx)(tA.d, {
```

#### 1525. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17464-L17465` → after: `L17779-L17780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17779-L17780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17779-L17780) · [Before (L17464-L17465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17464-L17465)

```diff
-     var Bx = MO(42403),
-       mx = MO(1105);
+     var va = eU(42771),
+       Pa = eU(1171);
```

#### 1526. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17469` → after: `L17784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17784) · [Before (L17469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17469)

```diff
-       return "mouse" === OO ? DO.mouseSensitivity : (0, mx.l)(DO)
+       return "mouse" === UU ? jU.mouseSensitivity : (0, Pa.p)(jU)
```

#### 1527. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17472` → after: `L17787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17787) · [Before (L17472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17472)

```diff
-       const OO = (0, ZO.i)("_spectatorHud");
+       const UU = (0, DU.h)("_spectatorHud");
```

#### 1528. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17480` → after: `L17795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17795) · [Before (L17480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17480)

```diff
-           MO = (0, zM.l)(DO);
+           eU = (0, le.t)(jU);
```

#### 1529. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17499` → after: `L17814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17814) · [Before (L17499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17499)

```diff
-             if (OO.dragging)(0, Bx.e)(DO.clientX - OO.lastX, DO.clientY - OO.lastY, OO.sensitivity);
+             if (UU.dragging)(0, va.f)(jU.clientX - UU.lastX, jU.clientY - UU.lastY, UU.sensitivity);
```

#### 1530. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17514` → after: `L17829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17829) · [Before (L17514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17514)

```diff
-             TO = null, MO.dragging ? HO(MO, OO) : MO.button === OO.button && Math.hypot(OO.clientX - MO.x, OO.clientY - MO.y) <= 12 && ix(2 === MO.button ? tO.w.previous : tO.w.view)
+             nU = null, eU.dragging ? OU(eU, UU) : eU.button === UU.button && Math.hypot(UU.clientX - eU.x, UU.clientY - eU.y) <= 12 && Va(2 === eU.button ? sU.s.previous : sU.s.view)
```

#### 1531. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17521` → after: `L17836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17836) · [Before (L17521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17521)

```diff
-           MO(), DO.removeEventListener("pointerdown", SO), DO.removeEventListener("pointermove", IO), DO.removeEventListener("pointerup", uO), DO.removeEventListener("pointercancel", kO), DO.removeEventListener("lostpointercapture", kO), (0, Bx.g)()
+           eU(), jU.removeEventListener("pointerdown", FU), jU.removeEventListener("pointermove", pU), jU.removeEventListener("pointerup", KU), jU.removeEventListener("pointercancel", TU), jU.removeEventListener("lostpointercapture", TU), (0, va.h)()
```

#### 1532. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17528` → after: `L17843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17843) · [Before (L17528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17528)

```diff
-     var vx = MO(4224);
+     var ez = eU(4318);
```

#### 1533. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17531` → after: `L17846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17846) · [Before (L17531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17531)

```diff
-         return "zero" === DO || "near" === DO || "off" === DO ? DO : null
+         return "zero" === jU || "near" === jU || "off" === jU ? jU : null
```

#### 1534. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17533` → after: `L17848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17848) · [Before (L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17533)

```diff
-       bx = (Gx = Vx, nx = bI.b.prepaint_near_v1, "off" === Gx ? null : null !== Gx && void 0 !== Gx ? Gx : "near" === nx ? "near" : null);
+       Fz = (Oz = nz, pz = jK.c.prepaint_near_v1, "off" === Oz ? null : null !== Oz && void 0 !== Oz ? Oz : "near" === pz ? "near" : null);
```

#### 1535. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17537` → after: `L17852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17852) · [Before (L17537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17537)

```diff
-       null !== Vx && "off" !== Vx && console.log(`[prepaint] ${OO} at ${Math.round(performance.now())} ms`)
+       null !== nz && "off" !== nz && console.log(`[prepaint] ${UU} at ${Math.round(performance.now())} ms`)
```

#### 1536. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17539-L17540` → after: `L17854-L17855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17854-L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17854-L17855) · [Before (L17539-L17540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17539-L17540)

```diff
-     var DX = MO(42409),
-       MX = MO(12684);
+     var Tz = eU(42773),
+       wz = eU(13010);
```

#### 1537. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17561` → after: `L17876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17876) · [Before (L17561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17561)

```diff
-         OX(`starting what waited for the show (${DO})`), (0, VI.unstable_batchedUpdates)(OO)
+         Kz(`starting what waited for the show (${jU})`), (0, UK.unstable_batchedUpdates)(UU)
```

#### 1538. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17568` → after: `L17883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17883) · [Before (L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17568)

```diff
-     const HX = (0, MO(4418).e)() ? (0, SO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(305)]).then((() => MO(55461))))) : null,
+     const Az = (0, eU(4542).d)() ? (0, FU.lazy)((() => Promise.all([eU.e(275), eU.e(320), eU.e(273), eU.e(305)]).then((() => eU(55733))))) : null,
```

#### 1539. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17574` → after: `L17889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17889) · [Before (L17574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17574)

```diff
-             const [DO] = (0, SO.useState)((() => new xO.h(OO, null === bx || OO ? null : TX)));
+             const [jU] = (0, FU.useState)((() => new aU.e(UU, null === Fz || UU ? null : qz)));
```

#### 1540. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17579` → after: `L17894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17894) · [Before (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17579)

```diff
-           [HO] = (0, SO.useState)((() => DO ? null : new DX.e(void 0, void 0, (OO => {
+           [OU] = (0, FU.useState)((() => jU ? null : new Tz.c(void 0, void 0, (UU => {
```

#### 1541. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17582` → after: `L17897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17897) · [Before (L17582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17582)

```diff
-         return (0, SO.useEffect)((() => null === HO ? void 0 : (0, DX.q)(HO)), [HO]), (0, SO.useLayoutEffect)((() => {
+         return (0, FU.useEffect)((() => null === OU ? void 0 : (0, Tz.p)(OU)), [OU]), (0, FU.useLayoutEffect)((() => {
```

#### 1542. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17584` → after: `L17899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17899) · [Before (L17584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17584)

```diff
-         }), [DO, MO, HO]), (0, QO.jsx)(xO.e.Provider, {
+         }), [jU, eU, OU]), (0, qU.jsx)(aU.d.Provider, {
```

#### 1543. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17600` → after: `L17915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17915) · [Before (L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17600)

```diff
-         } = (0, CO.n)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), kO = (0, BL.d)(), aO = Rx(), LO = (0, xO.l)(), gO = (0, SO.useRef)(null), zO = (0, ZO.i)("showKillfeed");
+         } = (0, HU.p)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), TU = (0, bu.e)(), wU = Ya(), uU = (0, aU.k)(), AU = (0, FU.useRef)(null), lU = (0, DU.h)("showKillfeed");
```

#### 1544. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17602` → after: `L17917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17917) · [Before (L17602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17602)

```diff
-             const OO = (0, xO.l)();
+             const UU = (0, aU.k)();
```

#### 1545. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17606` → after: `L17921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17921) · [Before (L17606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17606)

```diff
-             const OO = (0, ZO.i)("inventoryColourOverride");
+             const UU = (0, DU.h)("inventoryColourOverride");
```

#### 1546. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17636` → after: `L17951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17951) · [Before (L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17636)

```diff
-                   null === DO || CO.e.get("isAppSkipped") ? OX(null === DO ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (SO = !0, DO.setAttribute("inert", ""), DO.classList.add(SX[TO]), OX(`drawing ${TO}`), HO = (0, MX.d)((() => {
+                   null === jU || HU.e.get("isAppSkipped") ? Kz(null === jU ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (FU = !0, jU.setAttribute("inert", ""), jU.classList.add(uz[nU]), Kz(`drawing ${nU}`), OU = (0, wz.g)((() => {
```

#### 1547. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17660-L17662` → after: `L17975-L17977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17975-L17977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17975-L17977) · [Before (L17660-L17662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17660-L17662)

```diff
-               children: [(0, QO.jsxs)(DX.i, {
-                 children: [(0, QO.jsx)(tx, {}), (0, QO.jsx)(UH.d, {}), (0, QO.jsx)(eH, {})]
-               }), (0, QO.jsx)(xO.k, {
+               children: [(0, qU.jsxs)(Tz.g, {
+                 children: [(0, qU.jsx)(Uz, {}), (0, qU.jsx)(NO.b, {}), (0, qU.jsx)(ZO, {})]
+               }), (0, qU.jsx)(aU.g, {
```

#### 1548. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17664` → after: `L17979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17979) · [Before (L17664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17664)

```diff
-               }), (0, QO.jsxs)(DX.i, {
+               }), (0, qU.jsxs)(Tz.g, {
```

#### 1549. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17666` → after: `L17981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17981) · [Before (L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17666)

```diff
-               }), (0, QO.jsxs)(DX.i, {
+               }), (0, qU.jsxs)(Tz.g, {
```

#### 1550. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17668` → after: `L17983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17983) · [Before (L17668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17668)

```diff
-               }), (0, QO.jsx)(xO.k, {
+               }), (0, qU.jsx)(aU.g, {
```

#### 1551. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17672` → after: `L17987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17987) · [Before (L17672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17672)

```diff
-               }), (0, QO.jsx)(xO.k, {
+               }), (0, qU.jsx)(aU.g, {
```

#### 1552. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17674` → after: `L17989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17989) · [Before (L17674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17674)

```diff
-               }), (0, QO.jsxs)(DX.i, {
+               }), (0, qU.jsxs)(Tz.g, {
```

#### 1553. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17676-L17680` → after: `L17991-L17995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17991-L17995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17991-L17995) · [Before (L17676-L17680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17676-L17680)

```diff
-               }), null, (0, QO.jsxs)(DX.i, {
-                 children: [(0, QO.jsx)(ig.e, {}), (0, QO.jsx)(Yg.g, {})]
-               }), (0, QO.jsx)(DX.i, {
-                 children: (0, QO.jsx)(zS.m, {})
-               }), (0, QO.jsx)(DX.i, {
+               }), null, (0, qU.jsxs)(Tz.g, {
+                 children: [(0, qU.jsx)(IA.f, {}), (0, qU.jsx)(GA.g, {})]
+               }), (0, qU.jsx)(Tz.g, {
+                 children: (0, qU.jsx)(aF.p, {})
+               }), (0, qU.jsx)(Tz.g, {
```

#### 1554. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17684` → after: `L17999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R17999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L17999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L17999) · [Before (L17684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17684)

```diff
-               }), (0, QO.jsxs)(DX.i, {
+               }), (0, qU.jsxs)(Tz.g, {
```

#### 1555. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17692` → after: `L18007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18007) · [Before (L17692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17692)

```diff
-                   className: qH.o,
+                   className: gO.t,
```

#### 1556. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17697-L17699` → after: `L18012-L18014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18012-L18014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18012-L18014) · [Before (L17697-L17699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17697-L17699)

```diff
-                     children: [(0, QO.jsx)(DX.i, {
-                       children: (0, QO.jsx)(Tg.d, {})
-                     }), (0, QO.jsx)(DX.i, {
+                     children: [(0, qU.jsx)(Tz.g, {
+                       children: (0, qU.jsx)(KA.c, {})
+                     }), (0, qU.jsx)(Tz.g, {
```

#### 1557. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17702` → after: `L18017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18017) · [Before (L17702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17702)

```diff
-                       className: qH.q,
+                       className: gO.x,
```

#### 1558. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17704-L17707` → after: `L18019-L18022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18019-L18022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18019-L18022) · [Before (L17704-L17707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17704-L17707)

```diff
-                       children: [(0, QO.jsx)(DX.i, {
-                         children: (0, QO.jsx)(dI.e, {})
-                       }), HM.featureFlags.useSocialFeatures && (0, QO.jsx)(xO.k, {
-                         children: (0, QO.jsx)(qI.c, {
+                       children: [(0, qU.jsx)(Tz.g, {
+                         children: (0, qU.jsx)(gp.d, {})
+                       }), Oe.featureFlags.useSocialFeatures && (0, qU.jsx)(aU.g, {
+                         children: (0, qU.jsx)(Qp.e, {
```

#### 1559. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17711` → after: `L18026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18026) · [Before (L17711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17711)

```diff
-                     }), HM.featureFlags.useSocialFeatures && (0, QO.jsx)(xO.k, {
+                     }), Oe.featureFlags.useSocialFeatures && (0, qU.jsx)(aU.g, {
```

#### 1560. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17713` → after: `L18028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18028) · [Before (L17713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17713)

```diff
-                     }), HM.featureFlags.useSocialFeatures && (0, QO.jsx)(xO.k, {
+                     }), Oe.featureFlags.useSocialFeatures && (0, qU.jsx)(aU.g, {
```

#### 1561. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17715` → after: `L18030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18030) · [Before (L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17715)

```diff
-                     }), zO && (0, QO.jsx)(xO.k, {
+                     }), lU && (0, qU.jsx)(aU.g, {
```

#### 1562. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17717-L17718` → after: `L18032-L18033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18032-L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18032-L18033) · [Before (L17717-L17718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17717-L17718)

```diff
-                     }), (0, QO.jsx)(DX.i, {
-                       children: (0, QO.jsx)(jx.c, {})
+                     }), (0, qU.jsx)(Tz.g, {
+                       children: (0, qU.jsx)(Ia.e, {})
```

#### 1563. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17722-L17723` → after: `L18037-L18038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18037-L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18037-L18038) · [Before (L17722-L17723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17722-L17723)

```diff
-                     children: (0, QO.jsx)(DX.i, {
-                       children: (0, QO.jsx)(ug.c, {})
+                     children: (0, qU.jsx)(Tz.g, {
+                       children: (0, qU.jsx)(uA.d, {})
```

#### 1564. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17726` → after: `L18041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18041) · [Before (L17726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17726)

```diff
-                 }), (0, QO.jsxs)(DX.i, {
+                 }), (0, qU.jsxs)(Tz.g, {
```

#### 1565. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17736` → after: `L18051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18051) · [Before (L17736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17736)

```diff
-                 children: (0, QO.jsx)(DX.i, {
+                 children: (0, qU.jsx)(Tz.g, {
```

#### 1566. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17742` → after: `L18057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18057) · [Before (L17742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17742)

```diff
-                 children: [(0, QO.jsxs)(xO.k, {
+                 children: [(0, qU.jsxs)(aU.g, {
```

#### 1567. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17744` → after: `L18059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18059) · [Before (L17744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17744)

```diff
-                 }), (0, QO.jsx)(DX.i, {
+                 }), (0, qU.jsx)(Tz.g, {
```

#### 1568. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17753` → after: `L18068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18068) · [Before (L17753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17753)

```diff
-                     children: (0, QO.jsxs)(DX.i, {
+                     children: (0, qU.jsxs)(Tz.g, {
```

#### 1569. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17756` → after: `L18071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18071) · [Before (L17756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17756)

```diff
-                   }), (0, QO.jsx)(DX.i, {
+                   }), (0, qU.jsx)(Tz.g, {
```

#### 1570. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17760` → after: `L18075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18075) · [Before (L17760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17760)

```diff
-                   }), (0, QO.jsx)(DX.i, {
+                   }), (0, qU.jsx)(Tz.g, {
```

#### 1571. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17768` → after: `L18083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18083) · [Before (L17768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17768)

```diff
-               }), uO && (0, QO.jsx)(DX.i, {
+               }), KU && (0, qU.jsx)(Tz.g, {
```

#### 1572. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17772` → after: `L18087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18087) · [Before (L17772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17772)

```diff
-                 ref: zM.k
+                 ref: le.p
```

#### 1573. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17774-L17776` → after: `L18089-L18091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18089-L18091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18089-L18091) · [Before (L17774-L17776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17774-L17776)

```diff
-             }), (0, QO.jsx)(xO.k, {
-               children: (0, QO.jsx)(hg.e, {})
-             }), (0, QO.jsx)(xO.k, {
+             }), (0, qU.jsx)(aU.g, {
+               children: (0, qU.jsx)(CA.d, {})
+             }), (0, qU.jsx)(aU.g, {
```

#### 1574. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17778` → after: `L18093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18093) · [Before (L17778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17778)

```diff
-             }), (0, QO.jsx)(DX.i, {
+             }), (0, qU.jsx)(Tz.g, {
```

#### 1575. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17781` → after: `L18096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18096) · [Before (L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17781)

```diff
-             }), (0, QO.jsx)(DX.i, {
+             }), (0, qU.jsx)(Tz.g, {
```

#### 1576. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17783-L17784` → after: `L18098-L18099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18098-L18099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18098-L18099) · [Before (L17783-L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17783-L17784)

```diff
-               children: (0, QO.jsx)(rg.j, {})
-             }), (0, QO.jsx)(xO.k, {
+               children: (0, qU.jsx)(mA.k, {})
+             }), (0, qU.jsx)(aU.g, {
```

#### 1577. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17793` → after: `L18108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18108) · [Before (L17793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17793)

```diff
-           (0, zO.h)()
+           (0, lU.k)()
```

#### 1578. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17796` → after: `L18111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18111) · [Before (L17796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17796)

```diff
-           clearTimeout(OO), zO.k.vx(!1)
+           clearTimeout(UU), lU.m.uH(!1)
```

#### 1579. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17801-L17804` → after: `L18116-L18119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18116-L18119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18116-L18119) · [Before (L17801-L17804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17801-L17804)

```diff
-         const OO = (0, kO.g)("aimingOverlay", "none");
-         (0, jO.b)();
-         const DO = (0, ZO.l)("middleTextUpper"),
-           MO = (0, ZO.l)("middleTextLower"),
+         const UU = (0, TU.i)("aimingOverlay", "none");
+         (0, XU.e)();
+         const jU = (0, DU.k)("middleTextUpper"),
+           eU = (0, DU.k)("middleTextLower"),
```

#### 1580. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17852` → after: `L18167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18167) · [Before (L17852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17852)

```diff
-                   uO(DO) <= OO ? MO = DO : TO = DO
+                   KU(jU) <= UU ? eU = jU : nU = jU
```

#### 1581. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17874` → after: `L18189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18189) · [Before (L17874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17874)

```diff
-       }(IO, uO, TO, DO.content), (0, TS.e)(HO && DO.hasText, uO, DO.content), (0, QO.jsx)("div", {
+       }(pU, KU, nU, jU.content), (0, pF.g)(OU && jU.hasText, KU, jU.content), (0, qU.jsx)("div", {
```

#### 1582. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17888-L17891` → after: `L18203-L18206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18203-L18206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18203-L18206) · [Before (L17888-L17891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17888-L17891)

```diff
-         const MO = (0, kO.g)("aimingOverlay", "none");
-         (0, jO.b)();
-         const TO = (0, ZO.i)("useInventory"),
-           SO = DO ? 1 : FD.c.scale();
+         const eU = (0, TU.i)("aimingOverlay", "none");
+         (0, XU.e)();
+         const nU = (0, DU.h)("useInventory"),
+           FU = jU ? 1 : kj.b.scale();
```

#### 1583. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17898` → after: `L18213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18213) · [Before (L17898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17898)

```diff
-           children: [(0, QO.jsx)(LO, {}), (0, QO.jsx)(zS.e, {}), (0, QO.jsx)(rx, {}), (0, QO.jsx)(ES, {}), (0, QO.jsx)(xO.k, {
+           children: [(0, qU.jsx)(uU, {}), (0, qU.jsx)(aF.e, {}), (0, qU.jsx)(ba, {}), (0, qU.jsx)(zF, {}), (0, qU.jsx)(aU.g, {
```

#### 1584. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17912` → after: `L18227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18227) · [Before (L17912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17912)

```diff
-         } = (0, UO.E)(), {
+         } = (0, LU.P)(), {
```

#### 1585. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17916-L17917` → after: `L18231-L18232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18231-L18232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18231-L18232) · [Before (L17916-L17917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17916-L17917)

```diff
-         } = (0, CO.n)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
-         (0, jO.b)();
+         } = (0, HU.p)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
+         (0, XU.e)();
```

#### 1586. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17921` → after: `L18236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18236) · [Before (L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17921)

```diff
-         } = (0, pO.d)(), LO = (0, ZO.i)("hideCoordinates"), {
+         } = (0, fU.b)(), uU = (0, DU.h)("hideCoordinates"), {
```

#### 1587. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17924` → after: `L18239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18239) · [Before (L17924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17924)

```diff
-         } = (0, vO.i)("connectedGame"), PO = (0, gO.b)(), [xO, XO] = (0, SO.useState)(null);
+         } = (0, MU.j)("connectedGame"), WU = (0, AU.d)(), [aU, zU] = (0, FU.useState)(null);
```

#### 1588. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17926` → after: `L18241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18241) · [Before (L17926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17926)

```diff
-           aO || hI.d.getFavouriteLobbies(kO).then((OO => {
+           wU || Cp.e.getFavouriteLobbies(TU).then((UU => {
```

#### 1589. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17935` → after: `L18250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18250) · [Before (L17935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17935)

```diff
-               DO.style.setProperty("--InGameHeaderRowsHeight", `${OO.offsetHeight}px`)
+               jU.style.setProperty("--InGameHeaderRowsHeight", `${UU.offsetHeight}px`)
```

#### 1590. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17942` → after: `L18257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18257) · [Before (L17942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17942)

```diff
-             className: IO()(qH.n, {
+             className: pU()(gO.s, {
```

#### 1591. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17954` → after: `L18269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18269) · [Before (L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17954)

```diff
-                   LD.i.toggleFromKey(gD.u)
+                   uj.d.toggleFromKey(Aj.u)
```

#### 1592. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17956` → after: `L18271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18271) · [Before (L17956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17956)

```diff
-                 children: [(0, QO.jsx)(Ku.c, {
+                 children: [(0, qU.jsx)(NK.e, {
```

#### 1593. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17964` → after: `L18279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18279) · [Before (L17964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17964)

```diff
-                 children: [null === PO && (0, QO.jsx)(Ku.c, {}), PO]
+                 children: [null === WU && (0, qU.jsx)(NK.e, {}), WU]
```

#### 1594. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17970` → after: `L18285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18285) · [Before (L17970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17970)

```diff
-               }), (0, Vu.C)(zO) && (0, QO.jsx)(lO.d, {
+               }), (0, UT.u)(lU) && (0, qU.jsx)(GU.f, {
```

#### 1595. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17975` → after: `L18290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18290) · [Before (L17975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17975)

```diff
-                   children: (0, QO.jsx)(KS.y, {
+                   children: (0, qU.jsx)(cF.A, {
```

#### 1596. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17980` → after: `L18295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18295) · [Before (L17980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17980)

```diff
-                         xO.includes(zO) ? (hI.d.unfavouriteLobby(kO, zO).catch((OO => {
+                         aU.includes(lU) ? (Cp.e.unfavouriteLobby(TU, lU).catch((UU => {
```

#### 1597. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L17982` → after: `L18297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18297) · [Before (L17982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L17982)

```diff
-                         })), XO(xO.filter((OO => OO !== zO)))) : (hI.d.favouriteLobby(kO, zO).catch((OO => {
+                         })), zU(aU.filter((UU => UU !== lU)))) : (Cp.e.favouriteLobby(TU, lU).catch((UU => {
```

#### 1598. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18010-L18012` → after: `L18325-L18327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18325-L18327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18325-L18327) · [Before (L18010-L18012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18010-L18012)

```diff
-         (0, jO.b)();
-         const MO = (0, ZO.l)("RightInfoText"),
-           TO = null !== (OO = null === (DO = (0, ZO.i)("survivalOnboarding")) || void 0 === DO ? void 0 : DO.goals) && void 0 !== OO ? OO : null,
+         (0, XU.e)();
+         const eU = (0, DU.k)("RightInfoText"),
+           nU = null !== (UU = null === (jU = (0, DU.h)("survivalOnboarding")) || void 0 === jU ? void 0 : jU.goals) && void 0 !== UU ? UU : null,
```

#### 1599. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18014` → after: `L18329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18329) · [Before (L18014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18014)

```diff
-         (0, PD.r)(HO, ".RightElements");
+         (0, Wj.l)(OU, ".RightElements");
```

#### 1600. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18016` → after: `L18331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18331) · [Before (L18016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18016)

```diff
-           LO = (0, kH.e)(kO, "y", String(MO.hasText)),
+           uU = (0, uO.f)(TU, "y", String(eU.hasText)),
```

#### 1601. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18019` → after: `L18334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18334) · [Before (L18019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18019)

```diff
-           } = (0, CO.n)(["isTouchScreen"]);
+           } = (0, HU.p)(["isTouchScreen"]);
```

#### 1602. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18035` → after: `L18350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18350) · [Before (L18035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18035)

```diff
-                 children: (0, QO.jsx)(aO.d, {
+                 children: (0, qU.jsx)(wU.c, {
```

#### 1603. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18044` → after: `L18359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18359) · [Before (L18044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18044)

```diff
-   42427: (OO, DO, MO) => {
+   42783: (UU, jU, eU) => {
```

#### 1604. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18046` → after: `L18361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18361) · [Before (L18046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18046)

```diff
-       e: () => sO
+       d: () => SU
```

#### 1605. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18048-L18050` → after: `L18363-L18365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18363-L18365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18363-L18365) · [Before (L18048-L18050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18048-L18050)

```diff
-     var TO = MO(63),
-       SO = MO(80),
-       HO = MO(1348),
+     var nU = eU(70),
+       FU = eU(91),
+       OU = eU(1406),
```

#### 1606. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18052-L18069` → after: `L18367-L18384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18367-L18384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18367-L18384) · [Before (L18052-L18069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18052-L18069)

```diff
-       uO = MO(13),
-       kO = MO(6065),
-       aO = MO(18),
-       QO = MO(1489),
-       LO = MO(41813),
-       gO = MO(12691),
-       zO = MO(1410),
-       EO = MO(4486),
-       PO = MO(12639),
-       xO = MO(12669),
-       XO = MO(42376),
-       pO = MO(41934),
-       wO = MO(12684),
-       CO = MO(4882),
-       ZO = MO(1687),
-       KO = MO(748);
- ... (2 more removed lines; see GitHub link above)
+       KU = eU(15),
+       TU = eU(6252),
+       wU = eU(22),
+       qU = eU(1527),
+       uU = eU(42208),
+       AU = eU(13018),
+       lU = eU(1468),
+       JU = eU(4630),
+       WU = eU(12968),
+       aU = eU(13e3),
+       zU = eU(42745),
+       fU = eU(42310),
+       tU = eU(13010),
+       HU = eU(5045),
+       DU = eU(1731),
+       RU = eU(843);
+ ... (2 more added lines; see GitHub link above)
```

#### 1607. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18074` → after: `L18389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18389) · [Before (L18074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18074)

```diff
-       } = (0, QO.E)(), {
+       } = (0, qU.P)(), {
```

#### 1608. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18076` → after: `L18391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18391) · [Before (L18076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18076)

```diff
-       } = (0, zO.d)(), MO = (0, TO.useMemo)((() => (0, PO.m)((0, EO.v)(DO))), [DO, DO.getOwnedCosmeticPacks(), DO.dailyDrop]), HO = (0, TO.useRef)(MO);
+       } = (0, lU.b)(), eU = (0, nU.useMemo)((() => (0, WU.q)((0, JU.p)(jU))), [jU, jU.getOwnedCosmeticPacks(), jU.dailyDrop]), OU = (0, nU.useRef)(eU);
```

#### 1609. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18080` → after: `L18395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18395) · [Before (L18080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18080)

```diff
-         (0, CO.m)();
+         (0, HU.k)();
```

#### 1610. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18082` → after: `L18397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18397) · [Before (L18082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18082)

```diff
-           return OO = (0, ZO.i)("joinWarm"), DO = KO.b.join_wait_prewarm_v1, "on" === OO ? null : "off" === OO ? "joinWarm=off" : "join_waits" === DO ? null : "control arm";
+           return UU = (0, DU.i)("joinWarm"), jU = RU.c.join_wait_prewarm_v1, "on" === UU ? null : "off" === UU ? "joinWarm=off" : "join_waits" === jU ? null : "control arm";
```

#### 1611. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18085` → after: `L18400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18400) · [Before (L18085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18085)

```diff
-         if (null !== OO) return void(0, gO.A)(OO);
+         if (null !== UU) return void(0, AU.D)(UU);
```

#### 1612. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18094` → after: `L18409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18409) · [Before (L18094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18094)

```diff
-         const AO = () => !TO && (0, LO.i)() && !uO.e.get("isAppSkipped"),
+         const cU = () => !nU && (0, uU.g)() && !KU.e.get("isAppSkipped"),
```

#### 1613. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18096` → after: `L18411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18411) · [Before (L18096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18096)

```diff
-             const OO = (0, PO.h)(HO.current),
+             const UU = (0, WU.g)(OU.current),
```

#### 1614. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18103` → after: `L18418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18418) · [Before (L18103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18103)

```diff
-               UO = MO, (0, wO.e)(OO, wO.b, {
+               LU = eU, (0, tU.i)(UU, tU.d, {
```

#### 1615. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18114-L18116` → after: `L18429-L18431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18429-L18431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18429-L18431) · [Before (L18114-L18116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18114-L18116)

```diff
-               const DO = (0, PO.k)(HO.current),
-                 TO = DO >= 0 && !(0, CO.n)("emote wheel highlight");
-               if (!(0, CO.n)("emote wheel closed") || TO && !zO) return {
+               const jU = (0, WU.o)(OU.current),
+                 nU = jU >= 0 && !(0, HU.m)("emote wheel highlight");
+               if (!(0, HU.m)("emote wheel closed") || nU && !lU) return {
```

#### 1616. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18131` → after: `L18446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18446) · [Before (L18131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18131)

```diff
-             const TO = (0, XO.m)("all");
+             const nU = (0, zU.r)("all");
```

#### 1617. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18135` → after: `L18450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18450) · [Before (L18135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18135)

```diff
-                 look: (0, CO.e)(XO.l[TO][0]),
+                 look: (0, HU.c)(zU.o[nU][0]),
```

#### 1618. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18147` → after: `L18462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18462) · [Before (L18147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18147)

```diff
-                   jL: !1,
+                   ru: !1,
```

#### 1619. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18149` → after: `L18464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18464) · [Before (L18149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18149)

```diff
-                 })), IO && HO(), (0, gO.y)(OO.look, IO ? "drawn" : "cut short as the join's waits closed", performance.now() - MO), DO(), SO = !1
+                 })), pU && OU(), (0, AU.z)(UU.look, pU ? "drawn" : "cut short as the join's waits closed", performance.now() - eU), jU(), FU = !1
```

#### 1620. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18154` → after: `L18469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18469) · [Before (L18154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18154)

```diff
-               jL: !0,
+               ru: !0,
```

#### 1621. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18156` → after: `L18471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18471) · [Before (L18156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18156)

```diff
-             })), IO = (0, wO.d)((() => {
+             })), pU = (0, tU.g)((() => {
```

#### 1622. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18172` → after: `L18487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18487) · [Before (L18172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18172)

```diff
-             SO = !0, IO = (0, wO.k)(wO.i, (OO => {
+             FU = !0, pU = (0, tU.q)(tU.m, (UU => {
```

#### 1623. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18185` → after: `L18500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18500) · [Before (L18185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18185)

```diff
-         (0, wO.e)(Object.values(pO.b), XO.d, {
+         (0, tU.i)(Object.values(fU.d), zU.d, {
```

#### 1624. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18190-L18192` → after: `L18505-L18507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18505-L18507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18505-L18507) · [Before (L18190-L18192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18190-L18192)

```diff
-         const fO = (0, LO.l)((() => {
-             clearTimeout(MO), (0, LO.i)() ? iO() : MO = setTimeout((() => {
-               (0, LO.i)() || WO()
+         const YU = (0, uU.k)((() => {
+             clearTimeout(eU), (0, uU.g)() ? BU() : eU = setTimeout((() => {
+               (0, uU.g)() || rU()
```

#### 1625. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18195-L18196` → after: `L18510-L18511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18510-L18511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18510-L18511) · [Before (L18195-L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18195-L18196)

```diff
-           NO = kO.b.onShownPackChange(CO.m),
-           lO = aO.k.subscribe("appManagerUpdated|isAppSkipped", (OO => {
+           IU = TU.e.onShownPackChange(HU.k),
+           GU = wU.m.subscribe("appManagerUpdated|isAppSkipped", (UU => {
```

#### 1626. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18200` → after: `L18515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18515) · [Before (L18200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18200)

```diff
-           TO = !0, clearTimeout(MO), fO(), NO(), aO.k.unsubscribe(lO), YO()
+           nU = !0, clearTimeout(eU), YU(), IU(), wU.m.unsubscribe(GU), ZU()
```

#### 1627. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18206-L18207` → after: `L18521-L18522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18521-L18522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18521-L18522) · [Before (L18206-L18207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18206-L18207)

```diff
-           centreLabel: (0, PO.i)(MO, IO.highlightSlotIdx, OO)
-         }), document.body), null !== RO && (0, UO.jsx)(XO.g, {
+           centreLabel: (0, WU.j)(eU, pU.highlightSlotIdx, UU)
+         }), document.body), null !== NU && (0, LU.jsx)(zU.h, {
```

#### 1628. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18225` → after: `L18540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18540) · [Before (L18225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18225)

```diff
-         className: IO()((0, PO.j)({
+         className: pU()((0, WU.k)({
```

#### 1629. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18227` → after: `L18542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18542) · [Before (L18227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18227)

```diff
-           closedDrawing: MO.jL,
+           closedDrawing: eU.ru,
```

#### 1630. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18239` → after: `L18554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18554) · [Before (L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18239)

```diff
-   42416: (OO, DO, MO) => {
+   42775: (UU, jU, eU) => {
```

#### 1631. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18241` → after: `L18556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18556) · [Before (L18241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18241)

```diff
-       d: () => RO
+       c: () => NU
```

#### 1632. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18243-L18249` → after: `L18558-L18564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18558-L18564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18558-L18564) · [Before (L18243-L18249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18243-L18249)

```diff
-     var TO = MO(63),
-       SO = MO(42424),
-       HO = MO(2558),
-       IO = MO(2783),
-       uO = MO(654),
-       kO = MO(18),
-       aO = MO(1348),
+     var nU = eU(70),
+       FU = eU(42778),
+       OU = eU(2648),
+       pU = eU(2888),
+       KU = eU(763),
+       TU = eU(22),
+       wU = eU(1406),
```

#### 1633. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18251-L18265` → after: `L18566-L18580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18566-L18580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18566-L18580) · [Before (L18251-L18265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18251-L18265)

```diff
-       LO = MO(41879),
-       gO = MO(4853),
-       zO = MO(5443),
-       EO = MO(4872),
-       PO = MO(4860),
-       xO = MO(6593),
-       XO = MO(41887),
-       pO = MO(13),
-       wO = MO(2661),
-       CO = MO(4189),
-       ZO = MO(372),
-       KO = MO(7851),
-       UO = MO(2654),
-       sO = MO(96),
-       AO = MO(1386);
+       uU = eU(42275),
+       AU = eU(5010),
+       lU = eU(5618),
+       JU = eU(5037),
+       WU = eU(5019),
+       aU = eU(6768),
+       zU = eU(42278),
+       fU = eU(15),
+       tU = eU(2746),
+       HU = eU(4290),
+       DU = eU(448),
+       RU = eU(8114),
+       LU = eU(2742),
+       SU = eU(113),
+       cU = eU(1435);
```

#### 1634. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18267-L18270` → after: `L18582-L18585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18582-L18585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18582-L18585) · [Before (L18267-L18270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18267-L18270)

```diff
-       const OO = (0, SO.e)(),
-         DO = (0, UO.i)("players"),
-         MO = (0, UO.i)("lobbyLeaderboardRows"),
-         IO = (0, UO.i)("hiddenPlayerNames"),
+       const UU = (0, FU.c)(),
+         jU = (0, LU.j)("players"),
+         eU = (0, LU.j)("lobbyLeaderboardRows"),
+         pU = (0, LU.j)("hiddenPlayerNames"),
```

#### 1635. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18273` → after: `L18588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18588) · [Before (L18273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18273)

```diff
-       if ((0, TO.useEffect)((() => (0, wO.b)((() => {
+       if ((0, nU.useEffect)((() => (0, tU.d)((() => {
```

#### 1636. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18294` → after: `L18609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18609) · [Before (L18294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18294)

```diff
-           if ("string" == typeof SO && "string" == typeof HO ? IO = SO.localeCompare(HO) : "number" == typeof SO && "number" == typeof HO ? IO = SO - HO : "number" == typeof SO && "string" == typeof HO ? IO = 1 : "string" == typeof SO && "number" == typeof HO && (IO = -1), IO) re … [truncated]
+           if ("string" == typeof FU && "string" == typeof OU ? pU = FU.localeCompare(OU) : "number" == typeof FU && "number" == typeof OU ? pU = FU - OU : "number" == typeof FU && "string" == typeof OU ? pU = 1 : "string" == typeof FU && "number" == typeof OU && (pU = -1), pU) re … [truncated]
```

#### 1637. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18304-L18305` → after: `L18619-L18620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18619-L18620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18619-L18620) · [Before (L18304-L18305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18304-L18305)

```diff
-         } = DO.byId[TO], IO = [], kO = null !== (sO = null === (RO = MO[TO]) || void 0 === RO || null === (eO = RO.tags) || void 0 === eO ? void 0 : eO.flatMap((OO => 0 === OO.length ? OO : [...OO, String.fromCharCode(8198)]))) && void 0 !== sO ? sO : [];
-         IO.push(...kO), IO.push(...(0, ZO.s)(SO, OO, (null === HO || void 0 === HO ? void 0 : HO.nameColour) === uO.c || null === HO || void 0 === HO ? void 0 : HO.nameColour)), PO[TO] ??= {}, PO[TO].name = IO
+         } = jU.byId[nU], pU = [], TU = null !== (SU = null === (NU = eU[nU]) || void 0 === NU || null === (oU = NU.tags) || void 0 === oU ? void 0 : oU.flatMap((UU => 0 === UU.length ? UU : [...UU, String.fromCharCode(8198)]))) && void 0 !== SU ? SU : [];
+         pU.push(...TU), pU.push(...(0, DU.m)(FU, UU, (null === OU || void 0 === OU ? void 0 : OU.nameColour) === KU.e || null === OU || void 0 === OU ? void 0 : OU.nameColour)), WU[nU] ??= {}, WU[nU].name = pU
```

#### 1638. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18317` → after: `L18632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18632) · [Before (L18317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18317)

```diff
-               children: [SO && (0, AO.jsx)(CO.e, {
+               children: [FU && (0, cU.jsx)(HU.b, {
```

#### 1639. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18319` → after: `L18634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18634) · [Before (L18319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18319)

```diff
-               }), " ", (0, AO.jsx)(HO.d, {
+               }), " ", (0, cU.jsx)(OU.c, {
```

#### 1640. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18321` → after: `L18636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18636) · [Before (L18321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18321)

```diff
-                 friendBadgeFor: (0, wO.d)(TO, IO) ? TO : void 0
+                 friendBadgeFor: (0, tU.e)(nU, pU) ? nU : void 0
```

#### 1641. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18325` → after: `L18640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18640) · [Before (L18325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18325)

```diff
-           return (0, AO.jsx)(HO.d, {
+           return (0, cU.jsx)(OU.c, {
```

#### 1642. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18339-L18340` → after: `L18654-L18655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18654-L18655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18654-L18655) · [Before (L18339-L18340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18339-L18340)

```diff
-             children: (0, AO.jsx)(HO.d, {
-               text: null !== (MO = OO[DO].displayName) && void 0 !== MO ? MO : ""
+             children: (0, cU.jsx)(OU.c, {
+               text: null !== (eU = UU[jU].displayName) && void 0 !== eU ? eU : ""
```

#### 1643. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18380` → after: `L18695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18695) · [Before (L18380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18380)

```diff
-         KO = (0, TO.useMemo)((() => (0, IO.c)(ZO, (OO => CSS.supports("color", OO)))), [ZO]),
+         RU = (0, nU.useMemo)((() => (0, pU.d)(DU, (UU => CSS.supports("color", UU)))), [DU]),
```

#### 1644. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18392` → after: `L18707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18707) · [Before (L18392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18392)

```diff
-               OO.style.backgroundSize = `${TO}px 100%`, OO.style.backgroundPosition = SO[0] - SO[DO] + "px 0"
+               UU.style.backgroundSize = `${nU}px 100%`, UU.style.backgroundPosition = FU[0] - FU[jU] + "px 0"
```

#### 1645. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18409` → after: `L18724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18724) · [Before (L18409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18409)

```diff
-             kO.k.kL("OpenReportMenu", {
+             TU.m.Au("OpenReportMenu", {
```

#### 1646. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18412` → after: `L18727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18727) · [Before (L18412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18412)

```diff
-               xu: null,
+               DK: null,
```

#### 1647. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18418` → after: `L18733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18733) · [Before (L18418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18418)

```diff
-           ...(0, zO.j)(DO, MO),
+           ...(0, lU.i)(jU, eU),
```

#### 1648. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18431` → after: `L18746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18746) · [Before (L18431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18431)

```diff
-         [gO.g]: HO || void 0,
+         [AU.e]: OU || void 0,
```

#### 1649. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18436` → after: `L18751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18751) · [Before (L18436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18436)

```diff
-             anchor: null !== (OO = CO.current.querySelector(".PlayerPfpAndName")) && void 0 !== OO ? OO : CO.current
+             anchor: null !== (UU = HU.current.querySelector(".PlayerPfpAndName")) && void 0 !== UU ? UU : HU.current
```

#### 1650. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18440` → after: `L18755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18755) · [Before (L18440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18440)

```diff
-           (0, EO.h)(CO, OO, iO(), pO.e.get("isTouchScreen"))
+           (0, JU.e)(HU, UU, BU(), fU.e.get("isTouchScreen"))
```

#### 1651. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18443` → after: `L18758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18758) · [Before (L18443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18443)

```diff
-           (0, PO.e)(OO, (() => (0, zO.j)(DO, MO).playerSocialPreview))
+           (0, WU.b)(UU, (() => (0, lU.i)(jU, eU).playerSocialPreview))
```

#### 1652. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18464` → after: `L18779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18779) · [Before (L18464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18464)

```diff
-           }, ...null === MO || sO.featureFlags.useSocialFeatures ? [] : (0, xO.d)(null, MO)]
+           }, ...null === eU || SU.featureFlags.useSocialFeatures ? [] : (0, aU.b)(null, eU)]
```

#### 1653. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18469` → after: `L18784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18784) · [Before (L18469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18469)

```diff
-   42071: (OO, DO, MO) => {
+   42452: (UU, jU, eU) => {
```

#### 1654. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18474` → after: `L18789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18789) · [Before (L18474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18474)

```diff
-       h: () => wO
+       k: () => tU
```

#### 1655. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18476` → after: `L18791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18791) · [Before (L18476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18476)

```diff
-     var TO = MO(1348),
+     var nU = eU(1406),
```

#### 1656. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18478-L18485` → after: `L18793-L18800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18793-L18800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18793-L18800) · [Before (L18478-L18485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18478-L18485)

```diff
-       HO = MO(1489),
-       IO = MO(2654),
-       uO = MO(1844),
-       kO = MO(4189),
-       aO = MO(2558),
-       QO = MO(42068),
-       LO = MO(42078),
-       gO = MO(7765);
+       OU = eU(1527),
+       pU = eU(2742),
+       KU = eU(1899),
+       TU = eU(4290),
+       wU = eU(2648),
+       qU = eU(42446),
+       uU = eU(42458),
+       AU = eU(8004);
```

#### 1657. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18511` → after: `L18826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18826) · [Before (L18511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18511)

```diff
-     var pO = MO(1386);
+     var fU = eU(1435);
```

#### 1658. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18516` → after: `L18831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18831) · [Before (L18516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18516)

```diff
-         xL: MO,
+         Hu: eU,
```

#### 1659. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18525` → after: `L18840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18840) · [Before (L18525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18525)

```diff
-         children: [void 0 !== SO && (0, pO.jsx)(aO.d, {
+         children: [void 0 !== FU && (0, fU.jsx)(wU.c, {
```

#### 1660. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18537` → after: `L18852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18852) · [Before (L18537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18537)

```diff
-       } = (0, HO.E)();
+       } = (0, OU.P)();
```

#### 1661. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18550` → after: `L18865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18865) · [Before (L18550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18550)

```diff
-       } = (0, HO.E)();
+       } = (0, OU.P)();
```

#### 1662. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18563` → after: `L18878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18878) · [Before (L18563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18563)

```diff
-         if (DO.xL.teams || OO.rows.length <= KO) return [{
+         if (jU.Hu.teams || UU.rows.length <= RU) return [{
```

#### 1663. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18569` → after: `L18884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18884) · [Before (L18569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18569)

```diff
-           key: `${OO.team}-1`,
+           key: `${UU.team}-1`,
```

#### 1664. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18575` → after: `L18890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18890) · [Before (L18575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18575)

```diff
-           key: `${OO.team}-2`,
+           key: `${UU.team}-2`,
```

#### 1665. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18601` → after: `L18916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18916) · [Before (L18601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18601)

```diff
-       } = (0, HO.E)(), gO = (0, IO.i)("players"), {
+       } = (0, OU.P)(), AU = (0, pU.j)("players"), {
```

#### 1666. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18603` → after: `L18918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18918) · [Before (L18603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18603)

```diff
-       } = MO.xL, EO = !MO.xL.teams;
+       } = eU.Hu, JU = !eU.Hu.teams;
```

#### 1667. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18609` → after: `L18924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18924) · [Before (L18609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18609)

```diff
-           "--teamColour": null !== (DO = TO.colour) && void 0 !== DO ? DO : void 0
+           "--teamColour": null !== (jU = nU.colour) && void 0 !== jU ? jU : void 0
```

#### 1668. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18618` → after: `L18933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18933) · [Before (L18618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18618)

```diff
-                   xL: MO.xL,
+                   Hu: eU.Hu,
```

#### 1669. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18620` → after: `L18935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18935) · [Before (L18620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18620)

```diff
-                 }), TO.won && (0, pO.jsx)(uO.b, {
+                 }), nU.won && (0, fU.jsx)(KU.c, {
```

#### 1670. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18625` → after: `L18940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18940) · [Before (L18625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18625)

```diff
-               children: (0, pO.jsx)(LO.d, {
+               children: (0, fU.jsx)(uU.b, {
```

#### 1671. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18632` → after: `L18947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18947) · [Before (L18632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18632)

```diff
-             const DO = (0, QO.i)(OO, gO.byId);
+             const jU = (0, qU.o)(UU, AU.byId);
```

#### 1672. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18645` → after: `L18960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18960) · [Before (L18645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18645)

```diff
-                     children: !0 === OO.left ? null : (0, QO.g)(OO)
+                     children: !0 === UU.left ? null : (0, qU.l)(UU)
```

#### 1673. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18648` → after: `L18963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18963) · [Before (L18648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18648)

```diff
-                     children: DO && (0, pO.jsx)(kO.e, {
+                     children: jU && (0, fU.jsx)(TU.b, {
```

#### 1674. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18663` → after: `L18978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18978) · [Before (L18663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18663)

```diff
-                   children: null !== (MO = OO.stats[DO.key]) && void 0 !== MO ? MO : 0
+                   children: null !== (eU = UU.stats[jU.key]) && void 0 !== eU ? eU : 0
```

#### 1675. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18672` → after: `L18987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18987) · [Before (L18672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18672)

```diff
-   42078: (OO, DO, MO) => {
+   42458: (UU, jU, eU) => {
```

#### 1676. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18674` → after: `L18989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18989) · [Before (L18674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18674)

```diff
-       d: () => kO
+       b: () => TU
```

#### 1677. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18676-L18679` → after: `L18991-L18994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R18991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L18991-L18994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L18991-L18994) · [Before (L18676-L18679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18676-L18679)

```diff
-     var TO = MO(1844),
-       SO = MO(2743),
-       HO = MO(2558),
-       IO = MO(1386);
+     var nU = eU(1899),
+       FU = eU(2841),
+       OU = eU(2648),
+       pU = eU(1435);
```

#### 1678. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18688` → after: `L19003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19003) · [Before (L18688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18688)

```diff
-         children: (0, IO.jsx)(SO.e, {
+         children: (0, pU.jsx)(FU.c, {
```

#### 1679. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18692` → after: `L19007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19007) · [Before (L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18692)

```diff
-       }) : (0, IO.jsx)(TO.b, {
+       }) : (0, pU.jsx)(nU.c, {
```

#### 1680. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18708` → after: `L19023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19023) · [Before (L18708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18708)

```diff
-           children: (0, IO.jsx)(HO.d, {
+           children: (0, pU.jsx)(OU.c, {
```

#### 1681. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18715` → after: `L19030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19030) · [Before (L18715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18715)

```diff
-   42068: (OO, DO, MO) => {
+   42446: (UU, jU, eU) => {
```

#### 1682. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18721-L18722` → after: `L19034-L19037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19034-L19037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19034-L19037) · [Before (L18721-L18722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18721-L18722)

```diff
-       i: () => gO,
-       k: () => IO
+       j: () => wU,
+       l: () => qU,
+       o: () => AU,
+       s: () => pU
```

#### 1683. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18724-L18725` → after: `L19039-L19040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19039-L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19039-L19040) · [Before (L18724-L18725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18724-L18725)

```diff
-     var TO = MO(390),
-       SO = MO(7195);
+     var nU = eU(474),
+       FU = eU(7361);
```

#### 1684. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18745` → after: `L19060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19060) · [Before (L18745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18745)

```diff
-             colour: OO.teams && null !== MO.team && null !== (uO = (0, TO.wb)(MO.team)) && void 0 !== uO ? uO : null
+             colour: UU.teams && null !== eU.team && null !== (KU = (0, nU.ob)(eU.team)) && void 0 !== KU ? KU : null
```

#### 1685. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18748` → after: `L19063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19063) · [Before (L18748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18748)

```diff
-         uO = null !== (MO = IO.find((OO => OO.isLocal))) && void 0 !== MO ? MO : null,
+         KU = null !== (eU = pU.find((UU => UU.isLocal))) && void 0 !== eU ? eU : null,
```

#### 1686. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18753` → after: `L19068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19068) · [Before (L18753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18753)

```diff
-             const OO = null !== (MO = TO.team) && void 0 !== MO ? MO : "";
+             const UU = null !== (eU = nU.team) && void 0 !== eU ? eU : "";
```

#### 1687. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18770` → after: `L19085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19085) · [Before (L18770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18770)

```diff
-         xL: OO,
+         Hu: UU,
```

#### 1688. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18800` → after: `L19115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19115) · [Before (L18800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18800)

```diff
-       return null !== (DO = OO.place) && void 0 !== DO ? DO : OO.index + 1
+       return null !== (jU = UU.place) && void 0 !== jU ? jU : UU.index + 1
```

#### 1689. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18806` → after: `L19121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19121) · [Before (L18806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18806)

```diff
-       return HO ? Object.entries((0, SO.j)(HO)) : null !== (TO = OO.cosmetics) && void 0 !== TO ? TO : []
+       return OU ? Object.entries((0, FU.l)(OU)) : null !== (nU = UU.cosmetics) && void 0 !== nU ? nU : []
```

#### 1690. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18820` → after: `L19135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19135) · [Before (L18820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18820)

```diff
-           return 0 !== (null !== (MO = DO.stats[OO.key]) && void 0 !== MO ? MO : 0)
+           return 0 !== (null !== (eU = jU.stats[UU.key]) && void 0 !== eU ? eU : 0)
```

#### 1691. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18825` → after: `L19140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19140) · [Before (L18825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18825)

```diff
-   42363: (OO, DO, MO) => {
+   42724: (UU, jU, eU) => {
```

#### 1692. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18828` → after: `L19143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19143) · [Before (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18828)

```diff
-       g: () => CO
+       f: () => HU
```

#### 1693. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18830-L18841` → after: `L19145-L19156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19145-L19156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19145-L19156) · [Before (L18830-L18841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18830-L18841)

```diff
-     var TO = MO(3944),
-       SO = MO(1926),
-       HO = MO(63),
-       IO = MO(9426),
-       uO = MO(3913),
-       kO = MO(1609),
-       aO = MO(2601),
-       QO = MO(2558),
-       LO = MO(1940),
-       gO = MO(1489),
-       zO = MO(42365),
-       EO = MO(1348),
+     var nU = eU(4048),
+       FU = eU(1970),
+       OU = eU(70),
+       pU = eU(9768),
+       KU = eU(4011),
+       TU = eU(1666),
+       wU = eU(2690),
+       qU = eU(2648),
+       uU = eU(1979),
+       AU = eU(1527),
+       lU = eU(42733),
+       JU = eU(1406),
```

#### 1694. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18843-L18846` → after: `L19158-L19161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19158-L19161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19158-L19161) · [Before (L18843-L18846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18843-L18846)

```diff
-       xO = MO(1770),
-       XO = MO(1844),
-       pO = MO(1579),
-       wO = MO(1386);
+       aU = eU(1812),
+       zU = eU(1899),
+       fU = eU(1637),
+       tU = eU(1435);
```

#### 1695. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18852` → after: `L19167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19167) · [Before (L18852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18852)

```diff
-       } = (0, gO.E)(), [DO, MO] = (0, HO.useState)(!1), [EO, ZO] = (0, HO.useState)(null), [UO, sO] = (0, HO.useState)(1), [AO, RO] = (0, HO.useState)(!1), [jO, eO] = (0, HO.useState)(!1), yO = (0, HO.useRef)(0), iO = (0, HO.useRef)(!1), YO = (0, HO.useRef)(!1), WO = (0, HO.useRe … [truncated]
+       } = (0, AU.P)(), [jU, eU] = (0, OU.useState)(!1), [JU, DU] = (0, OU.useState)(null), [LU, SU] = (0, OU.useState)(1), [cU, NU] = (0, OU.useState)(!1), [XU, oU] = (0, OU.useState)(!1), EU = (0, OU.useRef)(0), BU = (0, OU.useRef)(!1), ZU = (0, OU.useRef)(!1), rU = (0, OU.useRe … [truncated]
```

#### 1696. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18855-L18856` → after: `L19170-L19171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19170-L19171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19170-L19171) · [Before (L18855-L18856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18855-L18856)

```diff
-         const OO = null !== EO && void 0 !== EO ? EO : "Rested Speed";
-         aO.gameBridge.send("wakeUp", jO ? OO : null), fO.current = null, MO(!1), ZO(null), sO(1), RO(!1), eO(!1)
+         const UU = null !== JU && void 0 !== JU ? JU : "Rested Speed";
+         wU.gameBridge.send("wakeUp", XU ? UU : null), YU.current = null, eU(!1), DU(null), SU(1), NU(!1), oU(!1)
```

#### 1697. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18865-L18867` → after: `L19180-L19182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19180-L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19180-L19182) · [Before (L18865-L18867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18865-L18867)

```diff
-             if (zO.c.leafBeds.includes(OO)) return console.log(`Found leaf bed: ${OO}`), 1;
-             if (zO.c.woolBeds.includes(OO)) return console.log(`Found woold bed: ${OO}`), 2;
-             if (zO.c.strongBeds.includes(OO)) return console.log(`Found strong bed ${OO}`), 3
+             if (lU.e.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
+             if (lU.e.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
+             if (lU.e.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
```

#### 1698. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18872` → after: `L19187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19187) · [Before (L18872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18872)

```diff
-         (0, kO.p)(CO)
+         (0, TU.z)(HU)
```

#### 1699. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18874` → after: `L19189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19189) · [Before (L18874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18874)

```diff
-         DO ? (0, kO.s)(CO) : ((0, kO.p)(CO), iO.current && (aO.gameBridge.send("setCameraZoom", yO.current), iO.current = !1))
+         jU ? (0, TU.B)(HU) : ((0, TU.z)(HU), BU.current && (wU.gameBridge.send("setCameraZoom", EU.current), BU.current = !1))
```

#### 1700. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18893` → after: `L19208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19208) · [Before (L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18893)

```diff
-                 ha: EO,
+                 mw: JU,
```

#### 1701. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18897` → after: `L19212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19212) · [Before (L18897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18897)

```diff
-                   children: [(0, wO.jsx)(QO.d, {
+                   children: [(0, tU.jsx)(qU.c, {
```

#### 1702. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18901` → after: `L19216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19216) · [Before (L18901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18901)

```diff
-                   }), uO.g[DO].shortName]
+                   }), KU.d[jU].shortName]
```

#### 1703. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18904-L18905` → after: `L19219-L19220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19219-L19220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19219-L19220) · [Before (L18904-L18905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18904-L18905)

```diff
-                   children: OO(uO.g[DO].description, {
-                     time: uO.g[DO].effectLevelDurations[UO] / 6e4
+                   children: UU(KU.d[jU].description, {
+                     time: KU.d[jU].effectLevelDurations[LU] / 6e4
```

#### 1704. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18922` → after: `L19237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19237) · [Before (L18922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18922)

```diff
-                   children: [(0, wO.jsx)(XO.b, {
+                   children: [(0, tU.jsx)(zU.c, {
```

#### 1705. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18932` → after: `L19247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19247) · [Before (L18932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18932)

```diff
-                   children: (0, wO.jsx)(QO.d, {
+                   children: (0, tU.jsx)(qU.c, {
```

#### 1706. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18941` → after: `L19256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19256) · [Before (L18941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18941)

```diff
-                   children: (0, wO.jsx)(QO.d, {
+                   children: (0, tU.jsx)(qU.c, {
```

#### 1707. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18950` → after: `L19265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19265) · [Before (L18950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18950)

```diff
-                   children: (0, wO.jsx)(QO.d, {
+                   children: (0, tU.jsx)(qU.c, {
```

#### 1708. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18966` → after: `L19281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19281) · [Before (L18966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18966)

```diff
-         ha: TO,
+         mw: nU,
```

#### 1709. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18969` → after: `L19284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19284) · [Before (L18969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18969)

```diff
-       return MO === TO ? (0, wO.jsx)(LO.m, {
+       return eU === nU ? (0, tU.jsx)(uU.o, {
```

#### 1710. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18982` → after: `L19297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19297) · [Before (L18982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18982)

```diff
-   7851: (OO, DO, MO) => {
+   8114: (UU, jU, eU) => {
```

#### 1711. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18986-L18987` → after: `L19301-L19302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19301-L19302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19301-L19302) · [Before (L18986-L18987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18986-L18987)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
+     var nU = eU(70),
+       FU = eU(1406),
```

#### 1712. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L18989` → after: `L19304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19304) · [Before (L18989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L18989)

```diff
-       IO = MO(1386);
+       pU = eU(1435);
```

#### 1713. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19015` → after: `L19330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19330) · [Before (L19015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19015)

```diff
-   42124: (OO, DO, MO) => {
+   42501: (UU, jU, eU) => {
```

#### 1714. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19017` → after: `L19332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19332) · [Before (L19017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19017)

```diff
-       d: () => IO
+       e: () => pU
```

#### 1715. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19019-L19021` → after: `L19334-L19336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19334-L19336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19334-L19336) · [Before (L19019-L19021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19019-L19021)

```diff
-     var TO = MO(12559),
-       SO = MO(2654),
-       HO = MO(1926);
+     var nU = eU(12896),
+       FU = eU(2742),
+       OU = eU(1970);
```

#### 1716. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19029` → after: `L19344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19344) · [Before (L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19029)

```diff
-   42173: (OO, DO, MO) => {
+   42545: (UU, jU, eU) => {
```

#### 1717. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19031` → after: `L19346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19346) · [Before (L19031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19031)

```diff
-       d: () => LO
+       c: () => uU
```

#### 1718. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19033-L19034` → after: `L19348-L19349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19348-L19349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19348-L19349) · [Before (L19033-L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19033-L19034)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
+     var nU = eU(70),
+       FU = eU(1406),
```

#### 1719. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19036-L19040` → after: `L19351-L19355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19351-L19355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19351-L19355) · [Before (L19036-L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19036-L19040)

```diff
-       IO = MO(2236),
-       uO = MO(1940),
-       kO = MO(1951),
-       aO = MO(1844),
-       QO = MO(1386);
+       pU = eU(2351),
+       KU = eU(1979),
+       TU = eU(1985),
+       wU = eU(1899),
+       qU = eU(1435);
```

#### 1720. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19074-L19075` → after: `L19389-L19390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19389-L19390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19389-L19390) · [Before (L19074-L19075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19074-L19075)

```diff
-           className: HO()("AddFriendBodyOverlay", `AddFriendBodyOverlay${PO}`),
-           children: ["Loading" === PO && (0, QO.jsx)(kO.c, {}), "Success" === PO && (0, QO.jsx)(aO.b, {
+           className: OU()("AddFriendBodyOverlay", `AddFriendBodyOverlay${WU}`),
+           children: ["Loading" === WU && (0, qU.jsx)(TU.e, {}), "Success" === WU && (0, qU.jsx)(wU.c, {
```

#### 1721. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19080` → after: `L19395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19395) · [Before (L19080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19080)

```diff
-           children: [(0, QO.jsx)(IO.b, {
+           children: [(0, qU.jsx)(pU.c, {
```

#### 1722. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19095` → after: `L19410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19410) · [Before (L19095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19095)

```diff
-             children: [(0, QO.jsx)(aO.b, {
+             children: [(0, qU.jsx)(wU.c, {
```

#### 1723. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19103` → after: `L19418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19418) · [Before (L19103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19103)

```diff
-   42152: (OO, DO, MO) => {
+   42524: (UU, jU, eU) => {
```

#### 1724. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19105` → after: `L19420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19420) · [Before (L19105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19105)

```diff
-       e: () => LO
+       d: () => uU
```

#### 1725. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19107-L19108` → after: `L19422-L19423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19422-L19423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19422-L19423) · [Before (L19107-L19108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19107-L19108)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
+     var nU = eU(70),
+       FU = eU(1406),
```

#### 1726. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19110-L19112` → after: `L19425-L19427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19425-L19427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19425-L19427) · [Before (L19110-L19112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19110-L19112)

```diff
-       IO = MO(1489),
-       uO = MO(1844),
-       kO = MO(1386);
+       pU = eU(1527),
+       KU = eU(1899),
+       TU = eU(1435);
```

#### 1727. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19128` → after: `L19443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19443) · [Before (L19128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19128)

```diff
-       } = (0, IO.E)(), LO = (0, TO.useRef)([]);
+       } = (0, pU.P)(), uU = (0, nU.useRef)([]);
```

#### 1728. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19157` → after: `L19472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19472) · [Before (L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19157)

```diff
-               children: (0, kO.jsx)(uO.b, {
+               children: (0, TU.jsx)(KU.c, {
```

#### 1729. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19164` → after: `L19479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19479) · [Before (L19164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19164)

```diff
-                 children: SO(`worldSocial:${OO}`)
+                 children: FU(`worldSocial:${UU}`)
```

#### 1730. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19167` → after: `L19482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19482) · [Before (L19167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19167)

```diff
-                 children: SO(`worldSocial:${OO}Description`)
+                 children: FU(`worldSocial:${UU}Description`)
```

#### 1731. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19175` → after: `L19490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19490) · [Before (L19175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19175)

```diff
-   42169: (OO, DO, MO) => {
+   42538: (UU, jU, eU) => {
```

#### 1732. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19179-L19182` → after: `L19494-L19497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19494-L19497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19494-L19497) · [Before (L19179-L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19179-L19182)

```diff
-     var TO = MO(1489),
-       SO = MO(5299),
-       HO = MO(6797),
-       IO = MO(1386);
+     var nU = eU(1527),
+       FU = eU(5468),
+       OU = eU(6948),
+       pU = eU(1435);
```

#### 1733. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19186` → after: `L19501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19501) · [Before (L19186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19186)

```diff
-         fL: DO,
+         yu: jU,
```

#### 1734. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19192` → after: `L19507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19507) · [Before (L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19192)

```diff
-       } = (0, TO.E)();
+       } = (0, nU.P)();
```

#### 1735. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19198` → after: `L19513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19513) · [Before (L19198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19198)

```diff
-         children: (0, IO.jsx)(SO.i, {
+         children: (0, pU.jsx)(FU.f, {
```

#### 1736. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19208` → after: `L19523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19523) · [Before (L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19208)

```diff
-               children: (0, IO.jsx)(HO.c, {
+               children: (0, pU.jsx)(OU.d, {
```

#### 1737. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19224` → after: `L19539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19539) · [Before (L19224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19224)

```diff
-   42147: (OO, DO, MO) => {
+   42519: (UU, jU, eU) => {
```

#### 1738. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19228-L19240` → after: `L19543-L19555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19543-L19555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19543-L19555) · [Before (L19228-L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19228-L19240)

```diff
-     var TO = MO(63),
-       SO = MO(1489),
-       HO = MO(2160),
-       IO = MO(96),
-       uO = MO(13),
-       kO = MO(1960),
-       aO = MO(5342),
-       QO = MO(6701),
-       LO = MO(38822),
-       gO = MO(1940),
-       zO = MO(1844),
-       EO = MO(1564),
-       PO = MO(1386);
+     var nU = eU(70),
+       FU = eU(1527),
+       OU = eU(2246),
+       pU = eU(113),
+       KU = eU(15),
+       TU = eU(2004),
+       wU = eU(5520),
+       qU = eU(6870),
+       uU = eU(39255),
+       AU = eU(1979),
+       lU = eU(1899),
+       JU = eU(1621),
+       WU = eU(1435);
```

#### 1739. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19250` → after: `L19565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19565) · [Before (L19250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19250)

```diff
-       } = (0, SO.E)(), {
+       } = (0, FU.P)(), {
```

#### 1740. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19252` → after: `L19567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19567) · [Before (L19252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19252)

```diff
-       } = (0, uO.n)(["isTouchScreen"]), wO = IO.featureFlags.canUseInviteLinks, CO = (0, LO.i)(wO && null === MO), [ZO, KO] = (0, aO.k)(), UO = (0, TO.useRef)(null);
+       } = (0, KU.p)(["isTouchScreen"]), tU = pU.featureFlags.canUseInviteLinks, HU = (0, uU.e)(tU && null === eU), [DU, RU] = (0, wU.h)(), LU = (0, nU.useRef)(null);
```

#### 1741. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19255` → after: `L19570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19570) · [Before (L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19255)

```diff
-         children: [(0, PO.jsx)(zO.b, {
+         children: [(0, WU.jsx)(lU.c, {
```

#### 1742. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19261-L19262` → after: `L19576-L19577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19576-L19577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19576-L19577) · [Before (L19261-L19262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19261-L19262)

```diff
-       const sO = wO ? CO : DO,
-         AO = pO && wO && (0, aO.e)();
+       const SU = tU ? HU : jU,
+         cU = fU && tU && (0, wU.c)();
```

#### 1743. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19268` → after: `L19583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19583) · [Before (L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19268)

```diff
-         }), (0, PO.jsx)(EO.b, {
+         }), (0, WU.jsx)(JU.c, {
```

#### 1744. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L19275` → after: `L19590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R19590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/153.js#L19590) · [Before (L19275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/153.js#L19275)

```diff
-           value: null !== sO && void 0 !== sO ? sO : "",
+           value: null !== SU && void 0 !== SU ? SU : "",
```
