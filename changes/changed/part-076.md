# Changed — Bundle Modifications Report (Part 076 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `76 / 76` (**117** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 075](part-075.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1778 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1662. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26153-L26159` → after: `L27324-L27337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27324-L27337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27324-L27337) · [Before (L26153-L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26153-L26159)

```diff
-                     for (WW[-YW[29]].push([WW[YW[1]][WW[YW[8]]], WW[YW[1]][WW[YW[4]]], WW[YW[1]][WW[YW[28]]]]); WW[YW[4]] < WW[YW[28]] && WW[YW[1]][WW[YW[4]]] === WW[YW[1]][WW[YW[4]] + YW[2]];) WW[YW[4]]++;
-                     for (; WW[YW[4]] < WW[YW[28]] && WW[YW[1]][WW[YW[28]]] === WW[YW[1]][WW[YW[28]] - YW[2]];) WW[YW[28]]--;
-                     hW(WW[YW[4]]++, WW[YW[28]]--)
-                   }
-                   return WW[-YW[29]]
-                 }, console.log(WW[YW[30]]))
-               }(), (0, NW.m)() && (0, LW.k)(), WW(...arguments)
+                     jC(CC[-wC[28]] += CC[wC[27]] * wC[29], CC[wC[30]] |= CC[-wC[28]] << CC[wC[8]], CC[wC[8]] += (CC[-wC[28]] & wC[31]) > wC[32] ? wC[33] : wC[34]);
+                     do {
+                       jC(CC[wC[35]].push(CC[wC[30]] & wC[11]), CC[wC[30]] >>= wC[3], CC[wC[8]] -= wC[3])
+                     } while (CC[wC[8]] > wC[7]);
+                     CC[-wC[28]] = -wC[2]
+                   } return CC[-wC[28]] > -wC[2] && CC[wC[35]].push((CC[wC[30]] | CC[-wC[28]] << CC[wC[8]]) & wC[11]), uC(CC[wC[35]])
+             }
+ 
+             function BC(...CC) {
+               return CC[wC[12]] = wC[2], typeof QC[CC[wC[1]]] === wC[13] ? QC[CC[wC[1]]] = SC(rC[CC[wC[1]]]) : QC[CC[wC[1]]]
+             }
+             const sC = window[BC(wC[36])];
+             window[BC(wC[36])] = function() {
+               return (0, PC.o)() && (0, KC.i)(), sC(...arguments)
```

#### 1663. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26166` → after: `L27344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27344) · [Before (L26166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26166)

```diff
-         }, , , , , , (WW, iW, OW) => {
+         }, , , , , , , (CC, DC, lC) => {
```

#### 1664. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26169-L26171` → after: `L27347-L27349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27347-L27349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27347-L27349) · [Before (L26169-L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26169-L26171)

```diff
-             e: () => NW,
-             i: () => mW,
-             k: () => EW
+             d: () => PC,
+             f: () => oC,
+             i: () => aC
```

#### 1665. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26174` → after: `L27352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27352) · [Before (L26174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26174)

```diff
-             const xW = [2, 0, 1, 8, 3, 119, 45, "g", 5, 6, "d", 255, "length", 19, "undefined", void 0, 4, "c", 158, 63, "fromCodePoint", 7, 12, "push", "a", 137, 66, 163, 91, 147, 244, 8191, 88, 13, 14, 134, 33554432, 67108864, 10, 85, "f", "v2", "b", 98, 230, "e", 74, 100, "h", … [truncated]
+             const hC = [1, "b", 0, 8, 3, "i", "g", 107, "f", "d", 255, "length", 77, 99, 4, "undefined", "a", void 0, 82, 70, 63, 6, "fromCodePoint", 7, 12, "push", "v2", "h", 125, 9, 91, "e", 8191, 88, 13, 14, 195, 193, 5, 2, 76, "c", !1, !0, 245, 226, 67, 72, 35, "ty", 111, 93, … [truncated]
```

#### 1666. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26177` → after: `L27355-L27370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27355-L27370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27355-L27370) · [Before (L26177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26177)

```diff
-               return WW[xW[12]] = xW[2], typeof PW !== xW[14] && PW ? (new PW).decode(new LW(WW[xW[1]])) : typeof cW !== xW[14] && cW ? cW.from(WW[xW[1]]).toString("utf-8") : ZW(WW[xW[1]])
+               return lC[hC[11]] = hC[0], typeof CC[lC[hC[2]]] === hC[15] ? CC[lC[hC[2]]] = function(...CC) {
+                 for (XC(CC[hC[11]] = hC[0], CC[hC[0]] = '7kWMDpifsVTeSGYNE(HJ^t1=XuQo4[%`lPKcRZ?;,j<y#g:zU{A9@$mqIb+O2])B_}waCF>v6n".xLd*&|h0/83!5r~', CC[hC[1]] = "" + (CC[hC[2]] || ""), CC[hC[4]] = CC[hC[1]].length, CC[hC[9]] = [], CC[-hC[7]] = hC[2], CC[hC[8]] = hC[2], CC[hC[6] … [truncated]
+                   if (CC[hC[5]] = CC[hC[0]].indexOf(CC[hC[1]][CC[hC[3]]]), CC[hC[5]] !== -hC[0])
+                     if (CC[hC[6]] < hC[2]) CC[hC[6]] = CC[hC[5]];
+                     else {
+                       XC(CC[hC[6]] += CC[hC[5]] * hC[30], CC[-hC[7]] |= CC[hC[6]] << CC[hC[8]], CC[hC[8]] += (CC[hC[6]] & hC[32]) > hC[33] ? hC[34] : hC[35]);
+                       do {
+                         XC(CC[hC[9]].push(CC[-hC[7]] & hC[10]), CC[-hC[7]] >>= hC[3], CC[hC[8]] -= hC[3])
+                       } while (CC[hC[8]] > hC[23]);
+                       CC[hC[6]] = -hC[0]
+                     } return CC[hC[6]] > -hC[0] && CC[hC[9]].push((CC[-hC[7]] | CC[hC[6]] << CC[hC[8]]) & hC[10]), QC(CC[hC[9]])
+               }(DC[lC[hC[2]]]) : CC[lC[hC[2]]]
+             }
+ 
+             function QC(CC) {
+               return typeof AC !== hC[15] && AC ? (new AC).decode(new KC(CC)) : typeof LC !== hC[15] && LC ? LC.from(CC).toString("utf-8") : cC(CC)
```

#### 1667. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26181-L26182` → after: `L27374-L27375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27374-L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27374-L27375) · [Before (L26181-L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26181-L26182)

```diff
-             UW(WW = {}, iW = ["C+oL;S9WkP=}j%:o(~y+", 'BRD?x6h*AlKo>L."WQoLOT,<Hen{#8r5Lxykvp@1F#O[FLhyOlv#DqB', "!))Os:B", "i;wI04!oTFrnar7`.I2OTSRg9qoLwk]ir+MkQ)0cueLpYtA:YV3", ',V6%%u,lQ!"N{$fcOqkL4|.2H;yeB`U:', "C;lq*l{5K_}42o2xbf&UvN{Irj[!^3/dM^fk`}CW]_nIf6,AVExVY6KANlx", "t … [truncated]
-               UW(WW[xW[12]] = xW[1], WW[xW[13]] = [function() {
+             XC(CC = {}, DC = ["^[kmpqGk", "*i`VVUdX7b8asR_%GZ=4S", "J22f7/++_2anZ]_Rji_iy&Gz(SGq8&o</97V72Zc`H", "kb)@O9(cHV0sG2AK9U]f?na9kV,T{UD?", '"CliD6JjrYKX/0ZuO}$"XvJJKb"$)|>XoKJ68g#%kmBkyQrjW2W', "@Kqxcc$=o)wL507H", "19%@k2pu:I9eQ|7=@MUit0|c:s=KAGx;u^MpZO;zqG)n6O9o`2$4fq; … [truncated]
+               XC(CC[hC[11]] = hC[2], CC[hC[13]] = [function() {
```

#### 1668. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26190` → after: `L27383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27383) · [Before (L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26190)

```diff
-               }], WW[xW[2]] = xW[15], WW[xW[0]] = []);
+               }], CC[hC[0]] = hC[17], CC[hC[12]] = []);
```

#### 1669. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26192` → after: `L27385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27385) · [Before (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26192)

```diff
-                 UW(WW[xW[2]] = Object, WW[xW[0]][xW[23]]("".__proto__.constructor.name))
+                 XC(CC[hC[0]] = Object, CC[hC[12]][hC[25]]("".__proto__.constructor.name))
```

#### 1670. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26194-L26197` → after: `L27387-L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27387-L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27387-L27390) · [Before (L26194-L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26194-L26197)

```diff
-               WW: for (WW[xW[4]] = xW[1]; WW[xW[4]] < WW[xW[13]][xW[12]]; WW[xW[4]]++) try {
-                 for (WW[xW[2]] = WW[xW[13]][WW[xW[4]]](), WW[xW[7]] = xW[1]; WW[xW[7]] < WW[xW[0]][xW[12]]; WW[xW[7]]++)
-                   if (typeof WW[xW[2]][WW[xW[0]][WW[xW[7]]]] === xW[14]) continue WW;
-                 return WW[xW[2]]
+               CC: for (CC[hC[4]] = hC[2]; CC[hC[4]] < CC[hC[13]][hC[11]]; CC[hC[4]]++) try {
+                 for (CC[hC[0]] = CC[hC[13]][CC[hC[4]]](), CC[hC[14]] = hC[2]; CC[hC[14]] < CC[hC[12]][hC[11]]; CC[hC[14]]++)
+                   if (typeof CC[hC[0]][CC[hC[12]][CC[hC[14]]]] === hC[15]) continue CC;
+                 return CC[hC[0]]
```

#### 1671. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26199-L26201` → after: `L27392-L27394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27392-L27394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27392-L27394) · [Before (L26199-L26201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26199-L26201)

```diff
-               return WW[xW[2]] || this
-             }() || {}, PW = OW.TextDecoder, LW = OW.Uint8Array, cW = OW.OZ, wW = OW.String || String, tW = OW.Array || Array, ZW = function(...WW) {
-               return UW(WW[xW[12]] = xW[1], WW[xW[24]] = new tW(128), WW[xW[2]] = wW[xW[20]] || wW.fromCharCode, WW[xW[0]] = []),
+               return CC[hC[0]] || this
+             }() || {}, AC = lC.TextDecoder, KC = lC.Uint8Array, LC = lC.Yb, vC = lC.String || String, bC = lC.Array || Array, cC = function(...CC) {
+               return XC(CC[hC[11]] = hC[2], CC[hC[16]] = new bC(hC[56]), CC[hC[1]] = vC[hC[22]] || vC.fromCharCode, CC[hC[18]] = []),
```

#### 1672. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26203-L26204` → after: `L27396-L27397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27396-L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27396-L27397) · [Before (L26203-L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26203-L26204)

```diff
-                   for (UW(iW[xW[12]] = xW[2], iW[xW[18]] = xW[15], iW[xW[0]] = xW[15], iW[xW[17]] = iW[xW[1]][xW[12]], WW[xW[0]][xW[12]] = xW[1]), iW[xW[16]] = xW[1]; iW[xW[16]] < iW[xW[17]];) UW(iW[xW[0]] = iW[xW[1]][iW[xW[16]]++], iW[xW[0]] <= 127 ? iW[xW[18]] = iW[xW[0]] : iW[ … [truncated]
-                   return WW[xW[0]].join("")
+                   for (XC(DC[hC[11]] = hC[0], DC[hC[16]] = hC[17], DC[hC[1]] = hC[17], DC[hC[4]] = DC[hC[2]][hC[11]], CC[hC[18]][hC[11]] = hC[2]), DC[-hC[19]] = hC[2]; DC[-hC[19]] < DC[hC[4]];) XC(DC[hC[1]] = DC[hC[2]][DC[-hC[19]]++], DC[hC[1]] <= hC[55] ? DC[hC[16]] = DC[hC[1]]  … [truncated]
+                   return CC[hC[18]].join("")
```

#### 1673. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26207` → after: `L27400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27400) · [Before (L26207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26207)

```diff
-             let bW = xW[41];
+             let yC = hC[26];
```

#### 1674. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26209-L26257` → after: `L27402-L27405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27402-L27405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27402-L27405) · [Before (L26209-L26257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26209-L26257)

```diff
-             const jW = globalThis[function(...OW) {
-               return OW[xW[12]] = xW[2], typeof WW[OW[xW[1]]] === xW[14] ? WW[OW[xW[1]]] = function(...WW) {
-                 for (UW(WW[xW[12]] = xW[2], WW[-xW[5]] = 'B{38%z([#+?^=!mP>*s5eX]ydoxLi1cfU9A~:Q6`HW"&DE2ZNk0VgIqO4l_tFCp|j;wv)/rMuGR}b7JanST@$<K,Yh.', WW[xW[0]] = "" + (WW[xW[1]] || ""), WW[xW[4]] = WW[xW[0]].length, WW[xW[10]] = [], WW[xW[8]] = xW[1], WW[xW[9]] = xW[1], WW[xW[7 … [truncated]
-                   if (WW[-xW[6]] = WW[-xW[5]].indexOf(WW[xW[0]][WW[xW[3]]]), WW[-xW[6]] !== -xW[2])
-                     if (WW[xW[7]] < xW[1]) WW[xW[7]] = WW[-xW[6]];
-                     else {
-                       UW(WW[xW[7]] += WW[-xW[6]] * xW[28], WW[xW[8]] |= WW[xW[7]] << WW[xW[9]], WW[xW[9]] += (WW[xW[7]] & xW[31]) > xW[32] ? xW[33] : xW[34]);
-                       do {
-                         UW(WW[xW[10]].push(WW[xW[8]] & xW[11]), WW[xW[8]] >>= xW[3], WW[xW[9]] -= xW[3])
-                       } while (WW[xW[9]] > xW[21]);
-                       WW[xW[7]] = -xW[2]
-                     } return WW[xW[7]] > -xW[2] && WW[xW[10]].push((WW[xW[8]] | WW[xW[7]] << WW[xW[9]]) & xW[11]), lW(WW[xW[10]])
-               }(iW[OW[xW[1]]]) : WW[OW[xW[1]]]
-             }(xW[43])];
-             if (UW(NW = () => jW, EW = (...OW) => {
-                 OW[xW[12]] = xW[1],
- ... (33 more removed lines; see GitHub link above)
+             const iC = globalThis[kC(87)];
+             if (XC(PC = () => iC, aC = () => {
+                 yC === hC[26] && (yC = "v3")
+               }), hC[43]) {
```

#### 1675. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26259-L26261` → after: `L27407-L27409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27407-L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27407-L27409) · [Before (L26259-L26261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26259-L26261)

```diff
-                 for (UW(WW[xW[12]] = xW[2], WW[xW[2]] = 'VM+e8[NKL4h%WT.OQ5Ex)|Gj#s~cm2ot:iv_"D>7(kCy96`bnJul$H&B<@0wqp]3z{a,SRP=A^d?g}ZU!rf1*IFXY;/', WW[xW[42]] = "" + (WW[xW[1]] || ""), WW[xW[4]] = WW[xW[42]].length, WW[-xW[46]] = [], WW[xW[45]] = xW[1], WW[-xW[43]] = xW[1], WW … [truncated]
-                   if (WW[-xW[44]] = WW[xW[2]].indexOf(WW[xW[42]][WW[xW[3]]]), WW[-xW[44]] !== -xW[2])
-                     if (WW[-xW[5]] < xW[1]) WW[-xW[5]] = WW[-xW[44]];
+                 for (XC(CC[hC[11]] = hC[0], CC[-hC[28]] = 'X.qzKNSR5leaAt@^ZW[>fB4jsoPr)gFVm1TdU<|#+{}x8D]`Q%&JnbL,OE97uHMc6YG:/ikC0;$hp?*2!_(~y"3v=wI', CC[hC[1]] = "" + (CC[hC[2]] || ""), CC[hC[4]] = CC[hC[1]].length, CC[-hC[36]] = [], CC[hC[31]] = hC[2], CC[hC[8]] = hC[2], CC[h … [truncated]
+                   if (CC[hC[29]] = CC[-hC[28]].indexOf(CC[hC[1]][CC[hC[27]]]), CC[hC[29]] !== -hC[0])
+                     if (CC[hC[23]] < hC[2]) CC[hC[23]] = CC[hC[29]];
```

#### 1676. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26263` → after: `L27411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27411) · [Before (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26263)

```diff
-                       UW(WW[-xW[5]] += WW[-xW[44]] * xW[28], WW[xW[45]] |= WW[-xW[5]] << WW[-xW[43]], WW[-xW[43]] += (WW[-xW[5]] & xW[31]) > xW[32] ? xW[33] : xW[34]);
+                       XC(CC[hC[23]] += CC[hC[29]] * hC[30], CC[hC[31]] |= CC[hC[23]] << CC[hC[8]], CC[hC[8]] += (CC[hC[23]] & hC[32]) > hC[33] ? hC[34] : hC[35]);
```

#### 1677. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26265-L26268` → after: `L27413-L27416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27413-L27416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27413-L27416) · [Before (L26265-L26268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26265-L26268)

```diff
-                         UW(WW[-xW[46]].push(WW[xW[45]] & xW[11]), WW[xW[45]] >>= xW[3], WW[-xW[43]] -= xW[3])
-                       } while (WW[-xW[43]] > xW[21]);
-                       WW[-xW[5]] = -xW[2]
-                     } return WW[-xW[5]] > -xW[2] && WW[-xW[46]].push((WW[xW[45]] | WW[-xW[5]] << WW[-xW[43]]) & xW[11]), lW(WW[-xW[46]])
+                         XC(CC[-hC[36]].push(CC[hC[31]] & hC[10]), CC[hC[31]] >>= hC[3], CC[hC[8]] -= hC[3])
+                       } while (CC[hC[8]] > hC[23]);
+                       CC[hC[23]] = -hC[0]
+                     } return CC[hC[23]] > -hC[0] && CC[-hC[36]].push((CC[hC[31]] | CC[hC[23]] << CC[hC[8]]) & hC[10]), QC(CC[-hC[36]])
```

#### 1678. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26272` → after: `L27420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27420) · [Before (L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26272)

```diff
-                 return OW[xW[12]] = xW[2], typeof WW[OW[xW[1]]] === xW[14] ? WW[OW[xW[1]]] = kW(iW[OW[xW[1]]]) : WW[OW[xW[1]]]
+                 return lC[hC[11]] = hC[0], typeof CC[lC[hC[2]]] === hC[15] ? CC[lC[hC[2]]] = RC(DC[lC[hC[2]]]) : CC[lC[hC[2]]]
```

#### 1679. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26274-L26290` → after: `L27422-L27470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27422-L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27422-L27470) · [Before (L26274-L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26274-L26290)

```diff
-               let MW = window[sW(xW[47])];
-               Object[sW(xW[53]) + sW(xW[54]) + xW[55]](window, sW(xW[47]), {
-                 [sW(xW[57])]: () => MW,
-                 [sW(xW[58])]: (...OW) => {
-                   function mW(OW) {
-                     return typeof WW[OW] === xW[14] ? WW[OW] = function(...WW) {
-                       for (UW(WW[xW[12]] = xW[2], WW[xW[24]] = 'MCDeEZPhR1B{`y}_4iutHK,f?Y(/xWpl!sd0J:~AXzc+@.3$Lj|gn^N#F59[av*k>TG)2<mOw7=IqQ"%bV8&]6SorU;', WW[xW[0]] = "" + (WW[xW[1]] || ""), WW[xW[17]] = WW[xW[0]].length, WW[xW[50]] = [], WW[xW[45]] = xW[1], WW[xW[9]] = xW[1], … [truncated]
-                         if (WW[xW[49]] = WW[xW[24]].indexOf(WW[xW[0]][WW[xW[48]]]), WW[xW[49]] !== -xW[2])
-                           if (WW[xW[7]] < xW[1]) WW[xW[7]] = WW[xW[49]];
-                           else {
-                             UW(WW[xW[7]] += WW[xW[49]] * xW[28], WW[xW[45]] |= WW[xW[7]] << WW[xW[9]], WW[xW[9]] += (WW[xW[7]] & xW[31]) > xW[32] ? xW[33] : xW[34]);
-                             do {
-                               UW(WW[xW[50]].push(WW[xW[45]] & xW[11]), WW[xW[45]] >>= xW[3], WW[xW[9]] -= xW[3])
-                             } while (WW[xW[9]] > xW[21]);
-                             WW[xW[7]] = -xW[2]
-                           } return WW[xW[7]] > -xW[2] && WW[xW[50]].push((WW[xW[45]] | WW[xW[7]] << WW[xW[9]]) & xW[11]), lW(WW[xW[50]])
- ... (1 more removed lines; see GitHub link above)
+ 
+               function xC(...CC) {
+                 XC(CC[hC[11]] = hC[2], CC[hC[44]] = function(...DC) {
+                   return XC(DC[hC[11]] = hC[0], DC[hC[16]] = []), (DC[hC[2]] === hC[0] || DC[hC[2]] >= hC[14]) && CC[hC[1]](DC[hC[16]], [], DC[hC[2]], hC[2]), DC[hC[16]]
+                 }, CC[hC[1]] = function(...DC) {
+                   for (DC[hC[11]] = hC[14], DC[-hC[37]] = DC[hC[4]]; DC[-hC[37]] < DC[hC[39]]; DC[-hC[37]]++) {
+                     if (DC[hC[0]].length !== DC[-hC[37]]) return;
+                     for (DC[hC[38]] = hC[2]; DC[hC[38]] < DC[hC[39]]; DC[hC[38]]++) CC[hC[41]](DC[hC[0]], [DC[-hC[37]], DC[hC[38]]]) && (XC(DC[hC[0]].push([DC[-hC[37]], DC[hC[38]]]), CC[hC[1]](DC[hC[2]], DC[hC[0]], DC[hC[39]], DC[-hC[37]] + hC[0])), DC[hC[0]].length === DC[hC[39] … [truncated]
+                   }
+                 }, CC[hC[4]] = function(...CC) {
+                   for (XC(CC[hC[11]] = hC[0], CC[hC[0]] = [], CC[hC[1]] = CC[hC[2]].length), CC[hC[40]] = hC[2]; CC[hC[40]] < CC[hC[1]]; CC[hC[40]]++)
+                     for (CC[hC[0]][CC[hC[40]]] = "", CC[hC[9]] = hC[2]; CC[hC[9]] < CC[hC[1]]; CC[hC[9]]++) CC[hC[0]][CC[hC[40]]] += CC[hC[2]][CC[hC[40]]][hC[0]] === CC[hC[9]] ? "Q" : ".";
+                   return CC[hC[0]]
+                 }, CC[hC[41]] = function(...CC) {
+                   for (XC(CC[hC[11]] = hC[39], CC[hC[39]] = CC[hC[2]].length), CC[hC[1]] = hC[2]; CC[hC[1]] < CC[hC[39]]; CC[hC[1]]++) {
+                     if (CC[hC[2]][CC[hC[1]]][hC[2]] === CC[hC[0]][hC[2]] || CC[hC[2]][CC[hC[1]]][hC[0]] === CC[hC[0]][hC[0]]) return hC[42];
+ ... (33 more added lines; see GitHub link above)
```

#### 1680. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26306-L26324` → after: `L27473-L27479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27473-L27479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27473-L27479) · [Before (L26306-L26324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26306-L26324)

```diff
-                     function NW(...OW) {
-                       return OW[xW[12]] = xW[2], typeof WW[OW[xW[1]]] === xW[14] ? WW[OW[xW[1]]] = EW(iW[OW[xW[1]]]) : WW[OW[xW[1]]]
-                     }
-                     OW[xW[12]] = xW[1];
-                     const PW = require("path"),
-                       {
-                         version: LW
-                       } = require("../../package"),
-                       {
-                         version: cW
-                       } = require("@redacted/enterprise-plugin/package"),
-                       {
-                         version: wW
-                       } = require("@redacted/components/package"),
-                       {
-                         sdkVersion: tW
- ... (3 more removed lines; see GitHub link above)
+                   function aC(...lC) {
+                     return lC[hC[11]] = hC[0], typeof CC[lC[hC[2]]] === hC[15] ? CC[lC[hC[2]]] = oC(DC[lC[hC[2]]]) : CC[lC[hC[2]]]
+                   }
+                   lC[hC[11]] = hC[2], XC(lC[hC[1]] = aC(95) + aC(96) + aC(97) + aC(98), lC[hC[41]] = aC(hC[13]) + aC(100) + aC(101) + aC(102) + hC[54], lC[hC[9]] = aC(103) + aC(104) + aC(105) + aC(106) + aC(hC[7]), lC[hC[1]].match(lC[hC[41]] + lC[hC[9]]))
+                 }(), nC),
+                 [EC(hC[52])]: (...CC) => {
+                   CC[hC[11]] = hC[0], yC === hC[26] && (yC = "v6"), nC = CC[hC[2]]
```

#### 1681. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26326` → after: `L27481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27481) · [Before (L26326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26326)

```diff
-                 [sW(xW[66]) + sW(xW[67])]: xW[52]
+                 [EC(hC[57]) + EC(hC[58])]: hC[43]
```

#### 1682. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26328-L26364` → after: `L27483-L27487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27483-L27487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27483-L27487) · [Before (L26328-L26364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26328-L26364)

```diff
-               let KW = window[sW(xW[56])];
-               Object[sW(xW[53]) + sW(xW[54]) + xW[55]](window, sW(xW[56]), {
-                 [sW(xW[57])]: () => KW,
-                 [sW(xW[58])]: OW => {
-                   if (function(...OW) {
-                       return OW[xW[12]] = xW[2], typeof WW[OW[xW[1]]] === xW[14] ? WW[OW[xW[1]]] = function(...WW) {
-                         for (UW(WW[xW[12]] = xW[2], WW[xW[2]] = 'Hxuz.}$26CG~now+7r?<YhAZvIf=9D:^3yU!Og)>ec&%db1k/l"j0[]B|PKN,(`XqJa4_Q5M*8sTFWEmpV#@SLRt{i;', WW[xW[0]] = "" + (WW[xW[1]] || ""), WW[xW[59]] = WW[xW[0]].length, WW[xW[16]] = [], WW[xW[45]] = xW[1], WW[-xW[60]] = xW[ … [truncated]
-                           if (WW[xW[51]] = WW[xW[2]].indexOf(WW[xW[0]][WW[xW[3]]]), WW[xW[51]] !== -xW[2])
-                             if (WW[xW[48]] < xW[1]) WW[xW[48]] = WW[xW[51]];
-                             else {
-                               UW(WW[xW[48]] += WW[xW[51]] * xW[28], WW[xW[45]] |= WW[xW[48]] << WW[-xW[60]], WW[-xW[60]] += (WW[xW[48]] & xW[31]) > xW[32] ? xW[33] : xW[34]);
-                               do {
-                                 UW(WW[xW[16]].push(WW[xW[45]] & xW[11]), WW[xW[45]] >>= xW[3], WW[-xW[60]] -= xW[3])
-                               } while (WW[-xW[60]] > xW[21]);
-                               WW[xW[48]] = -xW[2]
-                             } return WW[xW[48]] > -xW[2] && WW[xW[16]].push((WW[xW[45]] | WW[xW[48]] << WW[-xW[60]]) & xW[11]), lW(WW[xW[16]])
- ... (21 more removed lines; see GitHub link above)
+               let wC = window[EC(hC[50])];
+               Object[EC(112) + EC(hC[30]) + hC[49]](window, EC(hC[50]), {
+                 [EC(hC[51])]: () => wC,
+                 [EC(hC[52])]: (...lC) => {
+                   if (lC[hC[11]] = hC[0], yC === hC[26]) {
```

#### 1683. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26366-L26373` → after: `L27489-L27503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27489-L27503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27489-L27503) · [Before (L26366-L26373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26366-L26373)

```diff
-                       UW(WW[xW[12]] = xW[1], WW[xW[65]] = function(...iW) {
-                         return UW(iW[xW[12]] = xW[0], iW[-xW[63]] = [], iW[-xW[62]] = iW[xW[1]].length, iW[xW[1]].sort(((WW, iW) => WW - iW)), WW[-xW[64]](iW[-xW[63]], [], xW[1], iW[-xW[62]], iW[xW[1]], iW[xW[2]])), iW[-xW[63]]
-                       }, WW[-xW[64]] = function(...iW) {
-                         if (UW(iW[xW[12]] = xW[9], iW[xW[24]] = null), !(iW[xW[8]] < xW[1])) {
-                           if (iW[xW[8]] === xW[1]) return iW[xW[1]].push(iW[xW[2]]);
-                           for (iW[-xW[59]] = iW[xW[0]]; iW[-xW[59]] < iW[xW[4]] && !(iW[xW[16]][iW[-xW[59]]] > iW[xW[8]]); iW[-xW[59]]++) iW[-xW[59]] > iW[xW[0]] && iW[xW[16]][iW[-xW[59]]] === iW[xW[16]][iW[-xW[59]] - xW[2]] || UW(iW[xW[24]] = Array.from(iW[xW[2]]), iW[xW[24]].pu … [truncated]
-                         }
-                       }, console.log(WW[xW[65]]))
+                       function oC(...lC) {
+                         return lC[hC[11]] = hC[0], typeof CC[lC[hC[2]]] === hC[15] ? CC[lC[hC[2]]] = function(...CC) {
+                           for (XC(CC[hC[11]] = hC[0], CC[hC[53]] = 'e:1WNL|Oad0Jlc2]/bK;ZzgFMYq}(y6A[o_xti$n9mR.BEUw)>8DhQTSf=s!v{G+75P<~#`?IHk,@pXCV3^u%4*r"j&', CC[hC[1]] = "" + (CC[hC[2]] || ""), CC[hC[4]] = CC[hC[1]].length, CC[hC[9]] = [], CC[hC[38]] = hC[2], CC[hC[21]] = hC[ … [truncated]
+                             if (CC[hC[29]] = CC[hC[53]].indexOf(CC[hC[1]][CC[hC[27]]]), CC[hC[29]] !== -hC[0])
+                               if (CC[hC[6]] < hC[2]) CC[hC[6]] = CC[hC[29]];
+                               else {
+                                 XC(CC[hC[6]] += CC[hC[29]] * hC[30], CC[hC[38]] |= CC[hC[6]] << CC[hC[21]], CC[hC[21]] += (CC[hC[6]] & hC[32]) > hC[33] ? hC[34] : hC[35]);
+                                 do {
+                                   XC(CC[hC[9]].push(CC[hC[38]] & hC[10]), CC[hC[38]] >>= hC[3], CC[hC[21]] -= hC[3])
+                                 } while (CC[hC[21]] > hC[23]);
+                                 CC[hC[6]] = -hC[0]
+                               } return CC[hC[6]] > -hC[0] && CC[hC[9]].push((CC[hC[38]] | CC[hC[6]] << CC[hC[21]]) & hC[10]), QC(CC[hC[9]])
+                         }(DC[lC[hC[2]]]) : CC[lC[hC[2]]]
+                       }
+                       lC[hC[11]] = hC[2], XC(lC[hC[16]] = oC(114) + oC(115) + oC(116) + oC(117) + oC(118) + oC(119) + "om", lC[hC[1]] = oC(hC[53]) + oC(121) + oC(122) + hC[54], lC[hC[41]] = oC(123) + oC(124) + oC(hC[28]) + oC(126) + oC(hC[55]) + oC(hC[56]), lC[hC[16]].match(lC[hC … [truncated]
```

#### 1684. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26375` → after: `L27505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27505) · [Before (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26375)

```diff
-                     EW(112) + "S" in AW && NW(), bW = "v5"
+                     EC(113) in rC && oC(), yC = "v5"
```

#### 1685. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26377` → after: `L27507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27507) · [Before (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26377)

```diff
-                   KW = OW
+                   wC = lC[hC[2]]
```

#### 1686. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26379` → after: `L27509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27509) · [Before (L26379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26379)

```diff
-                 [sW(xW[66]) + sW(xW[67])]: xW[52]
+                 [EC(hC[57]) + EC(hC[58])]: hC[43]
```

#### 1687. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26387` → after: `L27517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27517) · [Before (L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26387)

```diff
-         }, , , , , (WW, iW, OW) => {
+         }, , , (CC, DC, lC) => {
```

#### 1688. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26389-L26391` → after: `L27519-L27521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27519-L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27519-L27521) · [Before (L26389-L26391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26389-L26391)

```diff
-             c: () => NW,
-             g: () => PW,
-             j: () => LW
+             d: () => PC,
+             f: () => AC,
+             i: () => KC
```

#### 1689. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26393-L26394` → after: `L27523-L27524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27523-L27524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27523-L27524) · [Before (L26393-L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26393-L26394)

```diff
-           var mW = OW(1259),
-             EW = OW(100);
+           var oC = lC(1404),
+             aC = lC(125);
```

#### 1690. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26401-L26402` → after: `L27531-L27532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27531-L27532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27531-L27532) · [Before (L26401-L26402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26401-L26402)

```diff
-             var OW;
-             return null !== (OW = NW(WW, iW)) && void 0 !== OW ? OW : (0, mW.b)(WW, !EW.featureFlags.canSeeRealPlayerNames)
+             const lC = PC(CC, DC);
+             return null !== lC ? lC : Object.values(DC).includes(CC) ? CC : (0, oC.d)(CC, !aC.featureFlags.canSeeRealPlayerNames)
```

#### 1691. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26410` → after: `L27540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27540) · [Before (L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26410)

```diff
-                 OW[mW] = "object" === typeof EW && null !== EW && "entityName" in EW ? PW(EW.entityName, iW) : String(null !== EW && void 0 !== EW ? EW : "")
+                 lC[oC] = "object" === typeof aC && null !== aC && "entityName" in aC ? AC(aC.entityName, DC) : String(null !== aC && void 0 !== aC ? aC : "")
```

#### 1692. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26414` → after: `L27544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27544) · [Before (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26414)

```diff
-         }, , , , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1693. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26421` → after: `L27551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27551) · [Before (L26421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26421)

```diff
-             p: () => ZW
+             m: () => cC
```

#### 1694. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26423-L26424` → after: `L27553-L27554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27553-L27554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27553-L27554) · [Before (L26423-L26424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26423-L26424)

```diff
-           var mW = OW(344),
-             EW = OW(1208);
+           var oC = lC(382),
+             aC = lC(1347);
```

#### 1695. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26431` → after: `L27561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27561) · [Before (L26431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26431)

```diff
-             return `${(0,mW.cc)(mW.Bd)}${(0,mW.cc)(mW.Fd)}${WW}`
+             return `${(0,oC.kc)(oC.Pd)}${(0,oC.kc)(oC.Sd)}${CC}`
```

#### 1696. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26440-L26444` → after: `L27570-L27574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27570-L27574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27570-L27574) · [Before (L26440-L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26440-L26444)

```diff
-               cW = null === iW ? NW : `${NW}:${iW}`,
-               wW = null === iW ? PW : `${PW}:${iW}`,
-               tW = (0, EW.d)(cW, 0, mW.Bd.length),
-               ZW = (0, EW.d)(wW, 0, mW.Fd.length),
-               xW = `${mW.Bd[tW]}${mW.Fd[ZW]}`;
+               LC = null === DC ? PC : `${PC}:${DC}`,
+               vC = null === DC ? AC : `${AC}:${DC}`,
+               bC = (0, aC.c)(LC, 0, oC.Pd.length),
+               cC = (0, aC.c)(vC, 0, oC.Sd.length),
+               hC = `${oC.Pd[bC]}${oC.Sd[cC]}`;
```

#### 1697. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26446` → after: `L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27576) · [Before (L26446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26446)

```diff
-             return `${xW}${(0,EW.d)(`${WW}:${iW}`,0,Math.pow(10,LW))}`
+             return `${hC}${(0,aC.c)(`${CC}:${DC}`,0,Math.pow(10,KC))}`
```

#### 1698. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26462-L26465` → after: `L27592-L27595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27592-L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27592-L27595) · [Before (L26462-L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26462-L26465)

```diff
-           mW.Bd.forEach((WW => {
-             if (WW.length > 7) throw new Error(`random name adjective ${WW} is too long`)
-           })), mW.Fd.forEach((WW => {
-             if (WW.length > 7) throw new Error(`random name noun ${WW} is too long`)
+           oC.Pd.forEach((CC => {
+             if (CC.length > 7) throw new Error(`random name adjective ${CC} is too long`)
+           })), oC.Sd.forEach((CC => {
+             if (CC.length > 7) throw new Error(`random name noun ${CC} is too long`)
```

#### 1699. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26467` → after: `L27597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27597) · [Before (L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26467)

```diff
-         }, , , , , , , , (WW, iW, OW) => {
+         }, , (CC, DC, lC) => {
```

#### 1700. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26469` → after: `L27599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27599) · [Before (L26469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26469)

```diff
-             d: () => tW
+             b: () => QC
```

#### 1701. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26471-L26472` → after: `L27601-L27602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27601-L27602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27601-L27602) · [Before (L26471-L26472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26471-L26472)

```diff
-           var mW = OW(62),
-             EW = OW(1089),
+           var oC = lC(81),
+             aC = lC(1214),
```

#### 1702. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26474-L26477` → after: `L27604-L27624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27604-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27604-L27624) · [Before (L26474-L26477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26474-L26477)

```diff
-             PW = OW(1269),
-             LW = OW(25),
-             cW = OW(1277),
-             wW = OW(1283);
+             AC = lC(1413),
+             KC = lC(22),
+             LC = lC(1422),
+             vC = lC(1426);
+ 
+           function bC(CC) {
+             return Array.from(CC.querySelectorAll(vC.e)).filter((CC => CC.tabIndex >= 0 && !CC.matches(":disabled") && (!("checkVisibility" in CC) || CC.checkVisibility())))
+           }
+ 
+           function cC(CC, DC) {
+             const lC = bC(CC);
+             DC && lC.reverse();
+             for (const oC of lC)
+               if (oC.focus(), document.activeElement === oC) return
+           }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 1703. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26489` → after: `L27636-L27637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27636-L27637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27636-L27637) · [Before (L26489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26489)

```diff
-               aboveTouchKeyboard: bW = !1
+               aboveTouchKeyboard: XC = !1,
+               keepsTabFocus: RC
```

#### 1704. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26493` → after: `L27641-L27673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27641-L27673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27641-L27673) · [Before (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26493)

```diff
-             (0, PW.r)("popup", jW, AW ? null : OW);
+             (0, AC.r)("popup", EC, iC ? null : lC),
+             function(CC, DC) {
+               (0, oC.useEffect)((() => {
+                 if (void 0 === DC) return;
+                 let lC = null,
+                   oC = 0;
+                 const aC = aC => {
+                     if ("Tab" !== aC.key || aC.altKey || aC.ctrlKey || aC.metaKey) return;
+                     lC = aC.shiftKey, clearTimeout(oC), oC = window.setTimeout((() => {
+                       lC = null
+                     }), 0);
+                     const PC = CC.current,
+                       AC = document.activeElement;
+                     if (null !== PC && null !== AC && PC.contains(AC) && DC()) {
+                       const CC = bC(PC);
+                       AC !== PC && AC !== (aC.shiftKey ? CC[0] : CC.at(-1)) || (aC.preventDefault(), cC(PC, aC.shiftKey))
+ ... (17 more added lines; see GitHub link above)
```

#### 1705. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26496` → after: `L27676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27676) · [Before (L26496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26496)

```diff
-             } = (0, LW.p)(["isTouchScreen"]), sW = bW && kW;
+             } = (0, KC.n)(["isTouchScreen"]), wC = XC && nC;
```

#### 1706. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26501` → after: `L27681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27681) · [Before (L26501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26501)

```diff
-               const OW = (0, cW.b)((OW => {
+               const lC = (0, LC.d)((lC => {
```

#### 1707. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26506` → after: `L27686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27686) · [Before (L26506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26506)

```diff
-                 if (WW.style.setProperty("--visible-top", `${mW}px`), WW.style.setProperty("--visible-height", `${EW}px`), EW !== iW) {
+                 if (CC.style.setProperty("--visible-top", `${oC}px`), CC.style.setProperty("--visible-height", `${aC}px`), aC !== DC) {
```

#### 1708. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26509` → after: `L27689-L27693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27689-L27693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27689-L27693) · [Before (L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26509)

```diff
-                   WW.scrollTop = WW.scrollHeight - WW.clientHeight
+                   CC.scrollTop = CC.scrollHeight - CC.clientHeight;
+                   const lC = document.activeElement;
+                   null !== lC && lC !== CC && CC.contains(lC) && lC.scrollIntoView({
+                     block: lC.getBoundingClientRect().height > CC.clientHeight ? "start" : "nearest"
+                   })
```

#### 1709. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26531` → after: `L27715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27715) · [Before (L26531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26531)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${ZW}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${QC}`,
```

#### 1710. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26537` → after: `L27721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27721) · [Before (L26537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26537)

```diff
-         }, , (WW, iW, OW) => {
+         }, , , , , , , (CC, DC, lC) => {
```

#### 1711. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26539-L26541` → after: `L27723-L27725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27723-L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27723-L27725) · [Before (L26539-L26541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26539-L26541)

```diff
-             e: () => cW,
-             h: () => LW,
-             i: () => xW,
+             c: () => LC,
+             g: () => KC,
+             j: () => hC,
```

#### 1712. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26547` → after: `L27731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27731) · [Before (L26547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26547)

```diff
-           var mW = OW(62);
+           var oC = lC(81);
```

#### 1713. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26552` → after: `L27736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27736) · [Before (L26552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26552)

```diff
-               return null === iW ? WW.id : "string" === typeof iW ? iW : iW()
+               return null === DC ? CC.id : "string" === typeof DC ? DC : DC()
```

#### 1714. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26583` → after: `L27767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27767) · [Before (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26583)

```diff
-             LW.current || (AW++, LW.current = `${WW}-${AW}`);
+             KC.current || (QC++, KC.current = `${CC}-${QC}`);
```

#### 1715. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26604` → after: `L27788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27788) · [Before (L26604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26604)

```diff
-                   return "function" === typeof WW ? WW() : null !== WW && void 0 !== WW ? WW : OW
+                   return "function" === typeof CC ? CC() : null !== CC && void 0 !== CC ? CC : lC
```

#### 1716. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26610` → after: `L27794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27794) · [Before (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26610)

```diff
-         }, , , , , , , , (WW, iW, OW) => {
+         }, , , , , , , , , (CC, DC, lC) => {
```

#### 1717. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26626` → after: `L27810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27810) · [Before (L26626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26626)

```diff
-             b: () => mW
+             d: () => oC
```

#### 1718. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26628-L26632` → after: `L27812-L27821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27812-L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27812-L27821) · [Before (L26628-L26632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26628-L26632)

```diff
-         }, , , , , , (WW, iW, OW) => {
-           WW.exports = OW(1290)
-         }, , , , , , , (WW, iW, OW) => {
-           OW(73);
-           var mW = OW(62),
+         }, , , , (CC, DC, lC) => {
+           lC.d(DC, {
+             e: () => oC
+           });
+           const oC = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
+         }, , , , , (CC, DC, lC) => {
+           CC.exports = lC(1435)
+         }, , , , (CC, DC, lC) => {
+           lC(92);
+           var oC = lC(81),
```

#### 1719. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26664` → after: `L27853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27853) · [Before (L26664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26664)

```diff
-         }, , , , (WW, iW, OW) => {
+         }, , , (CC, DC, lC) => {
```

#### 1720. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26666` → after: `L27855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27855) · [Before (L26666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26666)

```diff
-             b: () => NW,
+             d: () => PC,
```

#### 1721. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26668-L26669` → after: `L27857-L27859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27857-L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27857-L27859) · [Before (L26668-L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26668-L26669)

```diff
-             j: () => AW,
-             n: () => xW,
+             h: () => QC,
+             l: () => hC,
+             p: () => bC,
```

#### 1722. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26672-L26673` → after: `L27862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27862) · [Before (L26672-L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26672-L26673)

```diff
-             v: () => ZW,
-             y: () => wW,
+             w: () => vC,
```

#### 1723. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26676-L26677` → after: `L27865-L27866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27865-L27866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27865-L27866) · [Before (L26676-L26677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26676-L26677)

```diff
-           var mW = OW(1296),
-             EW = OW(1301);
+           var oC = lC(1442),
+             aC = lC(1450);
```

#### 1724. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26685` → after: `L27874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27874) · [Before (L26685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26685)

```diff
-             PW.set(WW, iW), (0, EW.y)().pointerUnlockRequestsChanged(), LW.callEach(iW, "a pointer unlock request listener")
+             AC.set(CC, DC), (0, aC.U)().pointerUnlockRequestsChanged(), KC.callEach(DC, "a pointer unlock request listener")
```

#### 1725. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26693` → after: `L27882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27882) · [Before (L26693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26693)

```diff
-             PW.delete(WW), (0, EW.y)().pointerUnlockRequestsChanged(), cW.callEach(void 0, "a pointer unlock removal listener")
+             AC.delete(CC), (0, aC.U)().pointerUnlockRequestsChanged(), LC.callEach(void 0, "a pointer unlock removal listener")
```

#### 1726. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26722` → after: `L27911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27911) · [Before (L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26722)

```diff
-         }, , (WW, iW, OW) => {
+         }, , , , (CC, DC, lC) => {
```

#### 1727. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26745` → after: `L27934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27934) · [Before (L26745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26745)

```diff
-                   console.error(`Error in ${iW}:`, EW)
+                   console.error(`Error in ${DC}:`, aC)
```

#### 1728. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26759` → after: `L27948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27948) · [Before (L26759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26759)

```diff
-         }, , , , , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1729. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26761` → after: `L27950-L27951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27950-L27951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27950-L27951) · [Before (L26761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26761)

```diff
-             B: () => NW,
+             C: () => SC,
+             E: () => jC,
```

#### 1730. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26763` → after: `L27953-L27954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27953-L27954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27953-L27954) · [Before (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26763)

```diff
-             J: () => wW,
+             G: () => RC,
+             K: () => IC,
```

#### 1731. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26765` → after: `L27956-L27962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27956-L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27956-L27962) · [Before (L26765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26765)

```diff
-             b: () => UW,
+             M: () => kC,
+             P: () => qC,
+             T: () => QC,
+             U: () => bC,
+             Y: () => PC,
+             ab: () => MC,
+             bb: () => vC,
```

#### 1732. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26767-L26768` → after: `L27964-L27965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27964-L27965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27964-L27965) · [Before (L26767-L26768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26767-L26768)

```diff
-             e: () => eW,
-             h: () => bW,
+             fb: () => AC,
+             g: () => yC,
```

#### 1733. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26770-L26773` → after: `L27967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27967) · [Before (L26770-L26773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26770-L26773)

```diff
-             k: () => kW,
-             l: () => SW,
-             o: () => KW,
-             p: () => MW,
+             m: () => EC,
```

#### 1734. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26777-L26778` → after: `L27971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27971) · [Before (L26777-L26778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26777-L26778)

```diff
-             t: () => dW,
-             v: () => AW,
+             w: () => XC,
```

#### 1735. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26781-L26782` → after: `L27974-L27975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27974-L27975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27974-L27975) · [Before (L26781-L26782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26781-L26782)

```diff
-           var mW = OW(27),
-             EW = OW(1296);
+           var oC = lC(29),
+             aC = lC(1442);
```

#### 1736. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26785` → after: `L27978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27978) · [Before (L26785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26785)

```diff
-             WW.left = iW ? `${iW.rect.left}px` : "0px", WW.top = iW ? `${iW.rect.top}px` : "0px", WW.right = iW ? "auto" : "0px", WW.bottom = iW ? "auto" : "0px", WW.width = iW ? `${iW.bufferSize.width}px` : "", WW.height = iW ? `${iW.bufferSize.height}px` : OW
+             CC.left = DC ? `${DC.rect.left}px` : "0px", CC.top = DC ? `${DC.rect.top}px` : "0px", CC.right = DC ? "auto" : "0px", CC.bottom = DC ? "auto" : "0px", CC.width = DC ? `${DC.bufferSize.width}px` : "", CC.height = DC ? `${DC.bufferSize.height}px` : lC
```

#### 1737. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26791` → after: `L27984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27984) · [Before (L26791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26791)

```diff
-             WW.transformOrigin = "0 0", WW.transform = 1 !== OW || 1 !== mW ? `scale(${OW}, ${mW})` : ""
+             CC.transformOrigin = "0 0", CC.transform = 1 !== lC || 1 !== oC ? `scale(${lC}, ${oC})` : ""
```

#### 1738. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26800` → after: `L27993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L27993) · [Before (L26800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26800)

```diff
-               LW = WW ? iW : null
+               KC = CC ? DC : null
```

#### 1739. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26829` → after: `L28022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28022) · [Before (L26829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26829)

```diff
-             mW.l.iZ("gamePlayable")
+             oC.h.zb("gamePlayable")
```

#### 1740. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26833` → after: `L28028-L28032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28028-L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28028-L28032) · [Before (L26833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26833)

```diff
-             mW.l.iZ("gameJoined")
+             oC.h.zb(EC)
+           }
+ 
+           function nC() {
+             oC.h.zb("gameJoined")
```

#### 1741. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26837` → after: `L28036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28036) · [Before (L26837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26837)

```diff
-             mW.l.iZ("wasmLoadStep", {
+             oC.h.zb("wasmLoadStep", {
```

#### 1742. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26845` → after: `L28044-L28048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28044-L28048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28044-L28048) · [Before (L26845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26845)

```diff
-             mW.l.iZ("viewWait", WW)
+             oC.h.zb("gameCodeLoaded", CC)
+           }
+ 
+           function jC(CC) {
+             oC.h.zb("viewWait", CC)
```

#### 1743. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26849` → after: `L28052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28052) · [Before (L26849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26849)

```diff
-             mW.l.iZ("joinAdHoldEnded")
+             oC.h.zb("joinAdHoldEnded")
```

#### 1744. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26861` → after: `L28064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28064) · [Before (L26861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26861)

```diff
-               }, this.label = `a shell ${WW} listener`
+               }, this.label = `a shell ${CC} listener`
```

#### 1745. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26905` → after: `L28108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28108) · [Before (L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26905)

```diff
-         }, , (WW, iW, OW) => {
+         }, , , , , , , , (CC, DC, lC) => {
```

#### 1746. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26911` → after: `L28114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28114) · [Before (L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26911)

```diff
-             ub: () => zW,
+             sr: () => YC,
```

#### 1747. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26922-L26931` → after: `L28125-L28134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28125-L28134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28125-L28134) · [Before (L26922-L26931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26922-L26931)

```diff
-           var mW = OW(195),
-             EW = OW(649),
-             NW = OW(1189),
-             PW = OW(698),
-             LW = OW(690),
-             cW = OW(136),
-             wW = OW(1305),
-             tW = OW(683),
-             ZW = OW(1313),
-             xW = OW(1319);
+           var oC = lC(242),
+             aC = lC(710),
+             PC = lC(1323),
+             AC = lC(775),
+             KC = lC(759),
+             LC = lC(157),
+             vC = lC(1464),
+             bC = lC(748),
+             cC = lC(1470),
+             hC = lC(1475);
```

#### 1748. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26940` → after: `L28143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28143) · [Before (L26940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26940)

```diff
-             return !(0, mW.h)()
+             return !(0, oC.n)()
```

#### 1749. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26945` → after: `L28148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28148) · [Before (L26945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26945)

```diff
-             return sW() && ((0, mW.e)() || WW() < AW)
+             return RC() && ((0, oC.h)() || CC() < QC)
```

#### 1750. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26947-L26948` → after: `L28150-L28151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28150-L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28150-L28151) · [Before (L26947-L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26947-L26948)

```diff
-           const KW = MW() || sW() && (0, PW.n)(),
-             SW = null === PW.o ? 10 : 50,
+           const xC = EC() || RC() && (0, AC.p)(),
+             nC = null === AC.t ? 10 : 50,
```

#### 1751. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26963` → after: `L28166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28166) · [Before (L26963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26963)

```diff
-             const OW = null !== (iW = WW.toLowerCase().split("/")[1]) && void 0 !== iW ? iW : "";
+             const lC = null !== (DC = CC.toLowerCase().split("/")[1]) && void 0 !== DC ? DC : "";
```

#### 1752. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26981` → after: `L28184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28184) · [Before (L26981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26981)

```diff
-                   filename: `app:///wasm/${mW[1]}`,
+                   filename: `app:///wasm/${oC[1]}`,
```

#### 1753. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26987` → after: `L28190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28190) · [Before (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L26987)

```diff
-                   filename: `app:///${WW.filename.slice(iW.length).split(/[?#]/)[0]}`
+                   filename: `app:///${CC.filename.slice(DC.length).split(/[?#]/)[0]}`
```

#### 1754. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27012-L27013` → after: `L28215-L28216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28215-L28216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28215-L28216) · [Before (L27012-L27013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27012-L27013)

```diff
-                 const WW = (null !== (iW = null === mW || void 0 === mW ? void 0 : mW.frames) && void 0 !== iW ? iW : []).find((WW => jW.test(WW.filename)));
-                 if (WW && (0, wW.k)(WW.filename)) return null
+                 const CC = (null !== (DC = null === oC || void 0 === oC ? void 0 : oC.frames) && void 0 !== DC ? DC : []).find((CC => yC.test(CC.filename)));
+                 if (CC && (0, vC.n)(CC.filename)) return null
```

#### 1755. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27035-L27036` → after: `L28238-L28239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28238-L28239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28238-L28239) · [Before (L27035-L27036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27035-L27036)

```diff
-               mW && (OW.longest_script_source_url = (0, xW.s)(mW));
-               EW && (OW.longest_script_invoker = (0, xW.k)(EW, NW));
+               oC && (lC.longest_script_source_url = (0, hC.p)(oC));
+               aC && (lC.longest_script_invoker = (0, hC.h)(aC, PC));
```

#### 1756. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27039` → after: `L28242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28242) · [Before (L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27039)

```diff
-               "number" === typeof LW && Object.assign(OW, (0, ZW.b)(LW, OW));
+               "number" === typeof KC && Object.assign(lC, (0, cC.d)(KC, lC));
```

#### 1757. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27076-L27077` → after: `L28279-L28280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28279-L28280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28279-L28280) · [Before (L27076-L27077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27076-L27077)

```diff
-             return HW ??= OW.e(38).then((() => OW(7685))).then((WW => WW.initializeFaro({
-               url: (0, cW.isDiscordClient)() ? `https://${NW.d.discordDomain}/jotunn/r` : lW,
+             return sC ??= lC.e(38).then((() => lC(7925))).then((CC => CC.initializeFaro({
+               url: (0, LC.isDiscordClient)() ? `https://${PC.c.discordDomain}/jotunn/r` : kC,
```

#### 1758. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27080-L27082` → after: `L28283-L28285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28283-L28285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28283-L28285) · [Before (L27080-L27082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27080-L27082)

```diff
-                 version: String(EW.d),
-                 release: String(EW.d),
-                 environment: (0, mW.e)() ? "preprod" : "prod"
+                 version: String(aC.c),
+                 release: String(aC.c),
+                 environment: (0, oC.h)() ? "preprod" : "prod"
```

#### 1759. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27126` → after: `L28329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28329) · [Before (L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27126)

```diff
-                   NW = null !== (iW = (0, tW.peekVisitSessionId)()) && void 0 !== iW ? iW : null === EW || void 0 === EW ? void 0 : EW.id;
+                   PC = null !== (DC = (0, bC.peekVisitSessionId)()) && void 0 !== DC ? DC : null === aC || void 0 === aC ? void 0 : aC.id;
```

#### 1760. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27151` → after: `L28354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28354) · [Before (L27151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27151)

```diff
-             KW && ((0, ZW.f)(), GW((() => {}), "Failed to start web vitals logging"))
+             xC && ((0, cC.i)(), fC((() => {}), "Failed to start web vitals logging"))
```

#### 1761. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27190` → after: `L28393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28393) · [Before (L27190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27190)

```diff
-                   ...(0, LW.c)(),
+                   ...(0, KC.e)(),
```

#### 1762. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27194` → after: `L28397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28397) · [Before (L27194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27194)

```diff
-                   return WW instanceof Error ? WW : new Error("string" === typeof WW ? WW : String(WW))
+                   return CC instanceof Error ? CC : new Error("string" === typeof CC ? CC : String(CC))
```

#### 1763. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27196-L27198` → after: `L28399-L28401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28399-L28401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28399-L28401) · [Before (L27196-L27198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27196-L27198)

```diff
-                 EW = `${mW.name}: ${mW.message}`;
-               if ((0, wW.f)(EW)) return;
-               const NW = `${EW}|${JSON.stringify(OW)}`,
+                 aC = `${oC.name}: ${oC.message}`;
+               if ((0, vC.h)(aC)) return;
+               const PC = `${aC}|${JSON.stringify(lC)}`,
```

#### 1764. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27215` → after: `L28418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28418) · [Before (L27215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27215)

```diff
-         }, , (WW, iW, OW) => {
+         }, , , , , , (CC, DC, lC) => {
```

#### 1765. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27220-L27221` → after: `L28422-L28424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28422-L28424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28422-L28424) · [Before (L27220-L27221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27220-L27221)

```diff
-             g: () => cW,
-             k: () => PW
+             h: () => vC,
+             k: () => LC,
+             n: () => AC
```

#### 1766. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27239` → after: `L28442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28442) · [Before (L27239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27239)

```diff
-         }, , , , , , , , (WW, iW, OW) => {
+         }, , , , , , (CC, DC, lC) => {
```

#### 1767. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27241-L27243` → after: `L28444-L28446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28444-L28446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28444-L28446) · [Before (L27241-L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27241-L27243)

```diff
-             b: () => jW,
-             c: () => kW,
-             f: () => bW
+             d: () => yC,
+             g: () => XC,
+             i: () => rC
```

#### 1768. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27245-L27246` → after: `L28448-L28449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28448-L28449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28448-L28449) · [Before (L27245-L27246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27245-L27246)

```diff
-           var mW = OW(1305);
-           const EW = [...mW.b, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
+           var oC = lC(1464);
+           const aC = [...oC.c, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
```

#### 1769. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27261-L27263` → after: `L28464-L28466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28464-L28466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28464-L28466) · [Before (L27261-L27263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27261-L27263)

```diff
-             const wW = `.${cW}`,
-               tW = WW => wW.includes(`.${WW}`);
-             return EW.some(tW) || mW.c.some((WW => OW.pathname.includes(WW))) ? "ad" : NW.some(tW) ? "portal" : PW.some(tW) ? "analytics" : "other"
+             const vC = `.${LC}`,
+               bC = CC => vC.includes(`.${CC}`);
+             return aC.some(bC) || oC.f.some((CC => lC.pathname.includes(CC))) ? "ad" : PC.some(bC) ? "portal" : AC.some(bC) ? "analytics" : "other"
```

#### 1770. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27267` → after: `L28470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28470) · [Before (L27267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27267)

```diff
-             return "finished" === WW ? WW : iW.responseEnd <= OW ? "finished" : "started"
+             return "finished" === CC ? CC : DC.responseEnd <= lC ? "finished" : "started"
```

#### 1771. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27274-L27275` → after: `L28477-L28478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28477-L28478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28477-L28478) · [Before (L27274-L27275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27274-L27275)

```diff
-             const EW = null !== (OW = WW.split(">").pop()) && void 0 !== OW ? OW : "",
-               NW = EW.startsWith("#") ? "" : null !== (mW = EW.split(".")[0]) && void 0 !== mW ? mW : "";
+             const aC = null !== (lC = CC.split(">").pop()) && void 0 !== lC ? lC : "",
+               PC = aC.startsWith("#") ? "" : null !== (oC = aC.split(".")[0]) && void 0 !== oC ? oC : "";
```

#### 1772. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27303` → after: `L28506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28506) · [Before (L27303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27303)

```diff
-               const EW = null !== (OW = null === (mW = performance.getEntriesByType("navigation")[0]) || void 0 === mW ? void 0 : mW.activationStart) && void 0 !== OW ? OW : 0,
+               const aC = null !== (lC = null === (oC = performance.getEntriesByType("navigation")[0]) || void 0 === oC ? void 0 : oC.activationStart) && void 0 !== lC ? lC : 0,
```

#### 1773. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27342` → after: `L28545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28545) · [Before (L27342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27342)

```diff
-         }, , , , , , (WW, iW, OW) => {
+         }, , , , , (CC, DC, lC) => {
```

#### 1774. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27347` → after: `L28550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28550) · [Before (L27347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27347)

```diff
-             k: () => cW,
+             h: () => LC,
```

#### 1775. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27349-L27350` → after: `L28552-L28553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28552-L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28552-L28553) · [Before (L27349-L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27349-L27350)

```diff
-             p: () => NW,
-             s: () => LW
+             o: () => PC,
+             p: () => KC
```

#### 1776. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27377` → after: `L28580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28580) · [Before (L27377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27377)

```diff
-             return "data:" === iW.protocol ? "data:" : "blob:" === iW.protocol ? `blob:${iW.origin}` : `${iW.protocol}//${iW.host}${iW.pathname}`.slice(0, EW)
+             return "data:" === DC.protocol ? "data:" : "blob:" === DC.protocol ? `blob:${DC.origin}` : `${DC.protocol}//${DC.host}${DC.pathname}`.slice(0, lC)
```

#### 1777. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27381` → after: `L28584-L28585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28584-L28585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28584-L28585) · [Before (L27381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27381)

```diff
-             return "classic-script" === iW || "module-script" === iW ? LW(WW) : WW.replace(/(\[src=)(.*)(\][^\]]*)$/, ((WW, iW, OW, mW) => `${iW}${function(WW){let iW;try{iW=new URL(WW)}catch{return""}return""===iW.host?"":`
+             let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC;
+             return "classic-script" === DC || "module-script" === DC ? KC(CC, lC) : CC.replace(/(\[src=)(.*)(\][^\]]*)$/, ((CC, DC, lC, oC) => `${DC}${function(CC){let DC;try{DC=new URL(CC)}catch{return""}return""===DC.host?"":`
```

#### 1778. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27384` → after: `L28588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/main.js#L28588) · [Before (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/main.js#L27384)

```diff
-                   } //${iW.host}`}(OW)}${mW}`)).slice(0,EW)}function wW(WW){return WW.slice(0,EW)}class tW{constructor(WW,iW){this.client=WW,this.send=iW,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(WW){this.windowLo … [truncated]
+                   } //${DC.host}`}(lC)}${oC}`)).slice(0,lC)}function vC(CC){return CC.slice(0,aC)}class bC{constructor(CC,DC){this.client=CC,this.send=DC,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(CC){this.windowLo … [truncated]
```
