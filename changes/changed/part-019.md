# Changed — Bundle Modifications Report (Part 019 / 133)

- **Updated at**: `2026-12-19T01:24 JST`
- **Part**: `19 / 133` (**365** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (kq0h7.48001e13 → wnn0nb.b9159c50 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (2853 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1246. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L11979-L12006` → after: `L12163-L12169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12163-L12169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12163-L12169) · [Before (L11979-L12006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L11979-L12006)

```diff
-               function DO(...OO) {
-                 if (OO[XM[0]] = XM[3], !OO[XM[1]]) return -XM[3];
-                 const MO = DO(OO[XM[1]].left),
-                   TO = DO(OO[XM[1]].right),
-                   SO = Math.abs(MO - TO);
-                 if (MO === 1 / 0 || TO === 1 / 0 || SO > XM[3]) return 1 / 0;
-                 return Math.max(MO, TO) + XM[3]
-               }
-               OO[XM[0]] = XM[1], window[XM[17] + XM[18] + XM[19] + XM[20]] = {
-                 buildCharacterMap: function(...OO) {
-                   OO[XM[0]] = XM[3];
-                   const DO = {};
-                   for (let MO of OO[XM[1]].replace(/[^w]/g, "").toLowerCase()) DO[MO] = DO[MO] + XM[3] || XM[3];
-                   return DO
-                 },
-                 isAnagrams: function(...OO) {
- ... (12 more removed lines; see GitHub link above)
+               VN(ee[XN[0]] = XN[3], ee[XN[32]] = function(...ee) {
+                 for (VN(ee[XN[0]] = XN[13], ee[-XN[22]] = XN[3], ee[XN[5]] = {}, ee[XN[28]] = XN[3], ee[-XN[29]] = XN[3], ee[XN[31]] = XN[3], ee[XN[27]] = ee[XN[3]].length), ee[XN[26]] = XN[3]; ee[XN[26]] < ee[XN[27]]; ee[XN[26]]++) {
+                   for (VN(ee[XN[5]] = {}, ee[XN[28]] = XN[3], ee[-XN[29]] = XN[13]), ee[XN[30]] = ee[XN[26]] + XN[13]; ee[XN[30]] < ee[XN[27]]; ee[XN[30]]++) ee[XN[3]][ee[XN[26]]].x !== ee[XN[3]][ee[XN[30]]].x || ee[XN[3]][ee[XN[26]]].y !== ee[XN[3]][ee[XN[30]]].y ? (ee[XN[3]][ee … [truncated]
+                   VN(ee[XN[28]] += ee[-XN[29]], ee[-XN[22]] = Math.max(ee[-XN[22]], ee[XN[28]]))
+                 }
+                 return ee[-XN[22]]
+               }, console.log(ee[XN[32]]))
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12008-L12015` → after: `L12171-L12179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12171-L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12171-L12179) · [Before (L12008-L12015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12008-L12015)

```diff
-             if ("czH4VD3" in pM && TO(), LO.butto) {
-               function SO() {
-                 var OO;
-                 wM(OO = function(...DO) {
-                   return wM(DO[XM[0]] = XM[21], DO[XM[21]] = XM[5]), DO[XM[6]] >= DO[XM[4]].length ? XM[14] : DO[XM[15]]["" + DO[XM[10]] + DO[XM[8]] + DO[XM[6]]] !== XM[22] ? DO[XM[15]]["" + DO[XM[10]] + DO[XM[8]] + DO[XM[6]]] : (DO[XM[4]][DO[XM[6]]] === DO[XM[1]][DO[XM[10]]] &&  … [truncated]
-                 }, console.log((function(...DO) {
-                   return wM(DO[XM[0]] = XM[10], DO[XM[12]] = {}), DO[XM[4]].length !== DO[XM[1]].length + DO[XM[3]].length ? XM[5] : OO(DO[XM[1]], DO[XM[3]], DO[XM[4]], XM[1], XM[1], XM[1], DO[XM[12]])
-                 })))
+             "vsEuoXf" in dN && qe(), Pe[XN[5]] = 5 | Pe[XN[5]]
+           } else ee[XN[17]]++ === XN[4] ? (ee[XN[17]] = XN[3], Pe[XN[5]] = Pe[XN[5]] | XN[5]) : Pe[XN[5]] = Pe[XN[5]] | XN[6]
+         } else {
+           function ye() {
+             var ee, Pe, Ne;
+             VN(ee = function(...Me) {
+               for (Me[XN[0]] = XN[4], Me[XN[17]] = Me[XN[6]]; Me[XN[17]] < Me[XN[5]]; Me[XN[17]]++) {
+                 if (Me[XN[13]].length !== Me[XN[17]]) return;
+                 for (Me[XN[18]] = XN[3]; Me[XN[18]] < Me[XN[5]]; Me[XN[18]]++) Ne(Me[XN[13]], [Me[XN[17]], Me[XN[18]]]) && (VN(Me[XN[13]].push([Me[XN[17]], Me[XN[18]]]), ee(Me[XN[3]], Me[XN[13]], Me[XN[5]], Me[XN[17]] + XN[13])), Me[XN[13]].length === Me[XN[5]] && Me[XN[3]].push( … [truncated]
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12017-L12032` → after: `L12181-L12188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12181-L12188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12181-L12188) · [Before (L12017-L12032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12017-L12032)

```diff
-               "imVN99B" in pM && SO(), DO[-XM[8]] = DO[-XM[8]] | XM[6]
-             } else if (OO[-XM[23]]++ === XM[8]) {
-               function HO(...OO) {
-                 var DO;
-                 wM(OO[XM[0]] = XM[1], DO = function(...OO) {
-                   wM(OO[XM[0]] = XM[3], this.capacity = OO[XM[1]], this.length = XM[1], this.map = {}, this.head = XM[2], this.tail = XM[2])
-                 }, DO.prototype.get = function(...OO) {
-                   var DO;
-                   return wM(OO[XM[0]] = XM[3], DO = this.map[OO[XM[1]]]), DO ? (this.remove(DO), this.insert(DO.key, DO.val), DO.val) : -XM[3]
-                 }, DO.prototype.put = function(...OO) {
-                   wM(OO[XM[0]] = XM[4], this.map[OO[XM[1]]] ? (this.remove(this.map[OO[XM[1]]]), this.insert(OO[XM[1]], OO[XM[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(OO[XM[1]], OO[XM[3]])) : (this.insert(OO[XM[1]], OO[XM[3]]), this.length++))
-                 }, DO.prototype.remove = function(...OO) {
-                   wM(OO[XM[0]] = XM[3], OO[-XM[24]] = OO[XM[1]].prev, OO[XM[4]] = OO[XM[1]].next), OO[XM[4]] && (OO[XM[4]].prev = OO[-XM[24]]), OO[-XM[24]] && (OO[-XM[24]].next = OO[XM[4]]), this.head === OO[XM[1]] && (this.head = OO[XM[4]]), this.tail === OO[XM[1]] && (this.tail … [truncated]
-                 }, DO.prototype.insert = function(...OO) {
-                   wM(OO[XM[0]] = XM[4], OO[XM[12]] = new List(OO[XM[1]], OO[XM[3]]), this.tail ? (this.tail.next = OO[XM[12]], OO[XM[12]].prev = this.tail, this.tail = OO[XM[12]]) : (this.tail = OO[XM[12]], this.head = OO[XM[12]]), this.map[OO[XM[1]]] = OO[XM[12]])
-                 }, console.log(DO))
+             }, Pe = function(...ee) {
+               for (VN(ee[XN[0]] = XN[13], ee[XN[20]] = [], ee[-XN[19]] = ee[XN[3]].length), ee[XN[6]] = XN[3]; ee[XN[6]] < ee[-XN[19]]; ee[XN[6]]++)
+                 for (ee[XN[20]][ee[XN[6]]] = "", ee[XN[21]] = XN[3]; ee[XN[21]] < ee[-XN[19]]; ee[XN[21]]++) ee[XN[20]][ee[XN[6]]] += ee[XN[3]][ee[XN[6]]][XN[13]] === ee[XN[21]] ? "Q" : ".";
+               return ee[XN[20]]
+             }, Ne = function(...ee) {
+               for (VN(ee[XN[0]] = XN[5], ee[XN[23]] = ee[XN[3]].length), ee[XN[22]] = XN[3]; ee[XN[22]] < ee[XN[23]]; ee[XN[22]]++) {
+                 if (ee[XN[3]][ee[XN[22]]][XN[3]] === ee[XN[13]][XN[3]] || ee[XN[3]][ee[XN[22]]][XN[13]] === ee[XN[13]][XN[13]]) return XN[24];
+                 if (Math.abs((ee[XN[3]][ee[XN[22]]][XN[3]] - ee[XN[13]][XN[3]]) / (ee[XN[3]][ee[XN[22]]][XN[13]] - ee[XN[13]][XN[13]])) === XN[13]) return XN[24]
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12034-L12035` → after: `L12190-L12193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12190-L12193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12190-L12193) · [Before (L12034-L12035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12034-L12035)

```diff
-               "ycOdsmA" in pM && HO(), wM(OO[-XM[23]] = XM[1], DO[-XM[8]] = DO[-XM[8]] | XM[4])
-             } else DO[-XM[8]] = DO[-XM[8]] | XM[10]
+               return !0
+             }, console.log((function(...Pe) {
+               return VN(Pe[XN[0]] = XN[13], Pe[XN[13]] = []), (Pe[XN[3]] === XN[13] || Pe[XN[3]] >= XN[4]) && ee(Pe[XN[13]], [], Pe[XN[3]], XN[3]), Pe[XN[13]]
+             })))
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12037-L12038` → after: `L12195-L12197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12195-L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12195-L12197) · [Before (L12037-L12038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12037-L12038)

```diff
-         else DO[-XM[8]] = DO[-XM[8]] | XM[3];
-         return DO[-XM[8]]
+           "l6WS3VN" in dN && ye(), Pe[XN[5]] = Pe[XN[5]] | XN[13]
+         }
+         return Pe[XN[5]]
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12041-L12045` → after: `L12200-L12204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12200-L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12200-L12204) · [Before (L12041-L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12041-L12045)

```diff
-     MO(1779), MO(45171), MO(45153), MO(44772), MO(44756);
-     MO(45038);
-     var CM = MO(44978),
-       ZM = MO(44807),
-       KM = MO(45565);
+     Ne(1818), Ne(45021), Ne(45004), Ne(44649), Ne(44629);
+     Ne(44885);
+     var FN = Ne(44834),
+       SN = Ne(44681),
+       ZN = Ne(45348);
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12050-L12051` → after: `L12209-L12210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12209-L12210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12209-L12210) · [Before (L12050-L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12050-L12051)

```diff
-     MO(45302), MO(45336), MO(45363);
-     MO(44151), MO(3372);
+     Ne(45133), Ne(45161), Ne(45175);
+     Ne(44061), Ne(3437);
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12053` → after: `L12212-L12214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12212-L12214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12212-L12214) · [Before (L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12053)

```diff
-     const sM = ["length", 0, 1, !1, void 0, "e", "a", 5, null, 2, 6, "d", 3];
+     const KN = ["length", 0, null, 1, 2, 64, 118, 3, "e", "a", "b", 6, 5, 187, 4, "d"];
+ 
+     function zN() {}
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12058-L12096` → after: `L12219-L12246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12219-L12246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12219-L12246) · [Before (L12058-L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12058-L12096)

```diff
-     "czgetl" in function() {} && function(...OO) {
-       function DO(...OO) {
-         OO[sM[0]] = sM[2];
-         const DO = {};
-         for (let MO of OO[sM[1]].replace(/[^w]/g, "").toLowerCase()) DO[MO] = DO[MO] + sM[2] || sM[2];
-         return DO
-       }
- 
-       function MO(...OO) {
-         OO[sM[0]] = sM[9];
-         const DO = buildCharMap(OO[sM[1]]),
-           MO = buildCharMap(OO[sM[2]]);
-         for (let TO in DO)
-           if (DO[TO] !== MO[TO]) return sM[3];
-         return Object.keys(DO).length === Object.keys(MO).length || sM[3]
-       }
- ... (23 more removed lines; see GitHub link above)
+     "SdviCOx" in zN && function(...ee) {
+       var Pe;
+       WN(ee[KN[0]] = KN[1], Pe = function(...ee) {
+         WN(ee[KN[0]] = KN[3], this.capacity = ee[KN[1]], this.length = KN[1], this.map = {}, this.head = KN[2], this.tail = KN[2])
+       }, Pe.prototype.get = function(...ee) {
+         var Pe;
+         return WN(ee[KN[0]] = KN[3], Pe = this.map[ee[KN[1]]]), Pe ? (this.remove(Pe), this.insert(Pe.key, Pe.val), Pe.val) : -KN[3]
+       }, Pe.prototype.put = function(...ee) {
+         WN(ee[KN[0]] = KN[4], this.map[ee[KN[1]]] ? (this.remove(this.map[ee[KN[1]]]), this.insert(ee[KN[1]], ee[KN[3]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ee[KN[1]], ee[KN[3]])) : (this.insert(ee[KN[1]], ee[KN[3]]), this.length++))
+       }, Pe.prototype.remove = function(...ee) {
+         WN(ee[KN[0]] = KN[3], ee[KN[3]] = ee[KN[1]].prev, ee[KN[4]] = ee[KN[1]].next), ee[KN[4]] && (ee[KN[4]].prev = ee[KN[3]]), ee[KN[3]] && (ee[KN[3]].next = ee[KN[4]]), this.head === ee[KN[1]] && (this.head = ee[KN[4]]), this.tail === ee[KN[1]] && (this.tail = ee[KN[3]]), del … [truncated]
+       }, Pe.prototype.insert = function(...ee) {
+         WN(ee[KN[0]] = KN[4], ee[KN[4]] = new List(ee[KN[1]], ee[KN[3]]), this.tail ? (this.tail.next = ee[KN[4]], ee[KN[4]].prev = this.tail, this.tail = ee[KN[4]]) : (this.tail = ee[KN[4]], this.head = ee[KN[4]]), this.map[ee[KN[1]]] = ee[KN[4]])
+       }, console.log(Pe))
+     }(), jN = (ee, Pe, Ne, Me) => {
+       var qe, ye, Ye, te, le;
+ ... (12 more added lines; see GitHub link above)
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12098-L12104` → after: `L12248-L12254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12248-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12248-L12254) · [Before (L12098-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12098-L12104)

```diff
-         Wa: OO[sM[1]],
-         fa: (OO[sM[6]] = qO.g.lifeformMeshToBodyPart[OO[sM[2]] === sM[8] || void 0 === OO[sM[2]] || (OO[sM[7]] = OO[sM[2]].split("|")) === sM[8] || void 0 === OO[sM[7]] ? void 0 : OO[sM[7]][sM[1]]]) !== sM[8] && void 0 !== OO[sM[6]] ? OO[sM[6]] : sM[8],
-         eI: OO[sM[9]],
-         Na: (OO[sM[10]] = (OO[sM[11]] = OO[sM[12]].pU.AuO(OO[sM[12]].wW)) === sM[8] || void 0 === OO[sM[11]] || (OO[sM[5]] = OO[sM[11]].inventory.getItemAtSelectedSlot()) === sM[8] || void 0 === OO[sM[5]] ? void 0 : OO[sM[5]].name) !== sM[8] && void 0 !== OO[sM[10]] ? OO[sM[10]]  … [truncated]
-         la: lO.v,
-         da: DO,
-         qa: RM
+         jQ: ee,
+         KQ: (qe = Te[KN[15]].lifeformMeshToBodyPart[Pe === KN[2] || void 0 === Pe || (ye = Pe.split("|")) === KN[2] || void 0 === ye ? void 0 : ye[KN[1]]]) !== KN[2] && void 0 !== qe ? qe : KN[2],
+         Pt: Ne,
+         st: (Ye = (te = Me.pW.Ple(Me.Ip)) === KN[2] || void 0 === te || (le = te.inventory.getItemAtSelectedSlot()) === KN[2] || void 0 === le ? void 0 : le.name) !== KN[2] && void 0 !== Ye ? Ye : KN[2],
+         zQ: we.o,
+         WQ: se,
+         kQ: kN
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12111-L12115` → after: `L12261-L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12261-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12261-L12265) · [Before (L12111-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12111-L12115)

```diff
-     MO(44746);
-     new PO.g, new PO.e, new PO.e;
-     MO(45570);
-     var jM = MO(44742);
-     MO(45574), MO(45185), MO(44748);
+     Ne(44622);
+     new he.g, new he.d, new he.d;
+     Ne(45356);
+     var DN = Ne(44619);
+     Ne(45360), Ne(45032), Ne(44624);
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12118` → after: `L12268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12268) · [Before (L12118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12118)

```diff
-       const TO = OO.pU.getState(DO, "rigAnimation");
+       const Me = ee.pW.getState(Pe, "rigAnimation");
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12124` → after: `L12274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12274) · [Before (L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12124)

```diff
-       return null !== (MO = OO.pU.getState(DO, "animator")) && void 0 !== MO ? MO : null
+       return null !== (Ne = ee.pW.getState(Pe, "animator")) && void 0 !== Ne ? Ne : null
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12128-L12129` → after: `L12278-L12279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12278-L12279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12278-L12279) · [Before (L12128-L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12128-L12129)

```diff
-       const MO = yM(OO, DO.gSO);
-       return null !== MO && MO.dF.tSO && !(0, jM.g)(OO, DO.gSO, DO.kF)
+       const Ne = vN(ee, Pe.vqe);
+       return null !== Ne && Ne.uC.xye && !(0, DN.d)(ee, Pe.vqe, Pe.eC)
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12131-L12133` → after: `L12281-L12283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12281-L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12281-L12283) · [Before (L12131-L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12131-L12133)

```diff
-     new PO.k(1, 0, 0), new PO.g, new PO.e, new PO.g;
-     new EO.e(1, 0, 0, .5), new EO.e(1, 0, 0, 1), new EO.e(1, .75, .1, 1);
-     new EO.e(0, 0, 0, 0);
+     new he.k(1, 0, 0), new he.g, new he.d, new he.g;
+     new me.g(1, 0, 0, .5), new me.g(1, 0, 0, 1), new me.g(1, .75, .1, 1);
+     new me.g(0, 0, 0, 0);
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12137-L12138` → after: `L12287-L12288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12287-L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12287-L12288) · [Before (L12137-L12138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12137-L12138)

```diff
-     var fM = MO(45262),
-       NM = MO(9620);
+     var UN = Ne(45102),
+       wN = Ne(9787);
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12149` → after: `L12299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12299) · [Before (L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12149)

```diff
-       if ((null === (TO = dO.j[OO]) || void 0 === TO ? void 0 : TO.meta.rootId) !== DO) return !1;
+       if ((null === (Me = Ee.e[ee]) || void 0 === Me ? void 0 : Me.meta.rootId) !== Pe) return !1;
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12154-L12155` → after: `L12304-L12305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12304-L12305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12304-L12305) · [Before (L12154-L12155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12154-L12155)

```diff
-         } = dO.j[OO].meta;
-         return DO === NM.e.bot ? [0, 1, 0] : DO === NM.e.top ? [0, -1, 0] : lM[MO]
+         } = Ee.e[ee].meta;
+         return Pe === wN.d.bot ? [0, 1, 0] : Pe === wN.d.top ? [0, -1, 0] : EN[Ne]
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12162-L12163` → after: `L12312-L12313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12312-L12313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12312-L12313) · [Before (L12162-L12163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12162-L12163)

```diff
-       const MO = null === (DO = dO.j[OO]) || void 0 === DO ? void 0 : DO.slabFullBlock;
-       return void 0 === MO ? null : dO.j[MO].id
+       const Ne = null === (Pe = Ee.e[ee]) || void 0 === Pe ? void 0 : Pe.slabFullBlock;
+       return void 0 === Ne ? null : Ee.e[Ne].id
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12178-L12192` → after: `L12328-L12342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12328-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12328-L12342) · [Before (L12178-L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12178-L12192)

```diff
-     MO(45589);
-     var rM = MO(9632),
-       cM = MO(1856),
-       JM = (MO(45581), MO(6126)),
-       BM = MO(6065),
-       mM = MO(45250),
-       FM = MO(6067),
-       tM = MO(45308),
-       oM = MO(44870),
-       vM = MO(44909),
-       VM = MO(44891),
-       bM = MO(44813),
-       GM = MO(45228),
-       nM = MO(45073),
-       OT = MO(45316);
+     Ne(45379), Ne(9802);
+     var GN = Ne(9798),
+       rN = Ne(1889),
+       BN = (Ne(45366), Ne(6263)),
+       CN = Ne(6197),
+       fN = Ne(45094),
+       IN = Ne(6199),
+       iN = Ne(45142),
+       ON = Ne(44748),
+       cN = Ne(44780),
+       aN = Ne(44775),
+       bN = Ne(44689),
+       eM = Ne(45069),
+       PM = Ne(44922),
+       NM = Ne(45145);
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12197` → after: `L12347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12347) · [Before (L12197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12197)

```diff
-       const MO = BM.b.getTexture(DO, FM.k.BLOCK).url,
+       const Ne = CN.d.getTexture(Pe, IN.f.BLOCK).url,
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12200` → after: `L12350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12350) · [Before (L12200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12200)

```diff
-       const SO = (0, VM.m)(OO, {
+       const qe = (0, aN.k)(ee, {
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12204` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12354) · [Before (L12204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12204)

```diff
-           samplingMode: VM.e.nearestNearestMipLinear,
+           samplingMode: aN.c.nearestNearestMipLinear,
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12213-L12215` → after: `L12363-L12365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12363-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12363-L12365) · [Before (L12213-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12213-L12215)

```diff
-         } = (0, oM.f)({
-           name: `${DO}BlockModelMeshMat`,
-           TO: OO,
+         } = (0, ON.c)({
+           name: `${Pe}BlockModelMeshMat`,
+           AN: ee,
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12218` → after: `L12368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12368) · [Before (L12218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12218)

```diff
-             transparencyMode: bM.d.MATERIAL_ALPHATEST,
+             transparencyMode: bN.b.MATERIAL_ALPHATEST,
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12238` → after: `L12388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12388) · [Before (L12238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12238)

```diff
-       return (0, GM.l)((0, gO.f)().YL, OO, (0, nM.g)({
+       return (0, eM.g)((0, Re.g)().yR, ee, (0, PM.i)({
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12253-L12254` → after: `L12403-L12404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12403-L12404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12403-L12404) · [Before (L12253-L12254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12253-L12254)

```diff
-         const MO = ST(`${DO}CstmPlnMdl1`);
-         MO.dW = !1, MO.rotation.set(...uO.rotation), MO.bakeCurrentTransformIntoVertices();
+         const Ne = YM(`${Pe}CstmPlnMdl1`);
+         Ne.pU = !1, Ne.rotation.set(...te.rotation), Ne.bakeCurrentTransformIntoVertices();
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12258-L12259` → after: `L12408-L12409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12408-L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12408-L12409) · [Before (L12258-L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12258-L12259)

```diff
-       const IO = (0, GM.i)(SO, HO.size > 1, !1);
-       return IO.dW = !1, IO
+       const Ye = (0, eM.f)(qe, ye.size > 1, !1);
+       return Ye.pU = !1, Ye
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12300` → after: `L12450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12450) · [Before (L12300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12300)

```diff
-       const SO = mM.b.getBlockAtlasMaterialForPlacement(OO, !!DO.transTex, !!DO.unlitStandaloneMesh),
+       const qe = fN.d.getBlockAtlasMaterialForPlacement(ee, !!Pe.transTex, !!Pe.unlitStandaloneMesh),
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12306` → after: `L12456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12456) · [Before (L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12306)

```diff
-       return HO.eZ(!0), HO
+       return ye.bZ(!0), ye
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12308-L12311` → after: `L12458-L12461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12458-L12461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12458-L12461) · [Before (L12308-L12311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12308-L12311)

```diff
-     var LT = MO(45360),
-       gT = MO(9626),
-       zT = MO(9668),
-       ET = MO(45236);
+     var LM = Ne(45172),
+       mM = Ne(9792),
+       hM = Ne(9818),
+       uM = Ne(45078);
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12315` → after: `L12465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12465) · [Before (L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12315)

```diff
-         wS: MO,
+         oP: Ne,
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12327` → after: `L12477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12477) · [Before (L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12327)

```diff
-           wS: MO[1],
+           oP: Ne[1],
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12332-L12333` → after: `L12482-L12483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12482-L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12482-L12483) · [Before (L12332-L12333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12332-L12333)

```diff
-       }(DO((0, gT.l)(OO.postPiece, null))), IO = PO.e.Translation(-SO, -MO, -HO).multiply(PO.e.Scaling(1 / TO, 1 / TO, 1 / TO)).multiply(PO.e.Translation(0, -.5, 0)), uO = (OO, MO) => {
-         const TO = TO => (0, ET.k)((0, ET.e)(DO((0, gT.l)(OO, TO))), MO.m);
+       }(Pe((0, mM.n)(ee.postPiece, null))), Ye = he.d.Translation(-qe, -Ne, -ye).multiply(he.d.Scaling(1 / Me, 1 / Me, 1 / Me)).multiply(he.d.Translation(0, -.5, 0)), te = (ee, Ne) => {
+         const Me = Me => (0, uM.i)((0, uM.d)(Pe((0, mM.n)(ee, Me))), Ne.m);
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12336` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12486) · [Before (L12336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12336)

```diff
-           arms: gT.n.map(((OO, DO) => TO(DO)))
+           arms: mM.p.map(((ee, Pe) => Me(Pe)))
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12341` → after: `L12491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12491) · [Before (L12341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12341)

```diff
-         top: uO(OO.topPiece, IO.multiply(PO.e.Translation(0, -1, 0))),
+         top: te(ee.topPiece, Ye.multiply(he.d.Translation(0, -1, 0))),
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12344` → after: `L12494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12494) · [Before (L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12344)

```diff
-           arms: kO.arms.map(((OO, DO) => (0, ET.i)([
+           arms: le.arms.map(((ee, Pe) => (0, uM.f)([
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12358` → after: `L12508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12508) · [Before (L12358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12358)

```diff
-       return (0, ET.i)([MO, ...SO].map((OO => [OO, null])))
+       return (0, uM.f)([Ne, ...qe].map((ee => [ee, null])))
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12370-L12371` → after: `L12520-L12521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12520-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12520-L12521) · [Before (L12370-L12371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12370-L12371)

```diff
-       if (!TO) throw new Error(`"${MO}" has no node named "${DO}"`);
-       if (!TO.length) throw new Error(`"${MO}" node "${DO}" has no mesh`);
+       if (!Me) throw new Error(`"${Ne}" has no node named "${Pe}"`);
+       if (!Me.length) throw new Error(`"${Ne}" node "${Pe}" has no mesh`);
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12374` → after: `L12524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12524) · [Before (L12374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12374)

```diff
-         return (0, ET.k)(MO, OO.worldMatrix(DO, !1)),
+         return (0, uM.i)(Ne, ee.worldMatrix(Pe, !1)),
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12388` → after: `L12538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12538) · [Before (L12388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12388)

```diff
-       return (0, ET.i)(SO)
+       return (0, uM.f)(qe)
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12390` → after: `L12540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12540) · [Before (L12390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12390)

```diff
-     var wT = MO(45298);
+     var FM = Ne(45127);
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12398-L12399` → after: `L12548-L12549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12548-L12549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12548-L12549) · [Before (L12398-L12399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12398-L12399)

```diff
-       const TO = BM.b.getModel(DO, FM.g.BLOCK).url,
-         SO = await (0, vM.g)("", OO, TO, (() => BM.b.getModelOverride(DO) ? {
+       const Me = CN.d.getModel(Pe, IN.e.BLOCK).url,
+         qe = await (0, cN.j)("", ee, Me, (() => CN.d.getModelOverride(Pe) ? {
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12402` → after: `L12552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12552) · [Before (L12402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12402)

```diff
-             rootUrl: BM.b.getModel(DO, FM.g.BLOCK, !0).url
+             rootUrl: CN.d.getModel(Pe, IN.e.BLOCK, !0).url
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12409` → after: `L12559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12559) · [Before (L12409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12409)

```diff
-       return DO ? MO & gT.e ? OO.stackedPost : OO.post : OO.top
+       return Pe ? Ne & mM.g ? ee.stackedPost : ee.post : ee.top
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12414` → after: `L12564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12564) · [Before (L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12414)

```diff
-       const HO = dO.u[(0, zT.h)(DO.textureInfo)];
+       const ye = Ee.s[(0, hM.k)(Pe.textureInfo)];
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12419-L12420` → after: `L12569-L12570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12569-L12570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12569-L12570) · [Before (L12419-L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12419-L12420)

```diff
-         const TO = (0, wT.i)();
-         for (let SO = 1; SO < MO.length; SO += 2) MO[SO] = (0, wT.g)(DO, MO[SO], TO)
+         const Me = (0, FM.g)();
+         for (let qe = 1; qe < Ne.length; qe += 2) Ne[qe] = (0, FM.d)(Pe, Ne[qe], Me)
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12426` → after: `L12576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12576) · [Before (L12426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12426)

```diff
-         } = null !== (SO = TO.named) && void 0 !== SO ? SO : {},
+         } = null !== (qe = Me.named) && void 0 !== qe ? qe : {},
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12428` → after: `L12578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12578) · [Before (L12428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12428)

```diff
-         QO = (0, GM.l)((0, gO.f)().YL, MO, {
+         Qe = (0, eM.g)((0, Re.g)().yR, Ne, {
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12433` → after: `L12583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12583) · [Before (L12433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12433)

```diff
-             color: (0, ZM.m)(IO, ZM.d, uO)
+             color: (0, SN.n)(Ye, SN.b, te)
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12436` → after: `L12586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12586) · [Before (L12436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12436)

```diff
-       return QO.material = mM.b.getBlockAtlasMaterialForPlacement(OO, !!DO.transTex, !!DO.unlitStandaloneMesh), QO.dW = !1, QO
+       return Qe.material = fN.d.getBlockAtlasMaterialForPlacement(ee, !!Pe.transTex, !!Pe.unlitStandaloneMesh), Qe.pU = !1, Qe
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12440` → after: `L12590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12590) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12440)

```diff
-       if (!MO) throw new Error(`"${DO.name}" has no connecting model GLB for model "${DO.model}"`);
+       if (!Ne) throw new Error(`"${Pe.name}" has no connecting model GLB for model "${Pe.model}"`);
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12445-L12446` → after: `L12595-L12596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12595-L12596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12595-L12596) · [Before (L12445-L12446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12445-L12446)

```diff
-       }(OO, MO), SO = void 0 !== DO.attachedTop, HO = SO ? [...gT.c, ...gT.c.map((OO => OO | gT.e))] : gT.c, IO = new Map;
-       for (const uO of HO) IO.set(uO, (() => RT(OO, DO, `${DO.name}|${uO}ConnectingModel`, xT(AT(TO, SO, uO), uO))));
+       }(ee, Ne), qe = void 0 !== Pe.attachedTop, ye = qe ? [...mM.f, ...mM.f.map((ee => ee | mM.g))] : mM.f, Ye = new Map;
+       for (const te of ye) Ye.set(te, (() => kM(ee, Pe, `${Pe.name}|${te}ConnectingModel`, XM(WM(Me, qe, te), te))));
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12469` → after: `L12619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12619) · [Before (L12469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12469)

```diff
-       } = eT(DO, MO), HO = SO[0] - TO[0], IO = PO.e.Translation(-(TO[0] + SO[0]) / 2, -SO[1], -(TO[2] + SO[2]) / 2).multiply(PO.e.Scaling(1 / HO, 1 / HO, 1 / HO)).multiply(PO.e.Translation(0, .5, 0)), uO = (OO, DO) => {
+       } = JM(Pe, Ne), ye = qe[0] - Me[0], Ye = he.d.Translation(-(Me[0] + qe[0]) / 2, -qe[1], -(Me[2] + qe[2]) / 2).multiply(he.d.Scaling(1 / ye, 1 / ye, 1 / ye)).multiply(he.d.Translation(0, .5, 0)), te = (ee, Pe) => {
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12472-L12473` → after: `L12622-L12623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12622-L12623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12622-L12623) · [Before (L12472-L12473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12472-L12473)

```diff
-           left: (0, ET.k)((0, ET.e)(MO), DO.m),
-           right: (0, ET.k)((0, ET.e)(TO), DO.m)
+           left: (0, uM.i)((0, uM.d)(Ne), Pe.m),
+           right: (0, uM.i)((0, uM.d)(Me), Pe.m)
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12478` → after: `L12628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12628) · [Before (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12478)

```diff
-         top: uO([kO, aO], IO.multiply(PO.e.Translation(0, -1, 0)))
+         top: te([le, se], Ye.multiply(he.d.Translation(0, -1, 0)))
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12486-L12487` → after: `L12636-L12637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12636-L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12636-L12637) · [Before (L12486-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12486-L12487)

```diff
-         IO = PO.e.Translation(-SO, 0, -HO).multiply(PO.e.RotationY(DO ? Math.PI / 2 : -Math.PI / 2)).multiply(PO.e.Translation(SO, 0, HO));
-       return (0, ET.k)((0, ET.e)(OO), IO.m)
+         Ye = he.d.Translation(-qe, 0, -ye).multiply(he.d.RotationY(Pe ? Math.PI / 2 : -Math.PI / 2)).multiply(he.d.Translation(qe, 0, ye));
+       return (0, uM.i)((0, uM.d)(ee), Ye.m)
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12496` → after: `L12646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12646) · [Before (L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12496)

```diff
-         IO = (0, ET.i)([
+         Ye = (0, uM.f)([
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12500` → after: `L12650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12650) · [Before (L12500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12500)

```diff
-       return (0, ET.k)(IO, PO.e.RotationY((DO - 1) * Math.PI / 2).m)
+       return (0, uM.i)(Ye, he.d.RotationY((Pe - 1) * Math.PI / 2).m)
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12507` → after: `L12657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12657) · [Before (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12507)

```diff
-       return `${OO}|${DO}`
+       return `${ee}|${Pe}`
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12509-L12511` → after: `L12659-L12661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12659-L12661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12659-L12661) · [Before (L12509-L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12509-L12511)

```diff
-     var dT = MO(44882),
-       qT = MO(44894);
-     MO(7238);
+     var TM = Ne(44765),
+       oM = Ne(44778);
+     Ne(7312);
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12515` → after: `L12665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12665) · [Before (L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12515)

```diff
-       alpha: KM.n
+       alpha: ZN.p
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12517-L12518` → after: `L12667-L12668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12667-L12668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12667-L12668) · [Before (L12517-L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12517-L12518)

```diff
-     KM.t, KM.q, dT.f.always;
-     const rT = JT(tM.k),
+     ZN.u, ZN.r, TM.g.always;
+     const GM = BM(iN.i),
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12534-L12535` → after: `L12684-L12685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12684-L12685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12684-L12685) · [Before (L12534-L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12534-L12535)

```diff
-                 const IO = ST(`${DO.name}BlkMdl${TO<2?1:2}`);
-                 return IO.dW = !1, IO.rotation.set(...SO), IO.position.set(...HO), IO.bakeCurrentTransformIntoVertices(), IO.material = MO, IO
+                 const Ye = YM(`${Pe.name}BlkMdl${Me<2?1:2}`);
+                 return Ye.pU = !1, Ye.rotation.set(...qe), Ye.position.set(...ye), Ye.bakeCurrentTransformIntoVertices(), Ye.material = Ne, Ye
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12537-L12538` → after: `L12687-L12688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12687-L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12687-L12688) · [Before (L12537-L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12537-L12538)

```diff
-               SO = (0, GM.i)(TO, !1, !1);
-             return SO.dW = !1, SO
+               qe = (0, eM.f)(Me, !1, !1);
+             return qe.pU = !1, qe
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12548` → after: `L12698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12698) · [Before (L12548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12548)

```diff
-             return QT(OO, DO, aT(OO, DO.name, aO.d))
+             return RM(ee, Pe, xM(ee, Pe.name, se.e))
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12551` → after: `L12701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12701) · [Before (L12551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12551)

```diff
-             const MO = (0, gO.e)().getMetaInfo(DO).metaStr;
+             const Ne = (0, Re.d)().getMetaInfo(Pe).metaStr;
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12557` → after: `L12707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12707) · [Before (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12557)

```diff
-             return QT(OO, DO, aT(OO, DO.name, aO.f), MO)
+             return RM(ee, Pe, xM(ee, Pe.name, se.i), Ne)
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12560-L12561` → after: `L12710-L12711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12710-L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12710-L12711) · [Before (L12560-L12561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12560-L12561)

```diff
-             const MO = (0, gO.e)().getMetaInfo(DO);
-             OO.rotation.y = (0, LT.k)(MO.rot, MO.stairsCorner)
+             const Ne = (0, Re.d)().getMetaInfo(Pe);
+             ee.rotation.y = (0, LM.n)(Ne.rot, Ne.stairsCorner)
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12577` → after: `L12727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12727) · [Before (L12577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12577)

```diff
-               WT ??= sT(OO, rM.b, yT);
+               nM ??= zM(ee, GN.e, vM);
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12579` → after: `L12729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12729) · [Before (L12579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12579)

```diff
-                 TO = (0, rM.s)(DO) ? MO.gate : MO.top,
+                 Me = (0, GN.t)(Pe) ? Ne.gate : Ne.top,
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12585` → after: `L12735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12735) · [Before (L12585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12585)

```diff
-                 of rM.g) {
+                 of GN.i) {
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12587` → after: `L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12737) · [Before (L12587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12587)

```diff
-                 SO.set(MO, (() => RT(OO, DO, `${DO.name}|${MO}FenceGateModel`, YT(TO, HO, IO))))
+                 qe.set(Ne, (() => kM(ee, Pe, `${Pe.name}|${Ne}FenceGateModel`, AM(Me, ye, Ye))))
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12597` → after: `L12747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12747) · [Before (L12597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12597)

```diff
-             (0, gO.e)().getMetaInfo(DO).halfblockPlacement === NM.e.top && (OO.rotation.x = Math.PI)
+             (0, Re.d)().getMetaInfo(Pe).halfblockPlacement === wN.d.top && (ee.rotation.x = Math.PI)
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12605-L12608` → after: `L12755-L12758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12755-L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12755-L12758) · [Before (L12605-L12608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12605-L12608)

```diff
-               HO = dO.j[DO].name,
-               IO = "open" === (null !== (MO = HO.split("|")[3]) && void 0 !== MO ? MO : "closed"),
-               uO = `rot${(0,JM.e)(Number((null!==(TO=HO.split("|")[2])&&void 0!==TO?TO:"rot1").slice(3)),IO,(0,JM.j)(HO))}`;
-             "rot1" === uO && IO ? (OO.position.x += SO, OO.rotation.y += 3 * Math.PI / 2) : "rot1" !== uO || IO ? "rot2" === uO && IO ? OO.position.z -= SO : "rot2" !== uO || IO ? "rot3" === uO && IO ? (OO.position.x -= SO, OO.rotation.y += Math.PI / 2) : "rot3" !== uO || IO ? "r … [truncated]
+               ye = Ee.e[Pe].name,
+               Ye = "open" === (null !== (Ne = ye.split("|")[3]) && void 0 !== Ne ? Ne : "closed"),
+               te = `rot${(0,BN.d)(Number((null!==(Me=ye.split("|")[2])&&void 0!==Me?Me:"rot1").slice(3)),Ye,(0,BN.l)(ye))}`;
+             "rot1" === te && Ye ? (ee.position.x += qe, ee.rotation.y += 3 * Math.PI / 2) : "rot1" !== te || Ye ? "rot2" === te && Ye ? ee.position.z -= qe : "rot2" !== te || Ye ? "rot3" === te && Ye ? (ee.position.x -= qe, ee.rotation.y += Math.PI / 2) : "rot3" !== te || Ye ? "r … [truncated]
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12615-L12616` → after: `L12765-L12766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12765-L12766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12765-L12766) · [Before (L12615-L12616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12615-L12616)

```diff
-             const TO = dO.j[DO].name,
-               SO = "open" === (null !== (MO = TO.split("|")[3]) && void 0 !== MO ? MO : "closed"),
+             const Me = Ee.e[Pe].name,
+               qe = "open" === (null !== (Ne = Me.split("|")[3]) && void 0 !== Ne ? Ne : "closed"),
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12620-L12621` → after: `L12770-L12771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12770-L12771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12770-L12771) · [Before (L12620-L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12620-L12621)

```diff
-               const DO = null !== (IO = TO.split("|")[2]) && void 0 !== IO ? IO : "rot1";
-               "rot4" === DO ? (OO.position.x += HO, OO.rotation.y += 3 * Math.PI / 2) : "rot1" === DO ? OO.position.z -= HO : "rot2" === DO ? (OO.position.x -= HO, OO.rotation.y += Math.PI / 2) : "rot3" === DO && (OO.position.z += HO, OO.rotation.y += Math.PI)
+               const Pe = null !== (Ye = Me.split("|")[2]) && void 0 !== Ye ? Ye : "rot1";
+               "rot4" === Pe ? (ee.position.x += ye, ee.rotation.y += 3 * Math.PI / 2) : "rot1" === Pe ? ee.position.z -= ye : "rot2" === Pe ? (ee.position.x -= ye, ee.rotation.y += Math.PI / 2) : "rot3" === Pe && (ee.position.z += ye, ee.rotation.y += Math.PI)
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12642` → after: `L12792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12792) · [Before (L12642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12642)

```diff
-       if (!MO) throw new Error(`Unknown block mesh type: ${OO}`);
+       if (!Ne) throw new Error(`Unknown block mesh type: ${ee}`);
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12657` → after: `L12807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12807) · [Before (L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12657)

```diff
-       } = dO.j[DO];
+       } = Ee.e[Pe];
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12664-L12666` → after: `L12814-L12816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12814-L12816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12814-L12816) · [Before (L12664-L12666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12664-L12666)

```diff
-       oT(OO, DO), void 0 !== dO.j[DO].rotatableOffsetAmt && (TO = dO.j[DO].rotatableOffsetAmt);
-       const SO = null !== (MO = dO.j[DO].name.split("|")[2]) && void 0 !== MO ? MO : "rot1";
-       "rot1" === SO ? OO.position.z -= TO : "rot2" === SO ? OO.position.x -= TO : "rot3" === SO ? OO.position.z += TO : "rot4" === SO && (OO.position.x += TO)
+       OM(ee, Pe), void 0 !== Ee.e[Pe].rotatableOffsetAmt && (Me = Ee.e[Pe].rotatableOffsetAmt);
+       const qe = null !== (Ne = Ee.e[Pe].name.split("|")[2]) && void 0 !== Ne ? Ne : "rot1";
+       "rot1" === qe ? ee.position.z -= Me : "rot2" === qe ? ee.position.x -= Me : "rot3" === qe ? ee.position.z += Me : "rot4" === qe && (ee.position.x += Me)
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12671-L12672` → after: `L12821-L12822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12821-L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12821-L12822) · [Before (L12671-L12672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12671-L12672)

```diff
-       const SO = dO.j[DO],
-         HO = null !== (MO = SO.name.split("|")[2]) && void 0 !== MO ? MO : "rot1",
+       const qe = Ee.e[Pe],
+         ye = null !== (Ne = qe.name.split("|")[2]) && void 0 !== Ne ? Ne : "rot1",
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12677-L12678` → after: `L12827-L12828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12827-L12828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12827-L12828) · [Before (L12677-L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12677-L12678)

```diff
-         } = null !== (TO = SO.customModelInfo) && void 0 !== TO ? TO : {},
-         aO = (0, tM.h)((0, tM.o)(SO));
+         } = null !== (Me = qe.customModelInfo) && void 0 !== Me ? Me : {},
+         se = (0, iN.e)((0, iN.k)(qe));
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12692` → after: `L12842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12842) · [Before (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12692)

```diff
-     const bT = [2, 0, 1, 69, 125, "a", "i", "g", 5, "f", 4, 8, 255, "length", 107, "d", 21, "undefined", void 0, 207, 3, 63, 6, "fromCodePoint", 7, 12, "push", "b", 91, 8191, 88, 13, 14, 230, "c", 208, "e", 119, !0, !1, 193, 187, 71, "h", 53, 210, 243, 178, 122, 123, 236, 232];
+     const bM = [0, 1, 8, 255, "length", "c", 3, "a", 142, "undefined", 88, void 0, 4, 2, 63, 6, "fromCodePoint", 7, 12, "push", 116, 187, 53, 179, "b", 149, 130, 91, 8191, 13, 14, 182, !1, 5, 82, !0, "h", "i", "e", "f", "d", 184, "q", 85, "g", 17, 9, 127, 128, 24, 87, 229, 61, 19 … [truncated]
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12695` → after: `L12845-L12864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12845-L12864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12845-L12864) · [Before (L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12695)

```diff
-       return OO[bT[13]] = bT[2], typeof mH !== bT[17] && mH ? (new mH).decode(new FH(OO[bT[1]])) : typeof tH !== bT[17] && tH ? tH.from(OO[bT[1]]).toString("utf-8") : VH(OO[bT[1]])
+       return ee[bM[4]] = bM[1], typeof cM[ee[bM[0]]] === bM[9] ? cM[ee[bM[0]]] = function(ee) {
+         var Pe, Ne, Me, qe, ye, Ye, te;
+         for (Mq(Pe = "" + (ee || ""), Ne = Pe.length, Me = [], qe = bM[0], ye = bM[0], Ye = -bM[1]), te = bM[0]; te < Ne; te++) {
+           var le = ',AMHbBIXWxu?`5ToSp(@%vVw=R01}N$hyEscrG)793<lq_J4[k^t2zD>ged&+~m8#C]{KjL/iF!QU.PY|Of*6Z:;na"'.indexOf(Pe[te]);
+           if (le !== -bM[1])
+             if (Ye < bM[0]) Ye = le;
+             else {
+               Mq(Ye += le * bM[27], qe |= Ye << ye, ye += (Ye & bM[28]) > bM[10] ? bM[29] : bM[30]);
+               do {
+                 Mq(Me.push(qe & bM[3]), qe >>= bM[2], ye -= bM[2])
+               } while (ye > bM[17]);
+               Ye = -bM[1]
+             }
+         }
+         return Ye > -bM[1] && Me.push((qe | Ye << ye) & bM[3]), Pq(Me)
+       }(aM[ee[bM[0]]]) : cM[ee[bM[0]]]
+ ... (4 more added lines; see GitHub link above)
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12703-L12704` → after: `L12872-L12873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12872-L12873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12872-L12873) · [Before (L12703-L12704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12703-L12704)

```diff
-     OS(vT = {}, VT = ['.+!lo3wYD+L<<BN(}q~bbQbWp[HW3hjDKzZ"', "5B7{kXu]@|]$u[:<T)Y7D@jv>*qR6y1(SZR5+i*w", '^7*fk@uZv*FzhsBWG57fQQ|%|+s.**cG79U5q%J3"', "9HKOJK3J#^G^d30Gu&<b]%vkRHD(@N*y7,RDc5b4NAh*tD6^t(cb", "zHK>r/>fqJ[Z3h<(h,/Fqi+]0*", "z{EF,cYI@X?xq<POk7XVz/~)XtEV=IKDMY,7;(nlb" … [truncated]
-       OS(OO[bT[13]] = bT[1], OO[-bT[16]] = [function() {
+     Mq(cM = {}, aM = [".mwDYOCw0%dF21s=NC)F[gtXBuJj>*}raWpIP[TW~TFVab", "?buy@)tXe%JU1*I", "FmV>FYOZM`l", "mK+.xUU:M`[c2HEr>eB>J|s=H", "aWA1T[>4V#cjkiDs", "Il!tJ8dM", "b]J2Bj)#sD1[CiO76h!Wq8sM", "?K[tYUp58Wlj;o0rSA", '"%iD%&,d{@AKy&1ce%HNx:XO/5e|M0T', "gDPhI!6:qmyCmRO9,b2z!r,$.(" … [truncated]
+       Mq(ee[bM[4]] = bM[0], ee[bM[7]] = [function() {
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12712` → after: `L12881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12881) · [Before (L12712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12712)

```diff
-       }], OO[bT[2]] = bT[18], OO[bT[14]] = []);
+       }], ee[bM[1]] = bM[11], ee[bM[5]] = []);
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12714` → after: `L12883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12883) · [Before (L12714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12714)

```diff
-         OS(OO[bT[2]] = Object, OO[bT[14]][bT[26]]("".__proto__.constructor.name))
+         Mq(ee[bM[1]] = Object, ee[bM[5]][bM[19]]("".__proto__.constructor.name))
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12716-L12719` → after: `L12885-L12888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12885-L12888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12885-L12888) · [Before (L12716-L12719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12716-L12719)

```diff
-       OO: for (OO[bT[15]] = bT[1]; OO[bT[15]] < OO[-bT[16]][bT[13]]; OO[bT[15]]++) try {
-         for (OO[bT[2]] = OO[-bT[16]][OO[bT[15]]](), OO[bT[10]] = bT[1]; OO[bT[10]] < OO[bT[14]][bT[13]]; OO[bT[10]]++)
-           if (typeof OO[bT[2]][OO[bT[14]][OO[bT[10]]]] === bT[17]) continue OO;
-         return OO[bT[2]]
+       ee: for (ee[bM[6]] = bM[0]; ee[bM[6]] < ee[bM[7]][bM[4]]; ee[bM[6]]++) try {
+         for (ee[bM[1]] = ee[bM[7]][ee[bM[6]]](), ee[bM[8]] = bM[0]; ee[bM[8]] < ee[bM[5]][bM[4]]; ee[bM[8]]++)
+           if (typeof ee[bM[1]][ee[bM[5]][ee[bM[8]]]] === bM[9]) continue ee;
+         return ee[bM[1]]
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12721-L12723` → after: `L12890-L12892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12890-L12892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12890-L12892) · [Before (L12721-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12721-L12723)

```diff
-       return OO[bT[2]] || this
-     }() || {}, mH = BH.TextDecoder, FH = BH.Uint8Array, tH = BH.aL, oH = BH.String || String, vH = BH.Array || Array, VH = function(...OO) {
-       return OS(OO[bT[13]] = bT[1], OO[bT[27]] = new vH(128), OO[bT[2]] = oH[bT[23]] || oH.fromCharCode, OO[bT[19]] = []),
+       return ee[bM[1]] || this
+     }() || {}, Iy = fy.TextDecoder, iy = fy.Uint8Array, Oy = fy.Jx, cy = fy.String || String, ay = fy.Array || Array, by = function(...ee) {
+       return Mq(ee[bM[4]] = bM[0], ee[bM[20]] = new ay(bM[48]), ee[bM[21]] = cy[bM[16]] || cy.fromCharCode, ee[bM[10]] = []),
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12725-L12735` → after: `L12894-L12908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12894-L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12894-L12908) · [Before (L12725-L12735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12725-L12735)

```diff
-           for (OS(DO[bT[13]] = bT[2], DO[bT[5]] = bT[18], DO[bT[0]] = bT[18], DO[bT[20]] = DO[bT[1]][bT[13]], OO[bT[19]][bT[13]] = bT[1]), DO[bT[10]] = bT[1]; DO[bT[10]] < DO[bT[20]];) OS(DO[bT[0]] = DO[bT[1]][DO[bT[10]]++], DO[bT[0]] <= 127 ? DO[bT[5]] = DO[bT[0]] : DO[bT[0]] <= … [truncated]
-           return OO[bT[19]].join("")
-         }
-     }()), (() => {
-       if (bT[38]) {
-         function OO(OO) {
-           var DO, MO, TO, SO, HO, IO, uO;
-           for (OS(DO = "" + (OO || ""), MO = DO.length, TO = [], SO = bT[1], HO = bT[1], IO = -bT[2]), uO = bT[1]; uO < MO; uO++) {
-             var kO = 'E9(3u<@)[vw&xYHfh4W}L{Rt*/VQJG6aAl1Sy,?mkd.5%2`zN:ZeOr]M+;#To$>n=U_BD0^jcC|"XbFs!iI7~PgpqK8'.indexOf(DO[uO]);
-             if (kO !== -bT[2])
-               if (IO < bT[1]) IO = kO;
+           for (Mq(Pe[bM[4]] = bM[1], Pe[bM[1]] = bM[11], Pe[bM[13]] = bM[11], Pe[bM[5]] = Pe[bM[0]][bM[4]], ee[bM[10]][bM[4]] = bM[0]), Pe[bM[12]] = bM[0]; Pe[bM[12]] < Pe[bM[5]];) Mq(Pe[bM[13]] = Pe[bM[0]][Pe[bM[12]]++], Pe[bM[13]] <= bM[47] ? Pe[bM[1]] = Pe[bM[13]] : Pe[bM[13]] … [truncated]
+           return ee[bM[10]].join("")
+         }
+     }()), eq(108) + bM[56] in Nq && function(...ee) {
+       Mq(ee[bM[4]] = bM[0], ee[bM[26]] = function(...ee) {
+         for (Mq(ee[bM[4]] = bM[1], ee[bM[23]] = ee[bM[0]].length, ee[bM[24]] = [], ee[bM[5]] = bM[0]), ee[bM[22]] = bM[0]; ee[bM[22]] < ee[bM[23]]; ee[bM[22]]++) ee[bM[24]].push(ee[bM[22]] !== bM[0] && ee[bM[0]][ee[bM[22]]] > ee[bM[0]][ee[bM[22]] - bM[1]] ? ee[bM[24]][ee[bM[22]]  … [truncated]
+         for (ee[bM[25]] = ee[bM[23]] - bM[1]; ee[bM[25]] >= bM[0]; ee[bM[25]]--) ee[bM[25]] !== ee[bM[23]] - bM[1] && ee[bM[0]][ee[bM[25]]] > ee[bM[0]][ee[bM[25]] + bM[1]] && (ee[bM[24]][ee[bM[25]]] = Math.max(ee[bM[24]][ee[bM[25]]], ee[bM[24]][ee[bM[25]] + bM[1]] + bM[1])), ee[b … [truncated]
+         return ee[bM[5]]
+       }, console.log(ee[bM[26]]))
+     }(), (() => {
+       if (bM[35]) {
+         function ee(...ee) {
+           for (Mq(ee[bM[4]] = bM[1], ee[bM[7]] = 'NudbCtHjRhs/6fD~nKQmV3SUA%Pvw,:![#`Y{$7Jxl"Za1Bey(}8GX.2o?qi>M9Lr)=g|E4FIWz*T+_5^]cpk@0O<;&', ee[bM[13]] = "" + (ee[bM[0]] || ""), ee[bM[6]] = ee[bM[13]].length, ee[bM[40]] = [], ee[bM[38]] = bM[0], ee[bM[39]] = bM[0], ee[bM[17]]  … [truncated]
+             if (ee[bM[37]] = ee[bM[7]].indexOf(ee[bM[13]][ee[bM[36]]]), ee[bM[37]] !== -bM[1])
+               if (ee[bM[17]] < bM[0]) ee[bM[17]] = ee[bM[37]];
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12737` → after: `L12910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12910) · [Before (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12737)

```diff
-                 OS(IO += kO * bT[28], SO |= IO << HO, HO += (IO & bT[29]) > bT[30] ? bT[31] : bT[32]);
+                 Mq(ee[bM[17]] += ee[bM[37]] * bM[27], ee[bM[38]] |= ee[bM[17]] << ee[bM[39]], ee[bM[39]] += (ee[bM[17]] & bM[28]) > bM[10] ? bM[29] : bM[30]);
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12739-L12744` → after: `L12912-L12915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12912-L12915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12912-L12915) · [Before (L12739-L12744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12739-L12744)

```diff
-                   OS(TO.push(SO & bT[12]), SO >>= bT[11], HO -= bT[11])
-                 } while (HO > bT[24]);
-                 IO = -bT[2]
-               }
-           }
-           return IO > -bT[2] && TO.push((SO | IO << HO) & bT[12]), GT(TO)
+                   Mq(ee[bM[40]].push(ee[bM[38]] & bM[3]), ee[bM[38]] >>= bM[2], ee[bM[39]] -= bM[2])
+                 } while (ee[bM[39]] > bM[17]);
+                 ee[bM[17]] = -bM[1]
+               } return ee[bM[17]] > -bM[1] && ee[bM[40]].push((ee[bM[38]] | ee[bM[17]] << ee[bM[39]]) & bM[3]), Pq(ee[bM[40]])
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12748` → after: `L12919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12919) · [Before (L12748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12748)

```diff
-           return DO[bT[13]] = bT[2], typeof vT[DO[bT[1]]] === bT[17] ? vT[DO[bT[1]]] = OO(VT[DO[bT[1]]]) : vT[DO[bT[1]]]
+           return Pe[bM[4]] = bM[1], typeof cM[Pe[bM[0]]] === bM[9] ? cM[Pe[bM[0]]] = ee(aM[Pe[bM[0]]]) : cM[Pe[bM[0]]]
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12750-L12752` → after: `L12921-L12940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12921-L12940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12921-L12940) · [Before (L12750-L12752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12750-L12752)

```diff
-         let MO = bT[39];
-         OS(setInterval((() => {
-           if (!MO && (0, gO[bT[9]])()) {
+         Pe(110);
+         let Ne = bM[32];
+         Mq(setInterval(((...ee) => {
+           if (ee[bM[4]] = bM[0], Pe(111) + bM[42] in Nq && function() {
+               var ee = function(ee) {
+                 var Pe, Ne, Me, qe, ye = ee.length;
+                 for (Mq(Pe = [], Ne = bM[0], Me = bM[0], ee.sort(((ee, Pe) => ee - Pe))), qe = bM[0]; qe < ye; qe++)
+                   if (!(qe > bM[0] && ee[qe] === ee[qe - bM[1]]))
+                     for (Mq(Ne = qe + bM[1], Me = ye - bM[1]); Ne < Me;)
+                       if (ee[qe] + ee[Ne] + ee[Me] < bM[0]) Ne++;
+                       else if (ee[qe] + ee[Ne] + ee[Me] > bM[0]) Me--;
+                 else {
+                   for (Pe.push([ee[qe], ee[Ne], ee[Me]]); Ne < Me && ee[Ne] === ee[Ne + bM[1]];) Ne++;
+                   for (; Ne < Me && ee[Me] === ee[Me - bM[1]];) Me--;
+                   Mq(Ne++, Me--)
+                 }
+ ... (4 more added lines; see GitHub link above)
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12754-L12756` → after: `L12942-L12944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12942-L12944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12942-L12944) · [Before (L12754-L12756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12754-L12756)

```diff
-               for (OS(OO[bT[13]] = bT[2], OO[-bT[35]] = 'o9KCeaibR[5,=f}<Q^7DW;)YP`JyZ"!{FH8:rA0tp~@OEg3TdSs+Ix>MclG/*%u_jXUm2v$.h&nq4]wBL#6NV(zk|?1', OO[bT[33]] = "" + (OO[bT[1]] || ""), OO[bT[34]] = OO[bT[33]].length, OO[bT[37]] = [], OO[bT[36]] = bT[1], OO[bT[9]] = bT[1], OO[b … [truncated]
-                 if (OO[bT[6]] = OO[-bT[35]].indexOf(OO[bT[33]][OO[bT[11]]]), OO[bT[6]] !== -bT[2])
-                   if (OO[bT[7]] < bT[1]) OO[bT[7]] = OO[bT[6]];
+               for (Mq(ee[bM[4]] = bM[1], ee[bM[7]] = 'dhLipP|VMtFS^z$C9Q<cDxIf6J;=TNaB~rY8Wm>Zn!gRlX0s&O@_jH3G#Ek%{w.4UKA`oq2+1y57,ev(/"[*u?]b}:)', ee[bM[43]] = "" + (ee[bM[0]] || ""), ee[-bM[45]] = ee[bM[43]].length, ee[bM[40]] = [], ee[bM[33]] = bM[0], ee[bM[15]] = bM[0], ee[bM … [truncated]
+                 if (ee[bM[46]] = ee[bM[7]].indexOf(ee[bM[43]][ee[bM[2]]]), ee[bM[46]] !== -bM[1])
+                   if (ee[bM[44]] < bM[0]) ee[bM[44]] = ee[bM[46]];
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12758` → after: `L12946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12946) · [Before (L12758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12758)

```diff
-                     OS(OO[bT[7]] += OO[bT[6]] * bT[28], OO[bT[36]] |= OO[bT[7]] << OO[bT[9]], OO[bT[9]] += (OO[bT[7]] & bT[29]) > bT[30] ? bT[31] : bT[32]);
+                     Mq(ee[bM[44]] += ee[bM[46]] * bM[27], ee[bM[33]] |= ee[bM[44]] << ee[bM[15]], ee[bM[15]] += (ee[bM[44]] & bM[28]) > bM[10] ? bM[29] : bM[30]);
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12760-L12763` → after: `L12948-L12951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12948-L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12948-L12951) · [Before (L12760-L12763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12760-L12763)

```diff
-                       OS(OO[bT[37]].push(OO[bT[36]] & bT[12]), OO[bT[36]] >>= bT[11], OO[bT[9]] -= bT[11])
-                     } while (OO[bT[9]] > bT[24]);
-                     OO[bT[7]] = -bT[2]
-                   } return OO[bT[7]] > -bT[2] && OO[bT[37]].push((OO[bT[36]] | OO[bT[7]] << OO[bT[9]]) & bT[12]), GT(OO[bT[37]])
+                       Mq(ee[bM[40]].push(ee[bM[33]] & bM[3]), ee[bM[33]] >>= bM[2], ee[bM[15]] -= bM[2])
+                     } while (ee[bM[15]] > bM[17]);
+                     ee[bM[44]] = -bM[1]
+                   } return ee[bM[44]] > -bM[1] && ee[bM[40]].push((ee[bM[33]] | ee[bM[44]] << ee[bM[15]]) & bM[3]), Pq(ee[bM[40]])
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12766-L12767` → after: `L12954-L12955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12954-L12955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12954-L12955) · [Before (L12766-L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12766-L12767)

```diff
-             function DO(...DO) {
-               return DO[bT[13]] = bT[2], typeof vT[DO[bT[1]]] === bT[17] ? vT[DO[bT[1]]] = OO(VT[DO[bT[1]]]) : vT[DO[bT[1]]]
+             function qe(ee) {
+               return typeof cM[ee] === bM[9] ? cM[ee] = Me(aM[ee]) : cM[ee]
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12770-L12777` → after: `L12958-L12964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12958-L12964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12958-L12964) · [Before (L12770-L12777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12770-L12777)

```diff
-               [DO(84) + DO(85)]: DO(86),
-               [DO(87) + DO(bT[30])]: DO(89),
-               [DO(90)]: DO(bT[28]),
-               [DO(92) + "4w"]: "15",
-               [DO(93) + bT[7]]: DO(94),
-               [DO(95)]: DO(96),
-               [DO(97)]: DO(98),
-               [DO(99)]: DO(100) + DO(101)
+               [Pe(112) + qe(113)]: qe(114),
+               [qe(115) + qe(bM[20])]: qe(117),
+               [qe(118) + qe(119) + "p"]: qe(120) + qe(121),
+               "2d": qe(122) + qe(bM[54]) + "j",
+               [qe(124) + qe(125)]: qe(126),
+               [qe(bM[47]) + "o"]: qe(bM[48]),
+               [qe(129)]: qe(bM[26])
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12779` → after: `L12966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12966) · [Before (L12779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12779)

```diff
-             OS(MO = bT[38], (0, LO[DO(102)])(zO.Wb, TO))
+             Mq(Ne = bM[35], (0, xe[qe(131)])(Le.Vb, ye))
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12781-L12782` → after: `L12968-L12971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12968-L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12968-L12971) · [Before (L12781-L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12781-L12782)

```diff
-         }), 16703), (0, LO[DO(103) + DO(104)])((() => {
-           MO = bT[39]
+         }), 10171), (0, xe[Pe(132) + Pe(133)])(((...ee) => {
+           ee[bM[4]] = bM[0], Pe(134) in Nq && function(...ee) {
+             ee[bM[4]] = bM[0]
+           }(), Ne = bM[32]
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12786-L12803` → after: `L12975-L12999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R12975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L12975-L12999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L12975-L12999) · [Before (L12786-L12803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12786-L12803)

```diff
-       if ([][bT[13]] = bT[1], function(OO) {
-           typeof vT[OO] === bT[17] ? vT[OO] = function(...OO) {
-             for (OS(OO[bT[13]] = bT[2], OO[bT[2]] = ')AoedmBWHglPJprNc{%@}Tb<xu;zC^yX.qf#h]v|*9S:"52`4[?0LF/1aI+iEYj~,Z3kVt&n!(GMDR86=_$KQOw7sU>', OO[bT[27]] = "" + (OO[bT[1]] || ""), OO[bT[20]] = OO[bT[27]].length, OO[bT[10]] = [], OO[bT[36]] = bT[1], OO[-bT[41]] = bT[1], OO[bT[ … [truncated]
-               if (OO[bT[6]] = OO[bT[2]].indexOf(OO[bT[27]][OO[-bT[40]]]), OO[bT[6]] !== -bT[2])
-                 if (OO[bT[7]] < bT[1]) OO[bT[7]] = OO[bT[6]];
-                 else {
-                   OS(OO[bT[7]] += OO[bT[6]] * bT[28], OO[bT[36]] |= OO[bT[7]] << OO[-bT[41]], OO[-bT[41]] += (OO[bT[7]] & bT[29]) > bT[30] ? bT[31] : bT[32]);
-                   do {
-                     OS(OO[bT[10]].push(OO[bT[36]] & bT[12]), OO[bT[36]] >>= bT[11], OO[-bT[41]] -= bT[11])
-                   } while (OO[-bT[41]] > bT[24]);
-                   OO[bT[7]] = -bT[2]
-                 } return OO[bT[7]] > -bT[2] && OO[bT[10]].push((OO[bT[36]] | OO[bT[7]] << OO[-bT[41]]) & bT[12]), GT(OO[bT[10]])
-           }(VT[OO]) : vT[OO]
-         }(105), bT[38]) {
-         function OO(...OO) {
-           for (OS(OO[bT[13]] = bT[2], OO[bT[2]] = '/IAefLhBnpCca4i9u#[d$^k){M>ovQ:TO6(wDlRZrU<xyjFN+_H;5b3zVs`E%&~Xg?!"]JSPt.GYK@=0W1,82*mq}7|', OO[bT[0]] = "" + (OO[bT[1]] || ""), OO[bT[42]] = OO[bT[0]].length, OO[bT[10]] = [], OO[bT[36]] = bT[1], OO[bT[9]] = bT[1], OO[-bT[32]]  … [truncated]
- ... (2 more removed lines; see GitHub link above)
+       if ([][bM[4]] = bM[0], eq(144) + bM[56] in Nq && function(...ee) {
+           function Pe(...ee) {
+             return ee[bM[4]] = bM[1], ee[bM[0]][bM[1]] * bM[58] + (ee[bM[0]][bM[0]] < bM[0] ? bM[57] | ee[bM[0]][bM[0]] : ee[bM[0]][bM[0]])
+           }
+ 
+           function Ne(...ee) {
+             switch (ee[bM[4]] = bM[1], ((ee[bM[0]] & bM[57]) !== bM[0]) * bM[1] + (ee[bM[0]] < bM[0]) * bM[13]) {
+               case bM[0]:
+                 return [ee[bM[0]] % bM[57], Math.trunc(ee[bM[0]] / bM[58])];
+               case bM[1]:
+                 return [ee[bM[0]] % bM[57] - bM[57], Math.trunc(ee[bM[0]] / bM[58]) + bM[1]];
+               case bM[13]:
+                 return [((ee[bM[0]] + bM[57]) % bM[57] + bM[57]) % bM[57], Math.round(ee[bM[0]] / bM[58])];
+               case bM[6]:
+                 return [ee[bM[0]] % bM[57], Math.trunc(ee[bM[0]] / bM[58])]
+             }
+ ... (9 more added lines; see GitHub link above)
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12805` → after: `L13001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13001) · [Before (L12805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12805)

```diff
-                 OS(OO[-bT[32]] += OO[bT[20]] * bT[28], OO[bT[36]] |= OO[-bT[32]] << OO[bT[9]], OO[bT[9]] += (OO[-bT[32]] & bT[29]) > bT[30] ? bT[31] : bT[32]);
+                 Mq(Ye += le * bM[27], qe |= Ye << ye, ye += (Ye & bM[28]) > bM[10] ? bM[29] : bM[30]);
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12807-L12810` → after: `L13003-L13008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13003-L13008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13003-L13008) · [Before (L12807-L12810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12807-L12810)

```diff
-                   OS(OO[bT[10]].push(OO[bT[36]] & bT[12]), OO[bT[36]] >>= bT[11], OO[bT[9]] -= bT[11])
-                 } while (OO[bT[9]] > bT[24]);
-                 OO[-bT[32]] = -bT[2]
-               } return OO[-bT[32]] > -bT[2] && OO[bT[10]].push((OO[bT[36]] | OO[-bT[32]] << OO[bT[9]]) & bT[12]), GT(OO[bT[10]])
+                   Mq(Me.push(qe & bM[3]), qe >>= bM[2], ye -= bM[2])
+                 } while (ye > bM[17]);
+                 Ye = -bM[1]
+               }
+           }
+           return Ye > -bM[1] && Me.push((qe | Ye << ye) & bM[3]), Pq(Me)
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12813-L12814` → after: `L13011-L13012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13011-L13012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13011-L13012) · [Before (L12813-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12813-L12814)

```diff
-         function DO(DO) {
-           return typeof vT[DO] === bT[17] ? vT[DO] = OO(VT[DO]) : vT[DO]
+         function Pe(...Pe) {
+           return Pe[bM[4]] = bM[1], typeof cM[Pe[bM[0]]] === bM[9] ? cM[Pe[bM[0]]] = ee(aM[Pe[bM[0]]]) : cM[Pe[bM[0]]]
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12817` → after: `L13015-L13028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13015-L13028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13015-L13028) · [Before (L12817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12817)

```diff
-         function MO() {
+         function Ne(...ee) {
+           Mq(ee[bM[4]] = bM[0], ee[bM[65]] = function(...Pe) {
+             return Mq(Pe[bM[4]] = bM[13], Pe[bM[13]] = [], Pe[-bM[63]] = Pe[bM[0]].length, Pe[bM[0]].sort(((ee, Pe) => ee - Pe)), ee[bM[24]](Pe[bM[13]], [], bM[0], Pe[-bM[63]], Pe[bM[0]], Pe[bM[1]])), Pe[bM[13]]
+           }, ee[bM[24]] = function(Pe, Ne, Me, qe, ye, Ye) {
+             var te, le = bM[64];
+             if (!(Ye < bM[0])) {
+               if (Ye === bM[0]) return Pe.push(Ne);
+               for (te = Me; te < qe && !(ye[te] > Ye); te++) te > Me && ye[te] === ye[te - bM[1]] || Mq(le = Array.from(Ne), le.push(ye[te]), ee[bM[24]](Pe, le, te + bM[1], qe, ye, Ye - ye[te]))
+             }
+           }, console.log(ee[bM[65]]))
+         }
+         Pe(145) + "I" in Nq && Ne();
+         let Me = bM[32];
+         Mq(setInterval(((...ee) => {
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12819-L12822` → after: `L13030-L13033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13030-L13033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13030-L13033) · [Before (L12819-L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12819-L12822)

```diff
-             return OO[bT[13]] = bT[2], typeof vT[OO[bT[1]]] === bT[17] ? vT[OO[bT[1]]] = function(...OO) {
-               for (OS(OO[bT[13]] = bT[2], OO[bT[2]] = 'xTHJLlsbtCOBP+My7eS^u0F35A&oZV]N!I(QU.zE@R~=6<kmDiq_1nXcW)%wa"[YpGhvj#dg}f>r`K;$9/,|*?4:2{8', OO[bT[0]] = "" + (OO[bT[1]] || ""), OO[bT[34]] = OO[bT[0]].length, OO[bT[15]] = [], OO[bT[8]] = bT[1], OO[bT[9]] = bT[1], OO[bT[45] … [truncated]
-                 if (OO[bT[44]] = OO[bT[2]].indexOf(OO[bT[0]][OO[bT[43]]]), OO[bT[44]] !== -bT[2])
-                   if (OO[bT[45]] < bT[1]) OO[bT[45]] = OO[bT[44]];
+             return ee[bM[4]] = bM[1], typeof cM[ee[bM[0]]] === bM[9] ? cM[ee[bM[0]]] = function(...ee) {
+               for (Mq(ee[bM[4]] = bM[1], ee[bM[2]] = 'dAfJSlzZp0nyFT4MXbv/Dk.N)He[LPB=ac1>_Esu}R6g@{,3U+!V*x$tqh;C?GWj%rKi"O(oYmQ|`#]<:&8~92^5w7I', ee[bM[13]] = "" + (ee[bM[0]] || ""), ee[bM[66]] = ee[bM[13]].length, ee[bM[12]] = [], ee[bM[38]] = bM[0], ee[bM[39]] = bM[0], ee[bM[ … [truncated]
+                 if (ee[bM[46]] = ee[bM[2]].indexOf(ee[bM[13]][ee[bM[36]]]), ee[bM[46]] !== -bM[1])
+                   if (ee[bM[44]] < bM[0]) ee[bM[44]] = ee[bM[46]];
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12824` → after: `L13035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13035) · [Before (L12824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12824)

```diff
-                     OS(OO[bT[45]] += OO[bT[44]] * bT[28], OO[bT[8]] |= OO[bT[45]] << OO[bT[9]], OO[bT[9]] += (OO[bT[45]] & bT[29]) > bT[30] ? bT[31] : bT[32]);
+                     Mq(ee[bM[44]] += ee[bM[46]] * bM[27], ee[bM[38]] |= ee[bM[44]] << ee[bM[39]], ee[bM[39]] += (ee[bM[44]] & bM[28]) > bM[10] ? bM[29] : bM[30]);
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12826-L12830` → after: `L13037-L13041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13037-L13041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13037-L13041) · [Before (L12826-L12830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12826-L12830)

```diff
-                       OS(OO[bT[15]].push(OO[bT[8]] & bT[12]), OO[bT[8]] >>= bT[11], OO[bT[9]] -= bT[11])
-                     } while (OO[bT[9]] > bT[24]);
-                     OO[bT[45]] = -bT[2]
-                   } return OO[bT[45]] > -bT[2] && OO[bT[15]].push((OO[bT[8]] | OO[bT[45]] << OO[bT[9]]) & bT[12]), GT(OO[bT[15]])
-             }(VT[OO[bT[1]]]) : vT[OO[bT[1]]]
+                       Mq(ee[bM[12]].push(ee[bM[38]] & bM[3]), ee[bM[38]] >>= bM[2], ee[bM[39]] -= bM[2])
+                     } while (ee[bM[39]] > bM[17]);
+                     ee[bM[44]] = -bM[1]
+                   } return ee[bM[44]] > -bM[1] && ee[bM[12]].push((ee[bM[38]] | ee[bM[44]] << ee[bM[39]]) & bM[3]), Pq(ee[bM[12]])
+             }(aM[ee[bM[0]]]) : cM[ee[bM[0]]]
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12832-L12850` → after: `L13043-L13053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13043-L13053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13043-L13053) · [Before (L12832-L12850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12832-L12850)

```diff
-           const DO = require("path"),
-             {
-               version: MO
-             } = require("../../package"),
-             {
-               version: TO
-             } = require("@redacted/enterprise-plugin/package"),
-             {
-               version: SO
-             } = require("@redacted/components/package"),
-             {
-               sdkVersion: HO
-             } = require("@redacted/enterprise-plugin");
-           require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), DO.resolve(__dirname, OO(bT[14]) + OO(108) + "js")
-         }
-         DO(106) in nT && MO();
- ... (3 more removed lines; see GitHub link above)
+           if (ee[bM[4]] = bM[0], Pe(146) in Nq && function(...ee) {
+               Mq(ee[bM[4]] = bM[0], ee[-bM[34]] = function(Pe, Ne) {
+                 var Me, qe = [];
+                 return Mq(Me = Pe.length, Pe.sort(((ee, Pe) => ee - Pe)), ee[bM[1]](qe, [], bM[0], Me, Pe, Ne)), qe
+               }, ee[bM[1]] = function(...Pe) {
+                 if (Mq(Pe[bM[4]] = bM[15], Pe[-bM[68]] = bM[64]), !(Pe[bM[33]] < bM[0])) {
+                   if (Pe[bM[33]] === bM[0]) return Pe[bM[0]].push(Pe[bM[1]]);
+                   for (Pe[-bM[67]] = Pe[bM[13]]; Pe[-bM[67]] < Pe[bM[6]] && !(Pe[bM[12]][Pe[-bM[67]]] > Pe[bM[33]]); Pe[-bM[67]]++) Pe[-bM[67]] > Pe[bM[13]] && Pe[bM[12]][Pe[-bM[67]]] === Pe[bM[12]][Pe[-bM[67]] - bM[1]] || Mq(Pe[-bM[68]] = Array.from(Pe[bM[1]]), Pe[-bM[68]].push( … [truncated]
+                 }
+               }, console.log(ee[-bM[34]]))
+             }(), !Me && (0, Re[bM[44]])()) {
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12852-L12854` → after: `L13055-L13057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13055-L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13055-L13057) · [Before (L12852-L12854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12852-L12854)

```diff
-               for (OS(OO[bT[13]] = bT[2], OO[bT[5]] = '`TPicFQ0:z&~Ol#Eg,qkUxCn%BoJ|?^r6K54a<}ALvI[Ss$*uG+9jD7_1/2mHbe3p@w]N>YRZ";XVyW=(df.8{h)!tM', OO[bT[0]] = "" + (OO[bT[1]] || ""), OO[bT[46]] = OO[bT[0]].length, OO[bT[10]] = [], OO[bT[8]] = bT[1], OO[bT[22]] = bT[1], OO[bT[24 … [truncated]
-                 if (OO[-bT[47]] = OO[bT[5]].indexOf(OO[bT[0]][OO[bT[11]]]), OO[-bT[47]] !== -bT[2])
-                   if (OO[bT[24]] < bT[1]) OO[bT[24]] = OO[-bT[47]];
+               for (Mq(ee[bM[4]] = bM[1], ee[bM[7]] = '0yw6>v7~TdAEKuHzU5IkN/t?Z+DSjep;`GhlB_Q1|P8CR%M3${xgX[bnY4m#!"=J,sr&])*^:L<.fc(}Vqa@Oio9WF2', ee[bM[13]] = "" + (ee[bM[0]] || ""), ee[bM[6]] = ee[bM[13]].length, ee[bM[12]] = [], ee[-bM[71]] = bM[0], ee[bM[15]] = bM[0], ee[bM[ … [truncated]
+                 if (ee[bM[70]] = ee[bM[7]].indexOf(ee[bM[13]][ee[-bM[69]]]), ee[bM[70]] !== -bM[1])
+                   if (ee[bM[17]] < bM[0]) ee[bM[17]] = ee[bM[70]];
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12856` → after: `L13059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13059) · [Before (L12856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12856)

```diff
-                     OS(OO[bT[24]] += OO[-bT[47]] * bT[28], OO[bT[8]] |= OO[bT[24]] << OO[bT[22]], OO[bT[22]] += (OO[bT[24]] & bT[29]) > bT[30] ? bT[31] : bT[32]);
+                     Mq(ee[bM[17]] += ee[bM[70]] * bM[27], ee[-bM[71]] |= ee[bM[17]] << ee[bM[15]], ee[bM[15]] += (ee[bM[17]] & bM[28]) > bM[10] ? bM[29] : bM[30]);
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12858-L12861` → after: `L13061-L13064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13061-L13064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13061-L13064) · [Before (L12858-L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12858-L12861)

```diff
-                       OS(OO[bT[10]].push(OO[bT[8]] & bT[12]), OO[bT[8]] >>= bT[11], OO[bT[22]] -= bT[11])
-                     } while (OO[bT[22]] > bT[24]);
-                     OO[bT[24]] = -bT[2]
-                   } return OO[bT[24]] > -bT[2] && OO[bT[10]].push((OO[bT[8]] | OO[bT[24]] << OO[bT[22]]) & bT[12]), GT(OO[bT[10]])
+                       Mq(ee[bM[12]].push(ee[-bM[71]] & bM[3]), ee[-bM[71]] >>= bM[2], ee[bM[15]] -= bM[2])
+                     } while (ee[bM[15]] > bM[17]);
+                     ee[bM[17]] = -bM[1]
+                   } return ee[bM[17]] > -bM[1] && ee[bM[12]].push((ee[-bM[71]] | ee[bM[17]] << ee[bM[15]]) & bM[3]), Pq(ee[bM[12]])
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12865` → after: `L13068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13068) · [Before (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12865)

```diff
-               return DO[bT[13]] = bT[2], typeof vT[DO[bT[1]]] === bT[17] ? vT[DO[bT[1]]] = OO(VT[DO[bT[1]]]) : vT[DO[bT[1]]]
+               return ee[bM[4]] = bM[1], typeof cM[ee[bM[0]]] === bM[9] ? cM[ee[bM[0]]] = Ne(aM[ee[bM[0]]]) : cM[ee[bM[0]]]
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12891-L12892` → after: `L13071-L13075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13071-L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13071-L13075) · [Before (L12891-L12892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12891-L12892)

```diff
-               [DO(110)]: MO(111) + MO(112),
-               [MO(113) + MO(114)]: MO(115)
+               [Pe(147)]: qe(148) + qe(bM[25]),
+               [qe(150)]: qe(151),
+               [qe(152) + qe(153)]: qe(154) + "3t",
+               [qe(155) + qe(156)]: qe(157),
+               [qe(158)]: qe(159)
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12894` → after: `L13077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13077) · [Before (L12894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12894)

```diff
-             OS(TO = bT[38], (0, LO[MO(116)])(zO.Zb, HO))
+             Mq(Me = bM[35], (0, xe[qe(160)])(Le.Xb, ye))
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12896-L12897` → after: `L13079-L13080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13079-L13080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13079-L13080) · [Before (L12896-L12897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12896-L12897)

```diff
-         }), 17431), (0, LO[DO(117) + DO(118)])((() => {
-           TO = bT[39]
+         }), 10042), (0, xe[Pe(161) + Pe(162)])((() => {
+           Me = bM[32]
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12903` → after: `L13086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13086) · [Before (L12903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12903)

```diff
-       return `${OO}|${DO}|${MO}`
+       return `${ee}|${Pe}|${Ne}`
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12907` → after: `L13090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13090) · [Before (L12907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12907)

```diff
-         this.jO = new Map
+         this.bq = new Map
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12915-L12916` → after: `L13098-L13099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13098-L13099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13098-L13099) · [Before (L12915-L12916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12915-L12916)

```diff
-         if (0 === this.jO.size) return !1;
-         const TO = this.jO.get(DS(OO, DO, MO));
+         if (0 === this.bq.size) return !1;
+         const Me = this.bq.get(qq(ee, Pe, Ne));
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12923` → after: `L13106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13106) · [Before (L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12923)

```diff
-           of this.jO.values()) OO(DO[0], DO[1], DO[2])
+           of this.bq.values()) ee(Pe[0], Pe[1], Pe[2])
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12930` → after: `L13113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13113) · [Before (L12930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12930)

```diff
-         0 !== this.jO.size && !1 === (null === (TO = this.jO.get(DS(OO, DO, MO))) || void 0 === TO ? void 0 : TO.confirmed) && this.remove(OO, DO, MO)
+         0 !== this.bq.size && !1 === (null === (Me = this.bq.get(qq(ee, Pe, Ne))) || void 0 === Me ? void 0 : Me.confirmed) && this.remove(ee, Pe, Ne)
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12934-L12935` → after: `L13117-L13118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13117-L13118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13117-L13118) · [Before (L12934-L12935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12934-L12935)

```diff
-           jO: DO,
-           WO: MO
+           bq: Pe,
+           fN: Ne
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12939-L12942` → after: `L13122-L13125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13122-L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13122-L13125) · [Before (L12939-L12942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12939-L12942)

```diff
-             eO: TO,
-             yO: SO,
-             iO: HO,
-             YO: IO
+             ey: Me,
+             Py: qe,
+             Ny: ye,
+             My: Ye
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12947` → after: `L13130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13130) · [Before (L12947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12947)

```diff
-         if (0 === this.jO.size) return;
+         if (0 === this.bq.size) return;
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12949-L12950` → after: `L13132-L13133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13132-L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13132-L13133) · [Before (L12949-L12950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12949-L12950)

```diff
-           SO = this.jO.get(TO);
-         SO && (this.jO.delete(TO), (0, gO.f)().pU.deleteEntity(SO.eId))
+           qe = this.bq.get(Me);
+         qe && (this.bq.delete(Me), (0, Re.g)().pW.deleteEntity(qe.eId))
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12953-L12954` → after: `L13136-L13137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13136-L13137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13136-L13137) · [Before (L12953-L12954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12953-L12954)

```diff
-         if (0 === this.jO.size) return;
-         const TO = this.jO.get(DS(OO, DO, MO));
+         if (0 === this.bq.size) return;
+         const Me = this.bq.get(qq(ee, Pe, Ne));
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12958-L12960` → after: `L13141-L13143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13141-L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13141-L13143) · [Before (L12958-L12960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12958-L12960)

```diff
-         if (0 !== this.jO.size)
-           for (const TO of [...this.jO.values()]) {
-             const [SO, HO, IO] = (0, nO.K)(TO.pos);
+         if (0 !== this.bq.size)
+           for (const Me of [...this.bq.values()]) {
+             const [qe, ye, Ye] = (0, eP.J)(Me.pos);
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12965-L12966` → after: `L13148-L13149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13148-L13149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13148-L13149) · [Before (L12965-L12966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12965-L12966)

```diff
-         if (0 !== this.jO.size)
-           for (const DO of [...this.jO.values()]) null === DO.disposeAt ? OO > DO.landsAtMs + 500 && (console.warn(`Growing block at ${DO.pos.join(",")} never finished, removing its visual`), this.remove(DO.pos[0], DO.pos[1], DO.pos[2])) : OO >= DO.disposeAt && this.remove(DO.pos … [truncated]
+         if (0 !== this.bq.size)
+           for (const Pe of [...this.bq.values()]) null === Pe.disposeAt ? ee > Pe.landsAtMs + 500 && (console.warn(`Growing block at ${Pe.pos.join(",")} never finished, removing its visual`), this.remove(Pe.pos[0], Pe.pos[1], Pe.pos[2])) : ee >= Pe.disposeAt && this.remove(Pe.pos … [truncated]
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12969` → after: `L13152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13152) · [Before (L12969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12969)

```diff
-         const HO = (0, gO.f)(),
+         const ye = (0, Re.g)(),
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12976` → after: `L13159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13159) · [Before (L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12976)

```diff
-           QO = this.jO.get(aO);
+           Qe = this.bq.get(se);
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12979-L12980` → after: `L13162-L13163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13162-L13163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13162-L13163) · [Before (L12979-L12980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12979-L12980)

```diff
-           const OO = HO.pU.getState(QO.eId, "growingBlock"),
-             DO = (0, fM.v)(OO, uO, IO);
+           const ee = ye.pW.getState(Qe.eId, "growingBlock"),
+             Pe = (0, UN.t)(ee, te, Ye);
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12983-L12984` → after: `L13166-L13167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13166-L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13166-L13167) · [Before (L12983-L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12983-L12984)

```diff
-         if (kO().KQ(HO.pU.gC(HO.wW), OO) > 64) return;
-         const LO = gO.g.itemsClient[DO].getGrowingMesh(),
+         if (le().sl(ye.pW.oV(ye.Ip), ee) > 64) return;
+         const xe = Re.k.itemsClient[Pe].getGrowingMesh(),
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12988` → after: `L13171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13171) · [Before (L12988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12988)

```diff
-             yL: LO.yL.clone()
+             MR: xe.MR.clone()
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12992-L12994` → after: `L13175-L13177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13175-L13177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13175-L13177) · [Before (L12992-L12994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12992-L12994)

```diff
-         LO.rotation.set(zO.rotation.x, zO.rotation.y, zO.rotation.z), (0, CM.n)(LO, 0, 0, 0);
-         const PO = HO.pU.add([OO[0], OO[1], OO[2]], 1, 1);
-         HO.pU.rG(PO, HO.pU.names.mesh, {
+         xe.rotation.set(Le.rotation.x, Le.rotation.y, Le.rotation.z), (0, FN.o)(xe, 0, 0, 0);
+         const he = ye.pW.add([ee[0], ee[1], ee[2]], 1, 1);
+         ye.pW.J3(he, ye.pW.names.mesh, {
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L12998` → after: `L13181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13181) · [Before (L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L12998)

```diff
-         const xO = HO.pL.HIO(DO),
+         const ue = ye.gx.WYe(Pe),
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13000` → after: `L13183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13183) · [Before (L13000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13000)

```diff
-         HO.pU.rG(PO, "growingBlock", {
+         ye.pW.J3(he, "growingBlock", {
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13004` → after: `L13187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13187) · [Before (L13004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13004)

```diff
-         }), this.jO.set(aO, {
+         }), this.bq.set(se, {
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13006` → after: `L13189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13189) · [Before (L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13006)

```diff
-           dQ: DO,
+           xt: Pe,
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13014` → after: `L13197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13197) · [Before (L13014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13014)

```diff
-         for (const OO of [...this.jO.values()]) this.remove(OO.pos[0], OO.pos[1], OO.pos[2])
+         for (const ee of [...this.bq.values()]) this.remove(ee.pos[0], ee.pos[1], ee.pos[2])
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13019-L13068` → after: `L13202-L13207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13202-L13207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13202-L13207) · [Before (L13019-L13068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13019-L13068)

```diff
-       HS = [0, 1, 0],
-       IS = (new class {
-         constructor() {
-           this.ghostMesh = null, this.hadTargetLastFrame = !1, this.isSolidAt = (OO, DO, MO) => {
-             const TO = (0, gO.f)();
-             return TO.pL.fN(TO.qL.eMO(OO, DO, MO))
-           }
-         }
-         isEnabled() {
-           var OO;
-           return !(null === (OO = (0, gO.f)().rC) || void 0 === OO || !OO.ezBridging) && PD.e.get("clientEscMenuOptions").ezBridging
-         }
-         computeTarget(OO) {
-           var DO, MO;
-           if (!this.isEnabled()) return null;
-           const TO = (0, gO.f)();
- ... (34 more removed lines; see GitHub link above)
+       lq = [0, 1, 0];
+     new class {
+       constructor() {
+         this.ghostMesh = null, this.hadTargetLastFrame = !1, this.isSolidAt = (ee, Pe, Ne) => {
+           const Me = (0, Re.g)();
+           return Me.gx.qE(Me.xR.NMe(ee, Pe, Ne))
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13070-L13110` → after: `L13209-L13294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13209-L13294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13209-L13294) · [Before (L13070-L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13070-L13110)

```diff
-         getGhostMesh() {
-           return this.ghostMesh || (this.ghostMesh = function(OO) {
-             const {
-               YL: DO
-             } = OO, {
-               TO: MO
-             } = DO, TO = (0, GM.l)(DO, "ezBridgeGhost", (0, nM.d)({
-               width: KM.i,
-               height: KM.i,
-               depth: KM.i
-             })), SO = {
-               ...qT.d,
-               emissiveColor: [1, 1, 1],
-               disableLighting: !0,
-               transparencyMode: dT.i.alphaBlend,
-               alpha: KM.l,
- ... (25 more removed lines; see GitHub link above)
+       }
+       isEnabled() {
+         var ee;
+         return !(null === (ee = (0, Re.g)().jF) || void 0 === ee || !ee.ezBridging) && uP.d.get("clientEscMenuOptions").ezBridging
+       }
+       computeTarget(ee) {
+         var Pe, Ne;
+         if (!this.isEnabled()) return null;
+         const Me = (0, Re.g)();
+         if (Me.XE) return null;
+         if (Me.yQe) return null;
+         const qe = Me.pW.oV(Me.Ip),
+           ye = Math.floor(qe[1]),
+           Ye = uP.d.get("isTouchScreen") || (0, rN.j)() ? void 0 : qe,
+           te = tq;
+         Me.cte(null !== (Pe = Me.NNe) && void 0 !== Pe ? Pe : Me.camera.bC(), te);
+ ... (70 more added lines; see GitHub link above)
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13123` → after: `L13307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13307) · [Before (L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13123)

```diff
-           const HO = Array.isArray(SO) ? SO : uS;
+           const ye = Array.isArray(qe) ? qe : Qq;
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13143` → after: `L13327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13327) · [Before (L13143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13143)

```diff
-     var LS = MO(3755),
+     var mq = Ne(3796),
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13145` → after: `L13329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13329) · [Before (L13145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13145)

```diff
-       zS = MO(42989);
+       uq = Ne(42898);
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13151` → after: `L13335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13335) · [Before (L13151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13151)

```diff
-         return 32 === OO && DO.isBloxdWasmReady() ? new ES(OO, DO, DO.getBloxdWasm().Xz.OP(), MO) : ES.js(OO)
+         return 32 === ee && Pe.isBloxdWasmReady() ? new Hq(ee, Pe, Pe.getBloxdWasm().UL.xh(), Ne) : Hq.js(ee)
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13154` → after: `L13338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13338) · [Before (L13154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13154)

```diff
-         this.size = OO, this.wasm = DO, this.xL = TO, this.volume = void 0, this.qL = void 0, this.held = new Map, this.unsubscribe = [], this.volume = OO * OO * OO, this.qL = MO, DO && this.unsubscribe.push(DO.onBloxdWasmMemoryGrown((OO => {
+         this.size = ee, this.wasm = Pe, this.Tx = Me, this.volume = void 0, this.xR = void 0, this.held = new Map, this.unsubscribe = [], this.volume = ee * ee * ee, this.xR = Ne, Pe && this.unsubscribe.push(Pe.onBloxdWasmMemoryGrown((ee => {
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13161` → after: `L13345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13345) · [Before (L13161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13161)

```diff
-         return this.qL
+         return this.xR
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13163-L13164` → after: `L13347-L13348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13347-L13348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13347-L13348) · [Before (L13163-L13164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13163-L13164)

```diff
-       qaO() {
-         return this.qL ? null : this.newArray()
+       RQe() {
+         return this.xR ? null : this.newArray()
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13167` → after: `L13351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13351) · [Before (L13167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13167)

```diff
-         if (OO && (this.held.has(OO) || !this.qL)) return OO;
+         if (ee && (this.held.has(ee) || !this.xR)) return ee;
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13169` → after: `L13353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13353) · [Before (L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13169)

```diff
-           const MO = DO.dE(!OO);
+           const Ne = Pe.fm(!ee);
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13172` → after: `L13356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13356) · [Before (L13172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13172)

```diff
-             ptr: DO.xP(MO)
+             ptr: Pe.Wh(Ne)
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13175` → after: `L13359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13359) · [Before (L13175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13175)

```diff
-         if (!DO) return null !== OO && void 0 !== OO ? OO : this.newArray();
+         if (!Pe) return null !== ee && void 0 !== ee ? ee : this.newArray();
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13183-L13184` → after: `L13367-L13368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13367-L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13367-L13368) · [Before (L13183-L13184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13183-L13184)

```diff
-         return DO && this.qL ? {
-           qL: this.qL,
+         return Pe && this.xR ? {
+           xR: this.xR,
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13189` → after: `L13373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13373) · [Before (L13189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13189)

```diff
-         if (!this.qL) return null;
+         if (!this.xR) return null;
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13194` → after: `L13378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13378) · [Before (L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13194)

```diff
-       RkO(OO, DO, MO, TO) {
+       ale(ee, Pe, Ne, Me) {
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13197` → after: `L13381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13381) · [Before (L13197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13197)

```diff
-           TO.MP(OO, DO, MO, SO.slot)
+           Me.Lh(ee, Pe, Ne, qe.slot)
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13203` → after: `L13387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13387) · [Before (L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13203)

```diff
-           OO.tE(DO.slot)
+           ee.Nh(Pe.slot)
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13208-L13209` → after: `L13392-L13393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13392-L13393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13392-L13393) · [Before (L13208-L13209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13208-L13209)

```diff
-           MO = DO && this.call("encoding a chunk", (OO => OO.JE(DO.slot)));
-         return null !== MO && void 0 !== MO ? MO : zS.encode(OO.data)
+           Ne = Pe && this.call("encoding a chunk", (ee => ee.bm(Pe.slot)));
+         return null !== Ne && void 0 !== Ne ? Ne : uq.encode(ee.data)
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13216-L13217` → after: `L13400-L13401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13400-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13400-L13401) · [Before (L13216-L13217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13216-L13217)

```diff
-         const MO = null !== (OO = null === (DO = this.qL) || void 0 === DO ? void 0 : DO.oE()) && void 0 !== OO ? OO : 0;
-         if (MO !== this.held.size) throw new Error(`The chunk store holds ${MO} slots for ${this.held.size} arrays`)
+         const Ne = null !== (ee = null === (Pe = this.xR) || void 0 === Pe ? void 0 : Pe.Mh()) && void 0 !== ee ? ee : 0;
+         if (Ne !== this.held.size) throw new Error(`The chunk store holds ${Ne} slots for ${this.held.size} arrays`)
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13223` → after: `L13407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13407) · [Before (L13223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13223)

```diff
-         if (!this.qL) return null;
+         if (!this.xR) return null;
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13225` → after: `L13409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13409) · [Before (L13225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13225)

```diff
-           return DO(this.qL)
+           return Pe(this.xR)
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13229` → after: `L13413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13413) · [Before (L13229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13229)

```diff
-           return this.xL(new Error(`The wasm chunk store failed ${OO} (${DO}), so chunks are plain arrays from now on`)), null
+           return this.Tx(new Error(`The wasm chunk store failed ${ee} (${Pe}), so chunks are plain arrays from now on`)), null
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13238-L13239` → after: `L13422-L13423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13422-L13423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13422-L13423) · [Before (L13238-L13239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13238-L13239)

```diff
-         if (!this.qL) return;
-         this.qL = null;
+         if (!this.xR) return;
+         this.xR = null;
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13253` → after: `L13437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13437) · [Before (L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13253)

```diff
-         this.Qz = [], this.oaO = new jD.e, this.baO = {
+         this.PL = [], this.FQe = new kP.g, this.jQe = {
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13256` → after: `L13440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13440) · [Before (L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13256)

```diff
-         }, this.naO = {
+         }, this.KQe = {
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13259` → after: `L13443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13443) · [Before (L13259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13259)

```diff
-         }, this.DQO = {
+         }, this.WQe = {
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13262` → after: `L13446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13446) · [Before (L13262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13262)

```diff
-         }, this.MQO = !1, this.TQO = null, this.SQO = [], this.HQO = [], this.uQO = new Map, this.kQO = [NaN, NaN, NaN], this.aQO = !1
+         }, this.kQe = !1, this.DQe = null, this.JQe = [], this.vQe = [], this.pQe = new Map, this.AQe = [NaN, NaN, NaN], this.nQe = !1
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13264` → after: `L13448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13448) · [Before (L13264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13264)

```diff
-       QQO(OO, DO, MO) {
+       UQe(ee, Pe, Ne) {
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13267` → after: `L13451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13451) · [Before (L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13267)

```diff
-         this.TQO = SO, this.SQO = [];
+         this.DQe = qe, this.JQe = [];
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13270-L13271` → after: `L13454-L13455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13454-L13455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13454-L13455) · [Before (L13270-L13271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13270-L13271)

```diff
-             for (var aO = -HO; aO <= HO; aO++) SO(uO, kO, aO) && this.SQO.push([uO, kO, aO]);
-         for (var QO of (US(this.oaO, TO, MO(TO[0], TO[1])), this.Qz)) QO.uMO = 0
+             for (var se = -ye; se <= ye; se++) qe(te, le, se) && this.JQe.push([te, le, se]);
+         for (var Qe of (zq(this.FQe, Me, Ne(Me[0], Me[1])), this.PL)) Qe.ANe = 0
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13273` → after: `L13457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13457) · [Before (L13273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13273)

```diff
-       vTO(OO, DO) {
+       Xqe(ee, Pe) {
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13276` → after: `L13460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13460) · [Before (L13276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13276)

```diff
-           var [SO, HO, IO] = DO.ZSO(Math.floor(TO[0]), Math.floor(TO[1]), Math.floor(TO[2]));
+           var [qe, ye, Ye] = Pe.oqe(Math.floor(Me[0]), Math.floor(Me[1]), Math.floor(Me[2]));
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13281` → after: `L13465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13465) · [Before (L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13281)

```diff
-             uMO: 0
+             ANe: 0
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13284` → after: `L13468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13468) · [Before (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13284)

```diff
-         var uO = this.Qz;
+         var te = this.PL;
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13288` → after: `L13472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13472) · [Before (L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13288)

```diff
-             aO && (kO.uMO = aO.uMO)
+             se && (le.ANe = se.ANe)
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13290-L13291` → after: `L13474-L13475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13474-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13474-L13475) · [Before (L13290-L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13290-L13291)

```diff
-           for (var QO of uO) !wS(MO, QO.i, QO.j, QO.k) && this.HQO.length < 16 && this.HQO.push(QO);
-           this.Qz = MO
+           for (var Qe of te) !Sq(Ne, Qe.i, Qe.j, Qe.k) && this.vQe.length < 16 && this.vQe.push(Qe);
+           this.PL = Ne
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13295` → after: `L13479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13479) · [Before (L13295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13295)

```diff
-         return this.Qz.length > 0 || this.HQO.length > 0
+         return this.PL.length > 0 || this.vQe.length > 0
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13298` → after: `L13482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13482) · [Before (L13298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13298)

```diff
-         this.Qz.length > 0 && this.uQO.set(OO + "|" + DO + "|" + MO, performance.now() + 5e3)
+         this.PL.length > 0 && this.pQe.set(ee + "|" + Pe + "|" + Ne, performance.now() + 5e3)
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13300-L13301` → after: `L13484-L13485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13484-L13485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13484-L13485) · [Before (L13300-L13301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13300-L13301)

```diff
-       aMO(OO, DO, MO) {
-         if (0 === this.uQO.size) return !1;
+       UNe(ee, Pe, Ne) {
+         if (0 === this.pQe.size) return !1;
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13303-L13304` → after: `L13487-L13488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13487-L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13487-L13488) · [Before (L13303-L13304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13303-L13304)

```diff
-           SO = this.uQO.get(TO);
-         return void 0 !== SO && (performance.now() < SO || (this.uQO.delete(TO), !1))
+           qe = this.pQe.get(Me);
+         return void 0 !== qe && (performance.now() < qe || (this.pQe.delete(Me), !1))
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13306-L13309` → after: `L13490-L13493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13490-L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13490-L13493) · [Before (L13306-L13309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13306-L13309)

```diff
-       taO(OO) {
-         if (this.MQO) {
-           for (var DO of this.Qz) CS(this.SQO, DO, OO);
-           this.MQO = !1
+       VQe(ee) {
+         if (this.kQe) {
+           for (var Pe of this.PL) Zq(this.JQe, Pe, ee);
+           this.kQe = !1
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13311-L13312` → after: `L13495-L13496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13495-L13496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13495-L13496) · [Before (L13311-L13312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13311-L13312)

```diff
-         for (var MO of this.HQO) CS(this.SQO, MO, OO);
-         this.HQO.length = 0
+         for (var Ne of this.vQe) Zq(this.JQe, Ne, ee);
+         this.vQe.length = 0
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13314-L13318` → after: `L13498-L13502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13498-L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13498-L13502) · [Before (L13314-L13318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13314-L13318)

```diff
-       OQO(OO, DO, MO, TO) {
-         var SO = this.kQO;
-         DO[0] === SO[0] && DO[1] === SO[1] && DO[2] === SO[2] || (SO[0] = DO[0], SO[1] = DO[1], SO[2] = DO[2], this.uQO.clear()), !MO && this.Qz.length > 0 && !this.aQO && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
-         for (var HO = MO || [1 / 0, 1 / 0], IO = this.naO, uO = this.DQO, kO = 0; kO < 3; kO++) uO.min[kO] = IO.min[kO], uO.max[kO] = IO.max[kO];
-         for (ZS(IO, OO, HO, XS, TO), ZS(this.baO, OO, HO, xS, TO), kO = 0; kO < 3; kO++) IO.min[kO] === uO.min[kO] && IO.max[kO] === uO.max[kO] || (this.MQO = !0)
+       zQe(ee, Pe, Ne, Me) {
+         var qe = this.AQe;
+         Pe[0] === qe[0] && Pe[1] === qe[1] && Pe[2] === qe[2] || (qe[0] = Pe[0], qe[1] = Pe[1], qe[2] = Pe[2], this.pQe.clear()), !Ne && this.PL.length > 0 && !this.nQe && (console.warn("noa: second loading centres set without a chunkRequestArea, so they load chunks however far a … [truncated]
+         for (var ye = Ne || [1 / 0, 1 / 0], Ye = this.KQe, te = this.WQe, le = 0; le < 3; le++) te.min[le] = Ye.min[le], te.max[le] = Ye.max[le];
+         for (jq(Ye, ee, ye, Vq, Me), jq(this.jQe, ee, ye, dq, Me), le = 0; le < 3; le++) Ye.min[le] === te.min[le] && Ye.max[le] === te.max[le] || (this.kQe = !0)
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13321-L13323` → after: `L13505-L13507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13505-L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13505-L13507) · [Before (L13321-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13321-L13323)

```diff
-         if (!KS(this.naO, OO, DO, MO)) return !1;
-         for (var TO = this.Qz, SO = 0; SO < TO.length; SO++)
-           if (this.TQO(OO - TO[SO].i, DO - TO[SO].j, MO - TO[SO].k)) return !0;
+         if (!Kq(this.KQe, ee, Pe, Ne)) return !1;
+         for (var Me = this.PL, qe = 0; qe < Me.length; qe++)
+           if (this.DQe(ee - Me[qe].i, Pe - Me[qe].j, Ne - Me[qe].k)) return !0;
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13326-L13328` → after: `L13510-L13512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13510-L13512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13510-L13512) · [Before (L13326-L13328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13326-L13328)

```diff
-       gQO(OO, DO, MO, TO, SO) {
-         var HO = this.Qz;
-         OO.dIO(((OO, IO, uO) => {
+       TQe(ee, Pe, Ne, Me, qe) {
+         var ye = this.PL;
+         ee.Yte(((ee, Ye, te) => {
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13362-L13367` → after: `L13546-L13551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13546-L13551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13546-L13551) · [Before (L13362-L13367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13362-L13367)

```diff
-       UL: 32,
-       hC: [2, 2],
-       HJ: [3, 3],
-       zQO: !1,
-       PQO: !1,
-       bJ: null
+       ix: 32,
+       SF: [2, 2],
+       rT: [3, 3],
+       oQe: !1,
+       gQe: !1,
+       nG: null
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13371-L13373` → after: `L13555-L13557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13555-L13557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13555-L13557) · [Before (L13371-L13373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13371-L13373)

```diff
-         super(), DO = Object.assign({}, sS, DO), this.yg = OO, this.xQO = !1, this.YC = !1, this.KL = YD, this.PQO = !!DO.PQO, this.bJ = DO.bJ, this.zQO = !!DO.zQO, this.SaO = 50, this.pQO = 50, this.CQO = 3, this.ZQO = 2, this.KQO = this.ZQO / this.CQO, this.UQO = 3, this.sL = D … [truncated]
-         var MO = this.sL;
-         this.ZSO = vS, this.cQO = VS, this.BQO = bS, this.mQO = GS, 0 === (MO & MO - 1) && (this.FQO = 0 | Math.log2(MO), this.tQO = MO - 1 | 0, this.BQO = nS, this.mQO = OH), this.oQO = new Set, this.vQO = new Set, this.VQO = [], this.bQO = new Set, this.GQO = new Set, this.nQO  … [truncated]
+         super(), Pe = Object.assign({}, Wq, Pe), this.QL = ee, this.GQe = !1, this.uF = !1, this.Ix = pP, this.gQe = !!Pe.gQe, this.nG = Pe.nG, this.oQe = !!Pe.oQe, this.Jse = 50, this.BQe = 50, this.fQe = 3, this.IQe = 2, this.iQe = this.IQe / this.fQe, this.OQe = 3, this.Ox = P … [truncated]
+         var Ne = this.Ox;
+         this.oqe = aq, this.mxe = bq, this.hxe = ey, this.uxe = Py, 0 === (Ne & Ne - 1) && (this.Hxe = 0 | Math.log2(Ne), this.Xxe = Ne - 1 | 0, this.hxe = Ny, this.uxe = My), this.dxe = new Set, this.Vxe = new Set, this.Fxe = [], this.Sxe = new Set, this.Zxe = new Set, this.jxe  … [truncated]
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13376-L13378` → after: `L13560-L13562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13560-L13562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13560-L13562) · [Before (L13376-L13378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13376-L13378)

```diff
-     AS.prototype.SLO = function(OO, DO, MO) {
-       return this.HSO.KSO(this.BQO(OO), this.BQO(DO), this.BQO(MO))
-     }, AS.prototype.eMO = function() {
+     kq.prototype.Dxe = function(ee, Pe, Ne) {
+       return this.Kqe.gqe(this.hxe(ee), this.hxe(Pe), this.hxe(Ne))
+     }, kq.prototype.NMe = function() {
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13382-L13384` → after: `L13566-L13568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13566-L13568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13566-L13568) · [Before (L13382-L13384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13382-L13384)

```diff
-       var TO = this.SLO(OO, DO, MO);
-       return TO ? TO.wg.get(this.mQO(OO), this.mQO(DO), this.mQO(MO)) : 0
-     }, AS.prototype.fN = function() {
+       var Me = this.Dxe(ee, Pe, Ne);
+       return Me ? Me.cR.get(this.uxe(ee), this.uxe(Pe), this.uxe(Ne)) : 0
+     }, kq.prototype.qE = function() {
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13388-L13389` → after: `L13572-L13573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13572-L13573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13572-L13573) · [Before (L13388-L13389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13388-L13389)

```diff
-       return !!this.fE(OO, DO, MO)
-     }, AS.prototype.fE = function() {
+       return !!this.Bm(ee, Pe, Ne)
+     }, kq.prototype.Bm = function() {
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13393` → after: `L13577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13577) · [Before (L13393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13393)

```diff
-       var TO = this.SLO(OO, DO, MO);
+       var Me = this.Dxe(ee, Pe, Ne);
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13395-L13397` → after: `L13579-L13581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13579-L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13579-L13581) · [Before (L13395-L13397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13395-L13397)

```diff
-       const SO = TO.get(this.mQO(OO), this.mQO(DO), this.mQO(MO));
-       return yS(OO, DO, MO, SO, this.yg.pL.LP(SO), this.kMO, this.NH, this.OLO)
-     }, AS.prototype.HLO = function() {
+       const qe = Me.get(this.uxe(ee), this.uxe(Pe), this.uxe(Ne));
+       return pq(ee, Pe, Ne, qe, this.QL.gx.Sh(qe), this.nNe, this.tY, this.Kxe)
+     }, kq.prototype.Jxe = function() {
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13401-L13403` → after: `L13585-L13587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13585-L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13585-L13587) · [Before (L13401-L13403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13401-L13403)

```diff
-       var TO = this.eMO(OO, DO, MO);
-       return this.yg.pL.HLO(TO)
-     }, AS.prototype.ILO = function() {
+       var Me = this.NMe(ee, Pe, Ne);
+       return this.QL.gx.Jxe(Me)
+     }, kq.prototype.vxe = function() {
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13407-L13409` → after: `L13591-L13593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13591-L13593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13591-L13593) · [Before (L13407-L13409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13407-L13409)

```diff
-       var TO = this.eMO(OO, DO, MO);
-       return this.yg.pL.ILO(TO)
-     }, AS.prototype.uLO = function() {
+       var Me = this.NMe(ee, Pe, Ne);
+       return this.QL.gx.vxe(Me)
+     }, kq.prototype.pxe = function() {
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13413-L13415` → after: `L13597-L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13597-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13597-L13599) · [Before (L13413-L13415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13413-L13415)

```diff
-       var TO = this.eMO(OO, DO, MO);
-       return this.yg.pL.kLO(TO)
-     }, AS.prototype.maO = function() {
+       var Me = this.NMe(ee, Pe, Ne);
+       return this.QL.gx.nxe(Me)
+     }, kq.prototype.XQe = function() {
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13420-L13422` → after: `L13604-L13606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13604-L13606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13604-L13606) · [Before (L13420-L13422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13420-L13422)

```diff
-       var SO = this.SLO(DO, MO, TO);
-       if (SO) return SO.set(this.mQO(DO), this.mQO(MO), this.mQO(TO), OO)
-     }, AS.prototype.fkO = function(OO) {
+       var qe = this.Dxe(Pe, Ne, Me);
+       if (qe) return qe.set(this.uxe(Pe), this.uxe(Ne), this.uxe(Me), ee)
+     }, kq.prototype.Yse = function(ee) {
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13424-L13425` → after: `L13608-L13609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13608-L13609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13608-L13609) · [Before (L13424-L13425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13424-L13425)

```diff
-       var MO = DO ? DO.raO : (OO, DO, MO, TO) => {
-           this.maO(TO, OO, DO, MO)
+       var Ne = Pe ? Pe.mQe : (ee, Pe, Ne, Me) => {
+           this.XQe(Me, ee, Pe, Ne)
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13435` → after: `L13619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13619) · [Before (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13435)

```diff
-       this.DLO && function(OO, DO) {
+       this.zxe && function(ee, Pe) {
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13444` → after: `L13628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13628) · [Before (L13444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13444)

```diff
-       }(OO, 32) >= 32 && (TO = this.DLO.fkO(this, OO, DO, MO)), TO && function(OO, DO, MO) {
+       }(ee, 32) >= 32 && (Me = this.zxe.Yse(this, ee, Pe, Ne)), Me && function(ee, Pe, Ne) {
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13461-L13463` → after: `L13645-L13647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13645-L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13645-L13647) · [Before (L13461-L13463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13461-L13463)

```diff
-     }, AS.prototype.VkO = function(OO, DO, MO) {
-       return !!this.SLO(OO, DO, MO)
-     }, AS.prototype.aLO = function(OO) {
+     }, kq.prototype.Zse = function(ee, Pe, Ne) {
+       return !!this.Dxe(ee, Pe, Ne)
+     }, kq.prototype.Uxe = function(ee) {
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13467` → after: `L13651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13651) · [Before (L13467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13467)

```diff
-             if (this.fN(TO, SO, HO)) return !1;
+             if (this.qE(Me, qe, ye)) return !1;
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13469` → after: `L13653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13653) · [Before (L13469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13469)

```diff
-     }, AS.prototype.lR = function(OO, DO) {
+     }, kq.prototype.Tk = function(ee, Pe) {
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13472-L13475` → after: `L13656-L13659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13656-L13659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13656-L13659) · [Before (L13472-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13472-L13475)

```diff
-         if (OO.GkO.remove(IO, uO, kO), aO !== OO.yg.TaO) return mS(OO, MO);
-         if (!OO.nkO.includes(IO, uO, kO)) return mS(OO, MO);
-         if (OO.lQO.includes(IO, uO, kO)) return mS(OO, MO);
-         var QO = OO.JR;
+         if (ee.Kse.remove(Ye, te, le), se !== ee.QL.Dse) return Iq(ee, Ne);
+         if (!ee.zse.includes(Ye, te, le)) return Iq(ee, Ne);
+         if (ee.sxe.includes(Ye, te, le)) return Iq(ee, Ne);
+         var Qe = ee.eD;
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13477` → after: `L13661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13661) · [Before (L13477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13477)

```diff
-         var LO = OO.HSO.KSO(IO, uO, kO);
+         var xe = ee.Kqe.gqe(Ye, te, le);
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13479` → after: `L13663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13663) · [Before (L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13479)

```diff
-           var gO = LO.wg;
+           var Re = xe.cR;
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13481` → after: `L13665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13665) · [Before (L13481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13481)

```diff
-             LO.UkO(MO, SO, HO)
+             xe.Ile(Ne, qe, ye)
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13483` → after: `L13667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13667) · [Before (L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13483)

```diff
-             gO !== MO && QO.release(LO.wg === MO ? gO : MO)
+             Re !== Ne && Qe.release(xe.cR === Ne ? Re : Ne)
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13486` → after: `L13670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13670) · [Before (L13486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13486)

```diff
-           var zO = OO.sL;
+           var Le = ee.Ox;
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13488` → after: `L13672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13672) · [Before (L13488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13488)

```diff
-             LO = new YD(OO.yg, DO, IO, uO, kO, zO, MO, TO, SO, HO)
+             xe = new pP(ee.QL, Pe, Ye, te, le, Le, Ne, Me, qe, ye)
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13492` → after: `L13676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13676) · [Before (L13492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13492)

```diff
-           OO.HSO.YIO(IO, uO, kO, LO), QO.RkO(IO, uO, kO, MO), OO.yg.YL.EIO(LO), OO.emit("chunkAdded", LO)
+           ee.Kqe.Pte(Ye, te, le, xe), Qe.ale(Ye, te, le, Ne), ee.QL.yR.wYe(xe), ee.emit("chunkAdded", xe)
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13495-L13497` → after: `L13679-L13681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13679-L13681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13679-L13681) · [Before (L13495-L13497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13495-L13497)

```diff
-             HO = OO.MLO.get(SO);
-           (void 0 === HO || MO > HO) && OO.MLO.set(SO, MO)
-         })(OO, IO, uO, kO), LO.TkO && function(OO, DO) {
+             ye = ee.Wxe.get(qe);
+           (void 0 === ye || Ne > ye) && ee.Wxe.set(qe, Ne)
+         })(ee, Ye, te, le), xe.kle && function(ee, Pe) {
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13499-L13502` → after: `L13683-L13686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13683-L13686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13683-L13686) · [Before (L13499-L13502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13499-L13502)

```diff
-             var HO = OO.HSO.KSO(DO.i + MO, DO.j + TO, DO.k + SO);
-             if (HO && !HO.TkO) {
-               var IO = MO + TO + SO < 0 ? DO : HO;
-               IO.USO = !0, IO.VuO = !0
+             var ye = ee.Kqe.gqe(Pe.i + Ne, Pe.j + Me, Pe.k + qe);
+             if (ye && !ye.kle) {
+               var Ye = Ne + Me + qe < 0 ? Pe : ye;
+               Ye.Gqe = !0, Ye.Sle = !0
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13506-L13507` → after: `L13690-L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13690-L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13690-L13691) · [Before (L13506-L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13506-L13507)

```diff
-         BS(OO, LO), TH(OO, IO, uO, kO, LO), OO.WQO.size > 0 && OO.WQO.delete(IO + "|" + uO + "|" + kO) && LO.jkO(LO.TkO);
-         return uH("iL"), !0
+         fq(ee, xe), Yy(ee, Ye, te, le, xe), ee.Yxe.size > 0 && ee.Yxe.delete(Ye + "|" + te + "|" + le) && xe.ble(xe.kle);
+         return Qy("qR"), !0
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13509` → after: `L13693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13693) · [Before (L13509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13509)

```diff
-     }, AS.prototype.Qy = function(OO, DO, MO) {
+     }, kq.prototype.mD = function(ee, Pe, Ne) {
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13511-L13514` → after: `L13695-L13698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13695-L13698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13695-L13698) · [Before (L13511-L13514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13511-L13514)

```diff
-       if (IO !== this.yg.TaO) return !1;
-       var uO = this.HSO.KSO(TO, SO, HO);
-       return !!uO && (this.yg.kR.QLO(uO, DO, MO), !0)
-     }, AS.prototype.QJ = function() {
+       if (Ye !== this.QL.Dse) return !1;
+       var te = this.Kqe.gqe(Me, qe, ye);
+       return !!te && (this.QL.iW.wxe(te, Pe, Ne), !0)
+     }, kq.prototype.fT = function() {
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13517-L13522` → after: `L13701-L13706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13701-L13706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13701-L13706) · [Before (L13517-L13522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13517-L13522)

```diff
-       var MO = Array.isArray(OO) ? OO : [OO, OO],
-         TO = Array.isArray(DO) ? DO : [DO, DO];
-       TO[0] < MO[0] + 1 && (TO[0] = MO[0] + 1), TO[1] < MO[1] + 1 && (TO[1] = MO[1] + 1), this.nHO = MO, this.NMO = TO, this.sQO = SH(MO[0], MO[1]), this.AQO = SH(TO[0], TO[1]), US(this.VaO, MO, this.sQO), DH(this, this.VaO, 0, 0, 0, !0), this.rQO.QQO(MO, 1, SH), DH(this, this.rQ … [truncated]
-     }, AS.prototype.FaO = function(OO) {
-       this.rQO.vTO(OO, this)
-     }, AS.prototype.uaO = function() {
+       var Ne = Array.isArray(ee) ? ee : [ee, ee],
+         Me = Array.isArray(Pe) ? Pe : [Pe, Pe];
+       Me[0] < Ne[0] + 1 && (Me[0] = Ne[0] + 1), Me[1] < Ne[1] + 1 && (Me[1] = Ne[1] + 1), this.FYe = Ne, this.lMe = Me, this.cQe = ty(Ne[0], Ne[1]), this.aQe = ty(Me[0], Me[1]), zq(this.ZQe, Ne, this.cQe), qy(this, this.ZQe, 0, 0, 0, !0), this.Lxe.UQe(Ne, 1, ty), qy(this, this.Lx … [truncated]
+     }, kq.prototype.dQe = function(ee) {
+       this.Lxe.Xqe(ee, this)
+     }, kq.prototype.Ase = function() {
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13526-L13528` → after: `L13710-L13712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13710-L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13710-L13712) · [Before (L13526-L13528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13526-L13528)

```diff
-       var [TO, SO, HO] = this.ZSO(OO, DO, MO);
-       this.rQO.mw(TO, SO, HO)
-     }, AS.prototype.IaO = function(OO) {
+       var [Me, qe, ye] = this.oqe(ee, Pe, Ne);
+       this.Lxe.QV(Me, qe, ye)
+     }, kq.prototype.pse = function(ee) {
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13530` → after: `L13714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13714) · [Before (L13530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13530)

```diff
-       this.GkO.remove(DO, MO, TO), SO === this.yg.TaO && this.nkO.includes(DO, MO, TO) && !this.HSO.KSO(DO, MO, TO) && (tS(this, DO, MO, TO), this.fQO.remove(DO, MO, TO), this.YQO.set(DO + "|" + MO + "|" + TO, performance.now()))
+       this.Kse.remove(Pe, Ne, Me), qe === this.QL.Dse && this.zse.includes(Pe, Ne, Me) && !this.Kqe.gqe(Pe, Ne, Me) && (Oq(this, Pe, Ne, Me), this.txe.remove(Pe, Ne, Me), this.yxe.set(Pe + "|" + Ne + "|" + Me, performance.now()))
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13537-L13539` → after: `L13721-L13723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13721-L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13721-L13723) · [Before (L13537-L13539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13537-L13539)

```diff
-     AS.prototype.HaO = function() {
-       0 !== this.YQO.size && (this.YQO.clear(), this.OaO = 0)
-     }, AS.prototype.LLO = function(OO) {
+     kq.prototype.vse = function() {
+       0 !== this.yxe.size && (this.yxe.clear(), this.Wse = 0)
+     }, kq.prototype.Exe = function(ee) {
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13541-L13542` → after: `L13725-L13726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13725-L13726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13725-L13726) · [Before (L13541-L13542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13541-L13542)

```diff
-         for (var MO = OO.ZSO(DO.base[0], DO.base[1], DO.base[2]), TO = OO.ZSO(DO.max[0], DO.max[1], DO.max[2]), SO = 0; SO < 3; SO++) Number.isFinite(DO.base[SO]) || (MO[SO] = DO.base[SO]), Number.isFinite(DO.max[SO]) || (TO[SO] = DO.max[SO]);
-         OO.nkO.forEach((DO => {
+         for (var Ne = ee.oqe(Pe.base[0], Pe.base[1], Pe.base[2]), Me = ee.oqe(Pe.max[0], Pe.max[1], Pe.max[2]), qe = 0; qe < 3; qe++) Number.isFinite(Pe.base[qe]) || (Ne[qe] = Pe.base[qe]), Number.isFinite(Pe.max[qe]) || (Me[qe] = Pe.max[qe]);
+         ee.zse.forEach((Pe => {
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13544` → after: `L13728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13728) · [Before (L13544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13544)

```diff
-           SO < MO[0] || SO > TO[0] || HO < MO[1] || HO > TO[1] || IO < MO[2] || IO > TO[2] || (OO.NQO.add(SO, HO, IO), OO.lQO.remove(SO, HO, IO), OO.fQO.remove(SO, HO, IO), JS(OO, SO, HO, IO))
+           qe < Ne[0] || qe > Me[0] || ye < Ne[1] || ye > Me[1] || Ye < Ne[2] || Ye > Me[2] || (ee.lxe.add(qe, ye, Ye), ee.sxe.remove(qe, ye, Ye), ee.txe.remove(qe, ye, Ye), Cq(ee, qe, ye, Ye))
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13547` → after: `L13731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13731) · [Before (L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13547)

```diff
-         OO.OaO = 0
+         ee.Wse = 0
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13549` → after: `L13733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13733) · [Before (L13549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13549)

```diff
-     }, AS.prototype.XQO = function() {
+     }, kq.prototype.rQe = function() {
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13553-L13556` → after: `L13737-L13740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13737-L13740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13737-L13740) · [Before (L13553-L13556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13553-L13556)

```diff
-       if (!this.PQO) throw jS;
-       var [TO, SO, HO] = this.ZSO(OO, DO, MO);
-       dS(this, TO, SO, HO), this.nkO.add(TO, SO, HO), this.fQO.add(TO, SO, HO)
-     }, AS.prototype.MaO = function() {
+       if (!this.gQe) throw Jq;
+       var [Me, qe, ye] = this.oqe(ee, Pe, Ne);
+       oq(this, Me, qe, ye), this.zse.add(Me, qe, ye), this.txe.add(Me, qe, ye)
+     }, kq.prototype.kse = function() {
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13560-L13563` → after: `L13744-L13747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13744-L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13744-L13747) · [Before (L13560-L13563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13560-L13563)

```diff
-       var [TO, SO, HO] = this.ZSO(OO, DO, MO);
-       this.lQO.add(TO, SO, HO), this.fQO.remove(TO, SO, HO), JS(this, TO, SO, HO), this.GkO.remove(TO, SO, HO);
-       for (var IO = TO + "|" + SO + "|" + HO, uO = !!this.HSO.KSO(TO, SO, HO) || this.WQO.has(IO); !rS(this););
-       uO && this.WQO.add(IO), this.OaO = 0
+       var [Me, qe, ye] = this.oqe(ee, Pe, Ne);
+       this.sxe.add(Me, qe, ye), this.txe.remove(Me, qe, ye), Cq(this, Me, qe, ye), this.Kse.remove(Me, qe, ye);
+       for (var Ye = Me + "|" + qe + "|" + ye, te = !!this.Kqe.gqe(Me, qe, ye) || this.Yxe.has(Ye); !rq(this););
+       te && this.Yxe.add(Ye), this.Wse = 0
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13583` → after: `L13767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13767) · [Before (L13583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13583)

```diff
-       const LO = `${OO}|${DO}|${MO}`;
+       const xe = `${ee}|${Pe}|${Ne}`;
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13590` → after: `L13774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13774) · [Before (L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13590)

```diff
-       return IO.has(TO) ? QO : (uO.has(TO), !QO)
+       return Ye.has(Me) ? Qe : (te.has(Me), !Qe)
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13594` → after: `L13778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13778) · [Before (L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13594)

```diff
-       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.yg.entities.gC(OO.yg.wW);
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.QL.entities.oV(ee.QL.Ip);
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13596` → after: `L13780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13780) · [Before (L13596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13596)

```diff
-       return OO.ZSO(Math.floor(MO), Math.floor(TO), Math.floor(SO))
+       return ee.oqe(Math.floor(Ne), Math.floor(Me), Math.floor(qe))
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13598-L13600` → after: `L13782-L13784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13782-L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13782-L13784) · [Before (L13598-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13598-L13600)

```diff
-     AS.prototype.gLO = function(OO, DO, MO) {
-       return this.yg.rC.canChange ? iS(OO, DO, MO, this.eMO(OO, DO, MO), this.bQO, this.oQO, this.GQO, this.vQO, this.nQO, this.VQO, !1) : iS(OO, DO, MO, this.eMO(OO, DO, MO), this.oQO, this.bQO, this.vQO, this.GQO, this.VQO, this.nQO, !0)
-     }, AS.prototype.fL = function() {
+     kq.prototype.Txe = function(ee, Pe, Ne) {
+       return this.QL.jF.canChange ? Aq(ee, Pe, Ne, this.NMe(ee, Pe, Ne), this.Sxe, this.dxe, this.Zxe, this.Vxe, this.jxe, this.Fxe, !1) : Aq(ee, Pe, Ne, this.NMe(ee, Pe, Ne), this.dxe, this.Sxe, this.Vxe, this.Zxe, this.Fxe, this.jxe, !0)
+     }, kq.prototype.tR = function() {
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13602` → after: `L13786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13786) · [Before (L13602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13602)

```diff
-         DO = this.yg.entities.gC(this.yg.wW),
+         Pe = this.QL.entities.oV(this.QL.Ip),
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13604-L13605` → after: `L13788-L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13788-L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13788-L13789) · [Before (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13604-L13605)

```diff
-         HO = this.jQO;
-       if ((MO !== HO[0] || TO !== HO[1] || SO !== HO[2]) && (this.emit("playerEnteredChunk", MO, TO, SO), this.jQO = [MO, TO, SO], this.OaO = 0, this.HaO()), this.YQO.size > 0 && function(OO, DO) {
+         ye = this.Pxe;
+       if ((Ne !== ye[0] || Me !== ye[1] || qe !== ye[2]) && (this.emit("playerEnteredChunk", Ne, Me, qe), this.Pxe = [Ne, Me, qe], this.Wse = 0, this.vse()), this.yxe.size > 0 && function(ee, Pe) {
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13607-L13612` → after: `L13791-L13796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13791-L13796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13791-L13796) · [Before (L13607-L13612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13607-L13612)

```diff
-           OO.YQO.forEach(((TO, SO) => {
-             DO - TO >= 1e3 && (OO.YQO.delete(SO), MO = !0)
-           })), MO && (OO.OaO = 0)
-         }(this, OO), this.RQO !== this.yg.TaO && (this.YQO.clear(), this.PQO || (this.bkO(), this.OaO = 0, rS(this)), this.RQO = this.yg.TaO), IH("start"), uH("start"), this.PQO || (this.rQO.isActive() && (this.rQO.OQO(DO, [MO, TO, SO], this.bJ, this.sL), function(OO, DO, MO, TO) … [truncated]
-           var SO = OO.AQO,
-             HO = OO.rQO,
+           ee.yxe.forEach(((Me, qe) => {
+             Pe - Me >= 1e3 && (ee.yxe.delete(qe), Ne = !0)
+           })), Ne && (ee.Wse = 0)
+         }(this, ee), this.bQe !== this.QL.Dse && (this.yxe.clear(), this.gQe || (this.jse(), this.Wse = 0, rq(this)), this.bQe = this.QL.Dse), sy("start"), Qy("start"), this.gQe || (this.Lxe.isActive() && (this.Lxe.zQe(Pe, [Ne, Me, qe], this.nG, this.Ox), function(ee, Pe, Ne, Me) … [truncated]
+           var qe = ee.aQe,
+             ye = ee.Lxe,
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13614-L13616` → after: `L13798-L13800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13798-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13798-L13800) · [Before (L13614-L13616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13614-L13616)

```diff
-           HO.taO(((uO, kO, aO) => {
-             OO.nkO.includes(uO, kO, aO) && !OO.lQO.includes(uO, kO, aO) && (SO(uO - DO, kO - MO, aO - TO) || HO.gL(uO, kO, aO) || (OO.lQO.add(uO, kO, aO), OO.fQO.remove(uO, kO, aO), JS(OO, uO, kO, aO), IO = !0))
-           })), IO && DH(OO, OO.lQO, DO, MO, TO)
+           ye.VQe(((te, le, se) => {
+             ee.zse.includes(te, le, se) && !ee.sxe.includes(te, le, se) && (qe(te - Pe, le - Ne, se - Me) || ye.nx(te, le, se) || (ee.sxe.add(te, le, se), ee.txe.remove(te, le, se), Cq(ee, te, le, se), Ye = !0))
+           })), Ye && qy(ee, ee.sxe, Pe, Ne, Me)
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13618-L13620` → after: `L13802-L13804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13802-L13804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13802-L13804) · [Before (L13618-L13620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13618-L13620)

```diff
-           var SO = OO.AQO,
-             HO = OO.lQO,
-             IO = HO.count() + OO.NQO.count(),
+           var qe = ee.aQe,
+             ye = ee.sxe,
+             Ye = ye.count() + ee.lxe.count(),
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13623` → after: `L13807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13807) · [Before (L13623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13623)

```diff
-           var kO = OO.nkO.EL;
+           var le = ee.zse.wx;
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13626` → after: `L13810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13810) · [Before (L13626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13626)

```diff
-             var gO = kO[OO.yQO++ % kO.length],
+             var Re = le[ee.Mxe++ % le.length],
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13630` → after: `L13814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13814) · [Before (L13630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13630)

```diff
-             if (!HO.includes(zO, EO, PO) && (!SO(zO - DO, EO - MO, PO - TO) && !OO.rQO.gL(zO, EO, PO) && (OO.lQO.add(zO, EO, PO), OO.fQO.remove(zO, EO, PO), JS(OO, zO, EO, PO), QO = !0, ++IO > uO))) break
+             if (!ye.includes(Le, me, he) && (!qe(Le - Pe, me - Ne, he - Me) && !ee.Lxe.nx(Le, me, he) && (ee.sxe.add(Le, me, he), ee.txe.remove(Le, me, he), Cq(ee, Le, me, he), Qe = !0, ++Ye > te))) break
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13632` → after: `L13816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13816) · [Before (L13632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13632)

```diff
-           OO.yQO = OO.yQO % kO.length, QO && DH(OO, HO, DO, MO, TO)
+           ee.Mxe = ee.Mxe % le.length, Qe && qy(ee, ye, Pe, Ne, Me)
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13634` → after: `L13818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13818) · [Before (L13634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13634)

```diff
-           var SO = OO.fQO;
+           var qe = ee.txe;
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13636` → after: `L13820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13820) · [Before (L13636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13636)

```diff
-           for (var HO = OO.rQO, IO = HO.Qz, uO = 0; uO < IO.length && SO.count() < WS; uO++) {
+           for (var ye = ee.Lxe, Ye = ye.PL, te = 0; te < Ye.length && qe.count() < Uq; te++) {
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13638` → after: `L13822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13822) · [Before (L13638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13638)

```diff
-             kO.uMO = fS(OO, HO.oaO.EL, kO.uMO, kO.i, kO.j, kO.k, HO.baO)
+             le.ANe = wq(ee, ye.FQe.wx, le.ANe, le.i, le.j, le.k, ye.jQe)
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13640-L13642` → after: `L13824-L13826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13824-L13826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13824-L13826) · [Before (L13640-L13642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13640-L13642)

```diff
-           SO.count() < WS && (OO.OaO = fS(OO, OO.VaO.EL, OO.OaO, DO, MO, TO, null));
-           HO.gQO(SO, MH, DO, MO, TO)
-         }(this, MO, TO, SO), IH("addQueue")), this.yg.kR.zLO(), this.wQO > 0) this.wQO--;
+           qe.count() < Uq && (ee.Wse = wq(ee, ee.ZQe.wx, ee.Wse, Pe, Ne, Me, null));
+           ye.TQe(qe, yy, Pe, Ne, Me)
+         }(this, Ne, Me, qe), sy("addQueue")), this.QL.iW.gxe(), this.CQe > 0) this.CQe--;
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13647` → after: `L13831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13831) · [Before (L13647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13647)

```diff
-             MO = OO.dQO.count() + OO.qQO.count() + OO.hQO.count();
+             Ne = ee.Qxe.count() + ee.xxe.count() + ee.Rxe.count();
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13649` → after: `L13833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13833) · [Before (L13649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13649)

```diff
-           var TO = OO.nkO.EL;
+           var Me = ee.zse.wx;
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13652` → after: `L13836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13836) · [Before (L13652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13652)

```diff
-             var IO = TO[OO.iQO++ % TO.length],
+             var Ye = Me[ee.qxe++ % Me.length],
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13656` → after: `L13840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13840) · [Before (L13656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13656)

```diff
-               QO = OO.HSO.KSO(uO, kO, aO);
+               Qe = ee.Kqe.gqe(te, le, se);
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13660` → after: `L13844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13844) · [Before (L13660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13660)

```diff
-           OO.iQO %= TO.length
+           ee.qxe %= Me.length
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13663` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13847) · [Before (L13663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13663)

```diff
-           kO = IO + this.TLO;
+           le = Ye + this.kxe;
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13667` → after: `L13851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13851) · [Before (L13667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13667)

```diff
-         this.TLO -= OO, this.TLO <= 0 ? (this.wQO = this.CQO - 1, this.TLO = this.ZQO) : this.TLO = Math.min(this.TLO + this.KQO, this.ZQO)
+         this.kxe -= ee, this.kxe <= 0 ? (this.CQe = this.fQe - 1, this.kxe = this.IQe) : this.kxe = Math.min(this.kxe + this.iQe, this.IQe)
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13669-L13670` → after: `L13853-L13854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13853-L13854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13853-L13854) · [Before (L13669-L13670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13669-L13670)

```diff
-       var gO = this.HSO.KSO(MO, TO, SO);
-       this.xQO = !!gO, uH("end", this), IH("end")
+       var Re = this.Kqe.gqe(Ne, Me, qe);
+       this.GQe = !!Re, Qy("end", this), sy("end")
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13673` → after: `L13857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13857) · [Before (L13673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13673)

```diff
-         DO = OO + this.UQO,
+         Pe = ee + this.OQe,
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13675` → after: `L13859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13859) · [Before (L13675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13675)

```diff
-       this.yg.kR.akO(DO, MO, TO, SO);
+       this.QL.iW.nle(Pe, Ne, Me, qe);
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13680` → after: `L13864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13864) · [Before (L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13680)

```diff
-     }, AS.prototype.ELO = function() {
+     }, kq.prototype.Gxe = function() {
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13684-L13687` → after: `L13868-L13871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13868-L13871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13868-L13871) · [Before (L13684-L13687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13684-L13687)

```diff
-       var [TO, SO, HO] = this.ZSO(OO, DO, MO);
-       return this.HSO.KSO(TO, SO, HO)
-     }, AS.prototype.ikO = function(OO, DO) {
-       this.yg.kR.ekO(OO), BS(this, OO, DO)
+       var [Me, qe, ye] = this.oqe(ee, Pe, Ne);
+       return this.Kqe.gqe(Me, qe, ye)
+     }, kq.prototype.Nse = function(ee, Pe) {
+       this.QL.iW.ese(ee), fq(this, ee, Pe)
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13697` → after: `L13881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13881) · [Before (L13697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13697)

```diff
-         if (NS(OO, TO, SO, HO, LO, gO, zO, IO), OO.fQO.count() >= WS) break
+         if (Eq(ee, Me, qe, ye, xe, Re, Le, Ye), ee.txe.count() >= Uq) break
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13705` → after: `L13889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13889) · [Before (L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13705)

```diff
-         SO && !KS(SO, DO, MO, TO) || OO.nkO.includes(DO, MO, TO) || OO.YQO.size > 0 && OO.YQO.has(DO + "|" + MO + "|" + TO) || SO && OO.rQO.aMO(DO, MO, TO) || (dS(OO, DO, MO, TO), OO.nkO.add(DO, MO, TO), OO.fQO.add(DO, MO, TO, !0))
+         qe && !Kq(qe, Pe, Ne, Me) || ee.zse.includes(Pe, Ne, Me) || ee.yxe.size > 0 && ee.yxe.has(Pe + "|" + Ne + "|" + Me) || qe && ee.Lxe.UNe(Pe, Ne, Me) || (oq(ee, Pe, Ne, Me), ee.zse.add(Pe, Ne, Me), ee.txe.add(Pe, Ne, Me, !0))
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13709` → after: `L13893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13893) · [Before (L13709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13709)

```diff
-       var SO = OO.nkO.fIO(DO, MO, TO);
+       var qe = ee.zse.Mte(Pe, Ne, Me);
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13712` → after: `L13896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13896) · [Before (L13712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13712)

```diff
-         HO === DO && IO === MO && uO === TO || (OO.fQO.remove(HO, IO, uO), OO.GkO.remove(HO, IO, uO), OO.NQO.remove(HO, IO, uO), tS(OO, HO, IO, uO))
+         ye === Pe && Ye === Ne && te === Me || (ee.txe.remove(ye, Ye, te), ee.Kse.remove(ye, Ye, te), ee.lxe.remove(ye, Ye, te), Oq(ee, ye, Ye, te))
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13718` → after: `L13902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13902) · [Before (L13718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13718)

```diff
-       var DO = OO.fQO;
+       var Pe = ee.txe;
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13720-L13723` → after: `L13904-L13907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13904-L13907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13904-L13907) · [Before (L13720-L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13720-L13723)

```diff
-       var MO = OO.GkO.count(),
-         TO = OO.dQO.count();
-       if (MO >= OO.SaO) return !0;
-       if (TO >= OO.pQO) return !0;
+       var Ne = ee.Kse.count(),
+         Me = ee.Qxe.count();
+       if (Ne >= ee.Jse) return !0;
+       if (Me >= ee.BQe) return !0;
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13726-L13728` → after: `L13910-L13912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13910-L13912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13910-L13912) · [Before (L13726-L13728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13726-L13728)

```diff
-         var SO = OO.sL,
-           HO = OO.JR.qaO(),
-           IO = OO.yg.TaO,
+         var qe = ee.Ox,
+           ye = ee.eD.RQe(),
+           Ye = ee.QL.Dse,
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13733-L13735` → after: `L13917-L13919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13917-L13919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13917-L13919) · [Before (L13733-L13735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13733-L13735)

```diff
-           LO = OO.GkO.fIO(DO, MO, TO);
-         !LO || LO[0] === DO && LO[1] === MO && LO[2] === TO || OO.GkO.remove(LO[0], LO[1], LO[2]);
-         OO.GkO.add(DO, MO, TO), OO.emit("worldDataNeeded", uO, HO, kO, aO, QO, IO), uH("request")
+           xe = ee.Kse.Mte(Pe, Ne, Me);
+         !xe || xe[0] === Pe && xe[1] === Ne && xe[2] === Me || ee.Kse.remove(xe[0], xe[1], xe[2]);
+         ee.Kse.add(Pe, Ne, Me), ee.emit("worldDataNeeded", te, ye, le, se, Qe, Ye), Qy("request")
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13740-L13741` → after: `L13924-L13925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13924-L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13924-L13925) · [Before (L13740-L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13740-L13741)

```diff
-       var DO = OO.NQO;
-       if (DO.isEmpty() && (DO = OO.lQO), DO.isEmpty()) return !0;
+       var Pe = ee.lxe;
+       if (Pe.isEmpty() && (Pe = ee.sxe), Pe.isEmpty()) return !0;
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13747` → after: `L13931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13931) · [Before (L13747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13747)

```diff
-       var MO = OO.hQO.EL,
+       var Ne = ee.Rxe.wx,
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13749-L13751` → after: `L13933-L13935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13933-L13935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13933-L13935) · [Before (L13749-L13751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13749-L13751)

```diff
-         SO = TO ? OO.HSO.KSO(TO[0], TO[1], TO[2]) : null;
-       if (OO.yg.kR.CSO(!(SO && SO.gkO))) return ! function(OO) {
-         for (var DO = OO.hQO.EL, MO = DO.length - 1; MO >= 0; MO--) {
+         qe = Me ? ee.Kqe.gqe(Me[0], Me[1], Me[2]) : null;
+       if (ee.QL.iW.Tqe(!(qe && qe.wle))) return ! function(ee) {
+         for (var Pe = ee.Rxe.wx, Ne = Pe.length - 1; Ne >= 0; Ne--) {
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13753-L13754` → after: `L13937-L13938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13937-L13938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13937-L13938) · [Before (L13753-L13754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13753-L13754)

```diff
-             SO = OO.HSO.KSO(TO[0], TO[1], TO[2]);
-           if (SO && !SO.USO && !OO.lQO.includes(TO[0], TO[1], TO[2])) return oS(OO, SO), !0
+             qe = ee.Kqe.gqe(Me[0], Me[1], Me[2]);
+           if (qe && !qe.Gqe && !ee.sxe.includes(Me[0], Me[1], Me[2])) return cq(ee, qe), !0
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13758-L13759` → after: `L13942-L13943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13942-L13943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13942-L13943) · [Before (L13758-L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13758-L13759)

```diff
-       var HO = OO.hQO;
-       if (HO.isEmpty() && (HO = OO.qQO), HO.isEmpty() && !DO && (HO = OO.dQO), HO.isEmpty()) return !0;
+       var ye = ee.Rxe;
+       if (ye.isEmpty() && (ye = ee.xxe), ye.isEmpty() && !Pe && (ye = ee.Qxe), ye.isEmpty()) return !0;
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13761-L13762` → after: `L13945-L13946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13945-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13945-L13946) · [Before (L13761-L13762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13761-L13762)

```diff
-       if (!OO.lQO.includes(IO, uO, kO)) {
-         var aO = OO.HSO.KSO(IO, uO, kO);
+       if (!ee.sxe.includes(Ye, te, le)) {
+         var se = ee.Kqe.gqe(Ye, te, le);
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13768` → after: `L13952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13952) · [Before (L13768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13768)

```diff
-       OO.dQO.remove(DO, MO, TO), OO.qQO.remove(DO, MO, TO), OO.hQO.remove(DO, MO, TO)
+       ee.Qxe.remove(Pe, Ne, Me), ee.xxe.remove(Pe, Ne, Me), ee.Rxe.remove(Pe, Ne, Me)
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13772-L13778` → after: `L13956-L13962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13956-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13956-L13962) · [Before (L13772-L13778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13772-L13778)

```diff
-       if (!DO.USO && !DO.buO) return !1;
-       if (OO.hQO.includes(DO.i, DO.j, DO.k)) return !1;
-       if (MO) return OO.dQO.remove(DO.i, DO.j, DO.k), OO.qQO.remove(DO.i, DO.j, DO.k), OO.hQO.add(DO.i, DO.j, DO.k), !0;
-       if (OO.dQO.includes(DO.i, DO.j, DO.k)) return !1;
-       if (OO.qQO.includes(DO.i, DO.j, DO.k)) return !1;
-       var TO = 26 === DO.IkO ? OO.qQO : OO.dQO;
-       if (TO.add(DO.i, DO.j, DO.k), OO.eQO++, OO.eQO > 20) {
+       if (!Pe.Gqe && !Pe.Zle) return !1;
+       if (ee.Rxe.includes(Pe.i, Pe.j, Pe.k)) return !1;
+       if (Ne) return ee.Qxe.remove(Pe.i, Pe.j, Pe.k), ee.xxe.remove(Pe.i, Pe.j, Pe.k), ee.Rxe.add(Pe.i, Pe.j, Pe.k), !0;
+       if (ee.Qxe.includes(Pe.i, Pe.j, Pe.k)) return !1;
+       if (ee.xxe.includes(Pe.i, Pe.j, Pe.k)) return !1;
+       var Me = 26 === Pe.Jle ? ee.xxe : ee.Qxe;
+       if (Me.add(Pe.i, Pe.j, Pe.k), ee.Nxe++, ee.Nxe > 20) {
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13780` → after: `L13964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13964) · [Before (L13780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13780)

```diff
-         OO.rQO.gQO(TO, MH, SO, HO, IO), OO.eQO = 0
+         ee.Lxe.TQe(Me, yy, qe, ye, Ye), ee.Nxe = 0
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13786` → after: `L13970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13970) · [Before (L13786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13786)

```diff
-       return OO.JR.release(DO), !1
+       return ee.eD.release(Pe), !1
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13788-L13790` → after: `L13972-L13974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13972-L13974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13972-L13974) · [Before (L13788-L13790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13788-L13790)

```diff
-     AS.prototype.bkO = function() {
-       for (this.NQO.lF(this.nkO), this.lQO.empty(), this.fQO.empty(), this.dQO.empty(), this.qQO.empty(), this.hQO.empty(), this.MLO.clear(), this.YQO.clear(), this.WQO.clear(), this.YC = !1; !rS(this););
-       this.OaO = 0
+     kq.prototype.jse = function() {
+       for (this.lxe.hC(this.zse), this.sxe.empty(), this.txe.empty(), this.Qxe.empty(), this.xxe.empty(), this.Rxe.empty(), this.Wxe.clear(), this.yxe.clear(), this.Yxe.clear(), this.uF = !1; !rq(this););
+       this.Wse = 0
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13802` → after: `L13986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13986) · [Before (L13802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13802)

```diff
-       var SO = OO.HSO.KSO(DO, MO, TO);
+       var qe = ee.Kqe.gqe(Pe, Ne, Me);
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13804-L13805` → after: `L13988-L13989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13988-L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13988-L13989) · [Before (L13804-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13804-L13805)

```diff
-         var HO = SO.wg;
-         OO.emit("chunkBeingRemoved", SO.iMO, SO.wg, SO.bY), OO.yg.YL.PIO(SO), SO.dispose(), OO.JR.release(HO), uH("dispose"), TH(OO, DO, MO, TO, null)
+         var ye = qe.cR;
+         ee.emit("chunkBeingRemoved", qe.qMe, qe.cR, qe.Xp), ee.QL.yR.EYe(qe), qe.dispose(), ee.eD.release(ye), Qy("dispose"), Yy(ee, Pe, Ne, Me, null)
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13807` → after: `L13991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13991) · [Before (L13807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13807)

```diff
-       OO.HSO.WIO(DO, MO, TO), OO.nkO.remove(DO, MO, TO), OO.WQO.size > 0 && OO.WQO.delete(DO + "|" + MO + "|" + TO), OO.lQO.remove(DO, MO, TO), JS(OO, DO, MO, TO),
+       ee.Kqe.Nte(Pe, Ne, Me), ee.zse.remove(Pe, Ne, Me), ee.Yxe.size > 0 && ee.Yxe.delete(Pe + "|" + Ne + "|" + Me), ee.sxe.remove(Pe, Ne, Me), Cq(ee, Pe, Ne, Me),
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13810` → after: `L13994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13994) · [Before (L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13810)

```diff
-             HO = OO.MLO.get(SO);
+             ye = ee.Wxe.get(qe);
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13814` → after: `L13998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R13998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L13998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L13998) · [Before (L13814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13814)

```diff
-           OO.nkO.EL.forEach((function(OO) {
+           ee.zse.wx.forEach((function(ee) {
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13816-L13817` → after: `L14000-L14001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14000-L14001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14000-L14001) · [Before (L13816-L13817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13816-L13817)

```diff
-           })), null !== IO ? OO.MLO.set(SO, IO) : OO.MLO.delete(SO)
-         }(OO, DO, MO, TO), OO.yg.iaO()
+           })), null !== Ye ? ee.Wxe.set(qe, Ye) : ee.Wxe.delete(qe)
+         }(ee, Pe, Ne, Me), ee.QL.YQe()
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13821` → after: `L14005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14005) · [Before (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13821)

```diff
-       JS(OO, DO.i, DO.j, DO.k), DO.mkO(), uH("mesh")
+       Cq(ee, Pe.i, Pe.j, Pe.k), Pe.Xse(), Qy("mesh")
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13825` → after: `L14009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14009) · [Before (L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13825)

```diff
-       return [this.BQO(OO), this.BQO(DO), this.BQO(MO)]
+       return [this.hxe(ee), this.hxe(Pe), this.hxe(Ne)]
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13829` → after: `L14013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14013) · [Before (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13829)

```diff
-       return [this.mQO(OO), this.mQO(DO), this.mQO(MO)]
+       return [this.uxe(ee), this.uxe(Pe), this.uxe(Ne)]
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13833` → after: `L14017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14017) · [Before (L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13833)

```diff
-       return 0 | Math.floor(OO / this.sL)
+       return 0 | Math.floor(ee / this.Ox)
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13837` → after: `L14021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14021) · [Before (L13837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13837)

```diff
-       var DO = this.sL,
+       var Pe = this.Ox,
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13843` → after: `L14027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14027) · [Before (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13843)

```diff
-       return OO >> this.FQO
+       return ee >> this.Hxe
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13847` → after: `L14031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14031) · [Before (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13847)

```diff
-       return OO & this.tQO
+       return ee & this.Xxe
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13852` → after: `L14036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14036) · [Before (L13852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13852)

```diff
-       void 0 === MO && ([MO, TO, SO] = YS(OO)), DO.dIO(((OO, DO, HO) => MH(MO - OO, TO - DO, SO - HO)), HO)
+       void 0 === Ne && ([Ne, Me, qe] = nq(ee)), Pe.Yte(((ee, Pe, ye) => yy(Ne - ee, Me - Pe, qe - ye)), ye)
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13857` → after: `L14041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14041) · [Before (L13857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13857)

```diff
-       for (var HO = !SO || SO && !SO.TkO, IO = -1; IO <= 1; IO++)
+       for (var ye = !qe || qe && !qe.kle, Ye = -1; Ye <= 1; Ye++)
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13861` → after: `L14045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14045) · [Before (L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13861)

```diff
-               var aO = OO.HSO.KSO(DO + IO, MO + uO, TO + kO);
+               var se = ee.Kqe.gqe(Pe + Ye, Ne + te, Me + le);
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13863-L13865` → after: `L14047-L14049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14047-L14049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14047-L14049) · [Before (L13863-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13863-L13865)

```diff
-                 HO && (aO.USO = !0, aO.VuO = !0, OO.yg.kR.ekO(aO)), SO && !SO.SkO.get(IO, uO, kO) && (SO.IkO++, SO.SkO.set(IO, uO, kO, aO));
-                 var QO = aO.SkO.get(-IO, -uO, -kO);
-                 SO && !QO && (aO.IkO++, aO.SkO.set(-IO, -uO, -kO, SO), 26 === aO.IkO && BS(OO, aO)), !SO && QO && (aO.IkO--, aO.SkO.set(-IO, -uO, -kO, null))
+                 ye && (se.Gqe = !0, se.Sle = !0, ee.QL.iW.ese(se)), qe && !qe.Dle.get(Ye, te, le) && (qe.Jle++, qe.Dle.set(Ye, te, le, se));
+                 var Qe = se.Dle.get(-Ye, -te, -le);
+                 qe && !Qe && (se.Jle++, se.Dle.set(-Ye, -te, -le, qe), 26 === se.Jle && fq(ee, se)), !qe && Qe && (se.Jle--, se.Dle.set(-Ye, -te, -le, null))
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13873` → after: `L14057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14057) · [Before (L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13873)

```diff
-       return OO === DO ? (OO, DO, TO) => OO * OO + DO * DO + TO * TO <= MO : OO > DO ? (OO, TO, SO) => !(Math.abs(TO) > DO) && OO * OO + TO * TO + SO * SO <= MO : (OO, DO, SO) => {
+       return ee === Pe ? (ee, Pe, Me) => ee * ee + Pe * Pe + Me * Me <= Ne : ee > Pe ? (ee, Me, qe) => !(Math.abs(Me) > Pe) && ee * ee + Me * Me + qe * qe <= Ne : (ee, Pe, qe) => {
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13886-L13887` → after: `L14070-L14071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14070-L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14070-L14071) · [Before (L13886-L13887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13886-L13887)

```diff
-         var MO = OO.HSO.KSO(DO[0], DO[1], DO[2]);
-         MO && (IO++, kO.push(MO.ukO), MO.MkO && SO++, MO.TkO && HO++, 26 === MO.IkO && uO++)
+         var Ne = ee.Kqe.gqe(Pe[0], Pe[1], Pe[2]);
+         Ne && (Ye++, le.push(Ne.vle), Ne.Wle && qe++, Ne.kle && ye++, 26 === Ne.Jle && te++)
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13898` → after: `L14082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14082) · [Before (L13898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13898)

```diff
-     AS.prototype.PLO = function(OO, DO) {
+     kq.prototype.rxe = function(ee, Pe) {
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13900-L13903` → after: `L14084-L14087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14084-L14087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14084-L14087) · [Before (L13900-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13900-L13903)

```diff
-         TO = this.MLO.get(MO);
-       return void 0 !== TO ? TO : null
-     }, AS.prototype.xL = function() {
-       console.log("World report - playerChunkLoaded: ", this.xQO), HH(this, "  known:     ", this.nkO.EL, !0), HH(this, "  to request:", this.fQO.EL, 0), HH(this, "  to remove: ", this.lQO.EL, 0), HH(this, "  invalid:   ", this.NQO.EL, 0), HH(this, "  creating:  ", this.GkO.EL, 0 … [truncated]
+         Me = this.Wxe.get(Ne);
+       return void 0 !== Me ? Me : null
+     }, kq.prototype.Tx = function() {
+       console.log("World report - playerChunkLoaded: ", this.GQe), ly(this, "  known:     ", this.zse.wx, !0), ly(this, "  to request:", this.txe.wx, 0), ly(this, "  to remove: ", this.sxe.wx, 0), ly(this, "  invalid:   ", this.lxe.wx, 0), ly(this, "  creating:  ", this.Kse.wx, 0 … [truncated]
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13905` → after: `L14089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14089) · [Before (L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13905)

```diff
-     var IH = (0, jD.k)(0, "world ticks:", 1),
+     var sy = (0, kP.i)(0, "world ticks:", 1),
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13907` → after: `L14091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14091) · [Before (L13907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13907)

```diff
-       kH = MO(9422);
+       xy = Ne(9557);
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13911` → after: `L14095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14095) · [Before (L13911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13911)

```diff
-         return null !== (OO = (0, gO.f)().rC) && void 0 !== OO && OO.ezTowering && PD.e.get("clientEscMenuOptions").ezTowering ? "jump" : null
+         return null !== (ee = (0, Re.g)().jF) && void 0 !== ee && ee.ezTowering && uP.d.get("clientEscMenuOptions").ezTowering ? "jump" : null
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13914-L13915` → after: `L14098-L14099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14098-L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14098-L14099) · [Before (L13914-L13915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13914-L13915)

```diff
-         const MO = (0, gO.f)(),
-           TO = MO.hN;
+         const Ne = (0, Re.g)(),
+           Me = Ne.XE;
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13917-L13922` → after: `L14101-L14106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14101-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14101-L14106) · [Before (L13917-L13922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13917-L13922)

```diff
-         if (!MO.pL.fN(TO.wq) || dO.j[TO.wq].canBePlacedOver) return null;
-         const SO = MO.wW,
-           [HO, IO, uO] = TO.Ez;
-         if (IO !== Math.floor(MO.pU.gC(SO)[1])) return null;
-         const kO = MO.pU.kuO(SO);
-         if (0 !== kO.speed || null !== (0, gO.e)().getRiddenVehicleEId(SO)) return null;
+         if (!Ne.gx.qE(Me.TE) || Ee.e[Me.TE].canBePlacedOver) return null;
+         const qe = Ne.Ip,
+           [ye, Ye, te] = Me.pL;
+         if (Ye !== Math.floor(Ne.pW.oV(qe)[1])) return null;
+         const le = Ne.pW.Ate(qe);
+         if (0 !== le.speed || null !== (0, Re.d)().getRiddenVehicleEId(qe)) return null;
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13925` → after: `L14109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14109) · [Before (L13925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13925)

```diff
-         if (MO.pU.DSO(SO).resting[1] >= 0 && !0 !== MO.pL.LP(TO.wq)) return null;
+         if (Ne.pW.Zqe(qe).resting[1] >= 0 && !0 !== Ne.gx.Sh(Me.TE)) return null;
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13927` → after: `L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14111) · [Before (L13927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13927)

```diff
-         const QO = (OO, DO, TO) => MO.Xp([OO, DO, TO]),
+         const Qe = (ee, Pe, Me) => Ne.lX([ee, Pe, Me]),
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13929-L13931` → after: `L14113-L14115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14113-L14115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14113-L14115) · [Before (L13929-L13931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13929-L13931)

```diff
-         if (0 !== LO && !dO.j[LO].bL && !dO.j[LO].canBePlacedOver || hM(QO, TO.position, TO.normal, OO)) return null;
-         const zO = MO.pL.HIO(OO);
-         return MO.pU.eDO(HO, IO, uO, zO) && (0, gO.e)().playerCanPlaceItem(SO, HO, IO, uO, OO, !0) && this.liftsOnto(HO, IO, uO, OO) ? {
+         if (0 !== xe && !Ee.e[xe].dR && !Ee.e[xe].canBePlacedOver || gN(Qe, Me.position, Me.normal, ee)) return null;
+         const Le = Ne.gx.WYe(ee);
+         return Ne.pW.MNe(ye, Ye, te, Le) && (0, Re.d)().playerCanPlaceItem(qe, ye, Ye, te, ee, !0) && this.liftsOnto(ye, Ye, te, ee) ? {
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13938-L13942` → after: `L14122-L14126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14122-L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14122-L14126) · [Before (L13938-L13942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13938-L13942)

```diff
-         const OO = (0, gO.f)(),
-           DO = OO.wW,
-           MO = OO.pU.auO(DO),
-           TO = (0, gO.e)();
-         return !MO._flying && !(0, kH.g)(!0 === TO.getClientPredictedOption(DO, "creative"), MO.physicsState.type) && TO.getClientPredictedOption(DO, "jumpAmount") > 0
+         const ee = (0, Re.g)(),
+           Pe = ee.Ip,
+           Ne = ee.pW.nte(Pe),
+           Me = (0, Re.d)();
+         return !Ne._flying && !(0, xy.f)(!0 === Me.getClientPredictedOption(Pe, "creative"), Ne.physicsState.type) && Me.getClientPredictedOption(Pe, "jumpAmount") > 0
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13945` → after: `L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14129) · [Before (L13945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13945)

```diff
-         const SO = (0, gO.f)(),
+         const qe = (0, Re.g)(),
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13948-L13949` → after: `L14132-L14133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14132-L14133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14132-L14133) · [Before (L13948-L13949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13948-L13949)

```diff
-             qL: IO,
-             YE: uO
+             xR: Ye,
+             Gm: te
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13951-L13952` → after: `L14135-L14136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14135-L14136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14135-L14136) · [Before (L13951-L13952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13951-L13952)

```diff
-           kO = SO.pU.DSO(SO.wW);
-         if (!((aO = kO).SSO && aO.IQ > 0 && aO.depenetrate && null === aO.uHO)) return !1;
+           le = qe.pW.Zqe(qe.Ip);
+         if (!((se = le).jqe && se.Nx > 0 && se.depenetrate && null === se.Kye)) return !1;
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13972-L13975` → after: `L14156-L14159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14156-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14156-L14159) · [Before (L13972-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13972-L13975)

```diff
-           if (QO !== OO || LO !== DO || gO !== MO) return IO.fE(QO, LO, gO);
-           const zO = SO.pL.LP(TO);
-           return yS(OO, DO, MO, TO, zO, IO.kMO, IO.NH, IO.OLO)
-         }), HO.laO, kO.aE);
+           if (Qe !== ee || xe !== Pe || Re !== Ne) return Ye.Bm(Qe, xe, Re);
+           const Le = qe.gx.Sh(Me);
+           return pq(ee, Pe, Ne, Me, Le, Ye.nNe, Ye.tY, Ye.Kxe)
+         }), ye.QQe, le.Hm);
```

#### 1555. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13979-L13983` → after: `L14163-L14167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14163-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14163-L14167) · [Before (L13979-L13983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13979-L13983)

```diff
-     MO(44106);
-     (0, oO.j)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), oO.l["Timed Spike Bomb"].id, (0, oO.j)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
-     MO(45611), MO(718);
-     var aH = MO(38587);
-     const QH = new aH.f((function() {
+     Ne(44027);
+     (0, ie.p)(["Wood Crossbow", "Stone Crossbow", "Iron Crossbow", "Gold Crossbow", "Diamond Crossbow"], "Crossbow"), ie.t["Timed Spike Bomb"].id, (0, ie.p)(["Wood Bow", "Stone Bow", "Iron Bow", "Gold Bow", "Diamond Bow"], "Bow");
+     Ne(45398), Ne(804);
+     var Ry = Ne(38541);
+     const Ly = new Ry.g((function() {
```

#### 1556. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13985-L13986` → after: `L14169-L14170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14169-L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14169-L14170) · [Before (L13985-L13986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13985-L13986)

```diff
-         DO = (0, gO.f)().camera;
-       DO.mq = OO, DO.Fq = OO
+         Pe = (0, Re.g)().camera;
+       Pe.lT = ee, Pe.jT = ee
```

#### 1557. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13988-L13989` → after: `L14172-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14172-L14173) · [Before (L13988-L13989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13988-L13989)

```diff
-     MO(42084), MO(45164);
-     MO(44973);
+     Ne(42018), Ne(45016);
+     Ne(44830);
```

#### 1558. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13991` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14175) · [Before (L13991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13991)

```diff
-     MO(45619);
+     Ne(45407);
```

#### 1559. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L13996` → after: `L14180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14180) · [Before (L13996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L13996)

```diff
-     var gH = MO(395);
+     var hy = Ne(465);
```

#### 1560. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14023` → after: `L14207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14207) · [Before (L14023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14023)

```diff
-         yE: 2.5,
+         Tm: 2.5,
```

#### 1561. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14054` → after: `L14238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14238) · [Before (L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14054)

```diff
-           blendMode: rO.h.OneOne
+           blendMode: ge.i.OneOne
```

#### 1562. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14074` → after: `L14258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14258) · [Before (L14074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14074)

```diff
-     LH.Freeze, Object.fromEntries(RO.t.map((OO => [(0, KO.hc)(OO), {
+     my.Freeze, Object.fromEntries(We.s.map((ee => [(0, Ze._b)(ee), {
```

#### 1563. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14077` → after: `L14261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14261) · [Before (L14077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14077)

```diff
-     }]))), Object.fromEntries(gH.g.map((OO => [OO, CH])));
+     }]))), Object.fromEntries(hy.i.map((ee => [ee, Zy])));
```

#### 1564. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14089-L14090` → after: `L14273-L14274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14273-L14274) · [Before (L14089-L14090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14089-L14090)

```diff
-       const xO = OO.pU.LuO(DO.gSO),
-         XO = OO.pU.RTO(DO.gSO),
+       const ue = ee.pW.wte(Pe.vqe),
+         He = ee.pW.bMe(Pe.vqe),
```

#### 1565. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14095-L14097` → after: `L14279-L14281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14279-L14281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14279-L14281) · [Before (L14095-L14097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14095-L14097)

```diff
-           const MO = OO.pU.AuO(DO.gSO).selectedItem;
-           EO = null === MO || void 0 === MO ? void 0 : MO.typeObj, PO = null !== (wO = null === MO || void 0 === MO || null === (CO = MO.attributes) || void 0 === CO || null === (ZO = CO.customAttributes) || void 0 === ZO ? void 0 : ZO.enchantmentTier) && void 0 !== wO ? wO : nul … [truncated]
-         } else DO.networkedHeldItemName && (EO = aO.o[DO.networkedHeldItemName], PO = DO.networkedHeldItemEnchantmentTier);
+           const Ne = ee.pW.Ple(Pe.vqe).selectedItem;
+           me = null === Ne || void 0 === Ne ? void 0 : Ne.typeObj, he = null !== (de = null === Ne || void 0 === Ne || null === (Ve = Ne.attributes) || void 0 === Ve || null === (Fe = Ve.customAttributes) || void 0 === Fe ? void 0 : Fe.enchantmentTier) && void 0 !== de ? de : nul … [truncated]
+         } else Pe.networkedHeldItemName && (me = se.u[Pe.networkedHeldItemName], he = Pe.networkedHeldItemEnchantmentTier);
```

#### 1566. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14099` → after: `L14283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14283) · [Before (L14099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14099)

```diff
-       const sO = XO && OO.pU.CuO(DO.gSO).getSelectedSlotIndex() !== DO._lastInvenIdx,
+       const Se = He && ee.pW.Ite(Pe.vqe).getSelectedSlotIndex() !== Pe._lastInvenIdx,
```

#### 1567. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14102-L14107` → after: `L14286-L14291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14286-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14286-L14291) · [Before (L14102-L14107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14102-L14107)

```diff
-       (((null === (MO = EO) || void 0 === MO ? void 0 : MO.name) || null) !== DO.heldItemName || sO || AO) && (DO.lK !== DO.fistItem && ((null === (RO = EO) || void 0 === RO ? void 0 : RO.meta.rootId) !== OO.bloxd.getMetaInfo(DO.heldItemName).rootId || sO || AO) && DO.lK.reset(), … [truncated]
-       XO && (DO._lastInvenIdx = OO.pU.CuO(DO.gSO).getSelectedSlotIndex()), DO.heldItemName = null !== (TO = null === (SO = EO) || void 0 === SO ? void 0 : SO.name) && void 0 !== TO ? TO : null, DO.heldItemEnchantmentTier = PO;
-       const fO = EO && !(0, aO.m)(EO.type) ? EO.Ox : void 0,
-         NO = pO ? (0, IO.g)(DO.gSO) : null,
-         lO = NO ? aO.o[NO].Ox : void 0,
-         dO = pO && null !== (HO = null === (uO = OO.Mg[OO.wW]) || void 0 === uO || null === (LO = uO[DO.gSO]) || void 0 === LO ? void 0 : LO._glowingEffect) && void 0 !== HO && HO ? WM : void 0;
+       (((null === (Ne = me) || void 0 === Ne ? void 0 : Ne.name) || null) !== Pe.heldItemName || Se || Ke) && (Pe.aK !== Pe.fistItem && ((null === (ze = me) || void 0 === ze ? void 0 : ze.meta.rootId) !== ee.bloxd.getMetaInfo(Pe.heldItemName).rootId || Se || Ke) && Pe.aK.reset(), … [truncated]
+       He && (Pe._lastInvenIdx = ee.pW.Ite(Pe.vqe).getSelectedSlotIndex()), Pe.heldItemName = null !== (Me = null === (qe = me) || void 0 === qe ? void 0 : qe.name) && void 0 !== Me ? Me : null, Pe.heldItemEnchantmentTier = he;
+       const Ae = me && !(0, se.r)(me.type) ? me.mu : void 0,
+         ne = Xe ? (0, Ye.k)(Pe.vqe) : null,
+         Ue = ne ? se.u[ne].mu : void 0,
+         we = Xe && null !== (ye = null === (te = ee.jR[ee.Ip]) || void 0 === te || null === (xe = te[Pe.vqe]) || void 0 === xe ? void 0 : xe._glowingEffect) && void 0 !== ye && ye ? nN : void 0;
```

#### 1568. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14110-L14111` → after: `L14294-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14294-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14294-L14295) · [Before (L14110-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14110-L14111)

```diff
-         const SO = null !== OO && void 0 !== OO ? OO : kO().create();
-         return kO().max(SO, null !== DO && void 0 !== DO ? DO : kO().ZERO, null !== MO && void 0 !== MO ? MO : kO().ZERO), kO().max(SO, SO, null !== TO && void 0 !== TO ? TO : kO().ZERO), kO().scale(SO, SO, YM), SO
+         const qe = null !== ee && void 0 !== ee ? ee : le().create();
+         return le().max(qe, null !== Pe && void 0 !== Pe ? Pe : le().ZERO, null !== Ne && void 0 !== Ne ? Ne : le().ZERO), le().max(qe, qe, null !== Me && void 0 !== Me ? Me : le().ZERO), le().scale(qe, qe, AN), qe
```

#### 1569. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14113-L14114` → after: `L14297-L14298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14297-L14298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14297-L14298) · [Before (L14113-L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14113-L14114)

```diff
-       const qO = null !== (gO = null === (zO = OO.pU.SuO(DO.gSO)) || void 0 === zO ? void 0 : zO.isReplayLocalPlayer) && void 0 !== gO && gO;
-       if (DO.gSO === OO.wW || qO) {
+       const Ee = null !== (Re = null === (Le = ee.pW.vte(Pe.vqe)) || void 0 === Le ? void 0 : Le.isReplayLocalPlayer) && void 0 !== Re && Re;
+       if (Pe.vqe === ee.Ip || Ee) {
```

#### 1570. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14116-L14117` → after: `L14300-L14301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14300-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14300-L14301) · [Before (L14116-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14116-L14117)

```diff
-           lHO: MO
-         } = OO.YL, {
+           yYe: Ne
+         } = ee.yR, {
```

#### 1571. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14121-L14125` → after: `L14305-L14309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14305-L14309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14305-L14309) · [Before (L14121-L14125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14121-L14125)

```diff
-         } = OO.rC;
-         kO().copy(OO.YL.qHO, null !== dO && void 0 !== dO ? dO : kO().ZERO);
-         const uO = pO ? TO : null,
-           QO = pO && "number" === typeof SO ? SO : null,
-           LO = pO && "number" === typeof HO ? HO : null,
+         } = ee.jF;
+         le().copy(ee.yR.tYe, null !== we && void 0 !== we ? we : le().ZERO);
+         const te = Xe ? Me : null,
+           Qe = Xe && "number" === typeof qe ? qe : null,
+           xe = Xe && "number" === typeof ye ? ye : null,
```

#### 1572. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14127-L14129` → after: `L14311-L14313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14311-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14311-L14313) · [Before (L14127-L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14127-L14129)

```diff
-             const MO = DO && !(0, aO.m)(DO.type) ? RH(DO) : null,
-               TO = (0, IO.g)(OO),
-               SO = TO ? RH(aO.o[TO]) : null;
+             const Ne = Pe && !(0, se.r)(Pe.type) ? Dy(Pe) : null,
+               Me = (0, Ye.k)(ee),
+               qe = Me ? Dy(se.u[Me]) : null;
```

#### 1573. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14137-L14138` → after: `L14321-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14321-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14321-L14322) · [Before (L14137-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14137-L14138)

```diff
-           }(DO.gSO, EO) : null;
-         if (gO ? (OO.YL.rHO = null !== QO && void 0 !== QO ? QO : gO.range, OO.YL.dHO = null !== LO ? UH(LO) : gO.coneCos) : (OO.YL.rHO = null !== QO && void 0 !== QO ? QO : 0, OO.YL.dHO = 0), uO) kO().scale(MO, (0, KO.V)(uO), 15);
+           }(Pe.vqe, me) : null;
+         if (Re ? (ee.yR.sYe = null !== Qe && void 0 !== Qe ? Qe : Re.range, ee.yR.YYe = null !== xe ? zy(xe) : Re.coneCos) : (ee.yR.sYe = null !== Qe && void 0 !== Qe ? Qe : 0, ee.yR.YYe = 0), te) le().scale(Ne, (0, Ze.L)(te), 15);
```

#### 1574. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14142-L14143` → after: `L14326-L14327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14326-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14326-L14327) · [Before (L14142-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14142-L14143)

```diff
-             qHO: DO
-           } = OO.YL;
+             tYe: Pe
+           } = ee.yR;
```

#### 1575. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14151` → after: `L14335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14335) · [Before (L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14151)

```diff
-       if (!OO || void 0 === OO.spotlightRange || !OO.Ox) return null;
+       if (!ee || void 0 === ee.spotlightRange || !ee.mu) return null;
```

#### 1576. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14154` → after: `L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14338) · [Before (L14154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14154)

```diff
-         colour: OO.Ox,
+         colour: ee.mu,
```

#### 1577. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14159` → after: `L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14343) · [Before (L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14159)

```diff
-     var jH = MO(44794);
+     var Jy = Ne(44670);
```

#### 1578. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14162` → after: `L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14346) · [Before (L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14162)

```diff
-         this.bloxd = OO, this.eId = DO, this.lifeformType = void 0, this.yg = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = MO, this.yg = OO.yg
+         this.bloxd = ee, this.eId = Pe, this.lifeformType = void 0, this.QL = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.multilineTextBoxSub = void 0, this.lifeformType = Ne, this.QL = ee.QL
```

#### 1579. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14166` → after: `L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14350) · [Before (L14166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14166)

```diff
-         !this.bloxd.getEntityName(this.eId) && DO.defaultName && this.bloxd.setEntityName(this.eId, DO.defaultName), this.yg.pU.add([OO.x, OO.y, OO.z], DO.physicsBodyDimensions.width, DO.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.yg.pU.rG(this.eId, this.yg. … [truncated]
+         !this.bloxd.getEntityName(this.eId) && Pe.defaultName && this.bloxd.setEntityName(this.eId, Pe.defaultName), this.QL.pW.add([ee.x, ee.y, ee.z], Pe.physicsBodyDimensions.width, Pe.physicsBodyDimensions.height, null, null, !1, !0, this.eId), this.QL.pW.J3(this.eId, this.QL. … [truncated]
```

#### 1580. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14169-L14170` → after: `L14353-L14354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14353-L14354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14353-L14354) · [Before (L14169-L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14169-L14170)

```diff
-           const MO = this.yg.YL.jF,
-             TO = null !== (OO = null === (DO = this.yg.pU.wG(this.eId)) || void 0 === DO ? void 0 : DO.kF) && void 0 !== OO ? OO : null,
+           const Ne = this.QL.yR.YC,
+             Me = null !== (ee = null === (Pe = this.QL.pW.K4(this.eId)) || void 0 === Pe ? void 0 : Pe.eC) && void 0 !== ee ? ee : null,
```

#### 1581. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14172` → after: `L14356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14356) · [Before (L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14172)

```diff
-           null === TO && console.error(`Error: ${this.eId} not ready for pickability change to ${SO}`), MO.setPickable(TO, SO)
+           null === Me && console.error(`Error: ${this.eId} not ready for pickability change to ${qe}`), Ne.setPickable(Me, qe)
```

#### 1582. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14174` → after: `L14358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14358) · [Before (L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14174)

```diff
-         this.canAttackSub = UO.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, MO), this.interactableSub = UO.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, MO), this.multilineTextBoxSub = (0, jH.h)(this.yg, this.eId), (0, IO.k)(this.lifeformType, this.yg, t … [truncated]
+         this.canAttackSub = je.l.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Ne), this.interactableSub = je.l.subscribe(`otherEntitySettings|${this.eId}|interactable`, Ne), this.multilineTextBoxSub = (0, Jy.i)(this.QL, this.eId), (0, Ye.o)(this.lifeformType, this.QL, t … [truncated]
```

#### 1583. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14177` → after: `L14361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14361) · [Before (L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14177)

```diff
-         const MO = this.yg.pU.kuO(this.eId);
+         const Ne = this.QL.pW.Ate(this.eId);
```

#### 1584. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14181-L14182` → after: `L14365-L14366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14365-L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14365-L14366) · [Before (L14181-L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14181-L14182)

```diff
-             if ("yRotation" === OO ? MO.heading = DO : void 0 !== MO[OO] && (MO[OO] = DO), "armSwinging" === OO && DO) {
-               const OO = this.yg.pU.wuO(this.eId);
+             if ("yRotation" === ee ? Ne.heading = Pe : void 0 !== Ne[ee] && (Ne[ee] = Pe), "armSwinging" === ee && Pe) {
+               const ee = this.QL.pW.fte(this.eId);
```

#### 1585. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14184` → after: `L14368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14368) · [Before (L14184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14184)

```diff
-             } else if ("xRotation" === OO || "yRotation" === OO || "zRotation" === OO)(0, jH.l)(this.yg, this.eId, OO, DO);
+             } else if ("xRotation" === ee || "yRotation" === ee || "zRotation" === ee)(0, Jy.j)(this.QL, this.eId, ee, Pe);
```

#### 1586. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14187-L14188` → after: `L14371-L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14371-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14371-L14372) · [Before (L14187-L14188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14187-L14188)

```diff
-               const OO = this.yg.pU.duO(this.eId);
-               OO.networkedHeldItemName = DO, sH(this.yg, OO)
+               const ee = this.QL.pW.Rle(this.eId);
+               ee.networkedHeldItemName = Pe, Wy(this.QL, ee)
```

#### 1587. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14190-L14191` → after: `L14374-L14375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14374-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14374-L14375) · [Before (L14190-L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14190-L14191)

```diff
-               const OO = this.yg.pU.duO(this.eId);
-               OO.networkedHeldItemEnchantmentTier = DO, sH(this.yg, OO)
+               const ee = this.QL.pW.Rle(this.eId);
+               ee.networkedHeldItemEnchantmentTier = Pe, Wy(this.QL, ee)
```

#### 1588. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14197` → after: `L14381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14381) · [Before (L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14197)

```diff
-         this.yg.pU.deleteEntity(this.eId), UO.k.kL(`lifeformDisposed|${(0,HO.e)(this.eId)}`), "Player" === this.lifeformType && UO.k.kL("playerNamesUpdated"), UO.k.unsubscribe(this.canAttackSub), UO.k.unsubscribe(this.interactableSub), UO.k.unsubscribe(this.multilineTextBoxSub)
+         this.QL.pW.deleteEntity(this.eId), je.l.Dx(`lifeformDisposed|${(0,ye.d)(this.eId)}`), "Player" === this.lifeformType && je.l.Dx("playerNamesUpdated"), je.l.unsubscribe(this.canAttackSub), je.l.unsubscribe(this.interactableSub), je.l.unsubscribe(this.multilineTextBoxSub)
```

#### 1589. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14200-L14202` → after: `L14384-L14386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14384-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14384-L14386) · [Before (L14200-L14202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14200-L14202)

```diff
-         this.bloxd.setEntityName(this.eId, OO), this.bloxd.setEntityName((0, HO.e)(this.eId), OO);
-         const DO = this.yg.pU;
-         if (DO.huO(this.eId)) UO.k.kL(`entityNameChanged|${this.eId}`);
+         this.bloxd.setEntityName(this.eId, ee), this.bloxd.setEntityName((0, ye.d)(this.eId), ee);
+         const Pe = this.QL.pW;
+         if (Pe.lle(this.eId)) je.l.Dx(`entityNameChanged|${this.eId}`);
```

#### 1590. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14205` → after: `L14389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14389) · [Before (L14205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14205)

```diff
-           DO.rG(this.eId, DO.names.entityName, {
+           Pe.J3(this.eId, Pe.names.entityName, {
```

#### 1591. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14209` → after: `L14393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14393) · [Before (L14209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14209)

```diff
-         "Player" === this.lifeformType && UO.k.kL("playerNamesUpdated")
+         "Player" === this.lifeformType && je.l.Dx("playerNamesUpdated")
```

#### 1592. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14212-L14213` → after: `L14396-L14397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14396-L14397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14396-L14397) · [Before (L14212-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14212-L14213)

```diff
-     var yH, iH, YH = MO(45190),
-       WH = MO(45094);
+     var py, Ay, ny = Ne(45036),
+       Uy = Ne(44943);
```

#### 1593. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14223` → after: `L14407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14407) · [Before (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14223)

```diff
-             const TO = OO.pU.getState(DO, "rigAnimation");
+             const Me = ee.pW.getState(Pe, "rigAnimation");
```

#### 1594. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14225-L14226` → after: `L14409-L14410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14409-L14410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14409-L14410) · [Before (L14225-L14226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14225-L14226)

```diff
-           }(this.yg, this.eId, null !== (MO = RO.k[DO]) && void 0 !== MO ? MO : null)
-         } else "armSwinging" === OO && DO && !this.yg.pU.wuO(this.eId) && eM(this.yg, this.eId, WH.j)
+           }(this.QL, this.eId, null !== (Ne = We.l[Pe]) && void 0 !== Ne ? Ne : null)
+         } else "armSwinging" === ee && Pe && !this.QL.pW.fte(this.eId) && JN(this.QL, this.eId, Uy.l)
```

#### 1595. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14230` → after: `L14414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14414) · [Before (L14230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14230)

```diff
-         return this.yg.pU.getState(this.eId, OO.meshMetadata.type).kF
+         return this.QL.pW.getState(this.eId, ee.meshMetadata.type).eC
```

#### 1596. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14236` → after: `L14420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14420) · [Before (L14236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14236)

```diff
-     const NH = [94, 0, 1, 8, 239, "a", 9, "g", 118, "f", "d", 255, "length", "b", 41, 87, 156, "e", "undefined", void 0, 188, 3, 2, 63, 6, "fromCodePoint", 7, 12, "push", 83, 235, "c", 98, 91, 92, 78, 8191, 88, 13, 14, 20, 140, 165, 5, 4, null, 35, "i", 73, "j", 69, 186, !1, 16,  … [truncated]
+     const Ey = [1, 226, 0, 8, "c", "i", 28, 133, 195, 4, 255, "length", "undefined", void 0, "d", 2, 64, 63, 6, "fromCodePoint", 7, 12, "push", 3, "h", 101, "a", 22, "g", 91, 229, "f", 8191, 88, 13, 14, 178, 5, "b", 9, 200, !1, !0, 15, 209, 67, 65, 48, 201, 244, 230, 43, 16, 180, … [truncated]
```

#### 1597. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14239-L14242` → after: `L14423-L14426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14423-L14426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14423-L14426) · [Before (L14239-L14242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14239-L14242)

```diff
-       return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = function(...OO) {
-         for (rH(OO[NH[12]] = NH[2], OO[NH[5]] = 'LB=uWP9&y1+A8SC7g/zekE|r<`5Ic#tbv!)"0oq2QJxw[lF(pD6N4@:MRT3i%Y,GVjf]O$mnsHZKh*^}.XUd_?>;~{a', OO[-NH[0]] = "" + (OO[NH[1]] || ""), OO[NH[4]] = OO[-NH[0]].length, OO[NH[10]] = [], OO[NH[8]] = NH[1], OO[NH[9]] = NH[1], OO[NH[7]] = -N … [truncated]
-           if (OO[NH[6]] = OO[NH[5]].indexOf(OO[-NH[0]][OO[NH[3]]]), OO[NH[6]] !== -NH[2])
-             if (OO[NH[7]] < NH[1]) OO[NH[7]] = OO[NH[6]];
+       return ee[Ey[11]] = Ey[0], typeof py[ee[Ey[2]]] === Ey[12] ? py[ee[Ey[2]]] = function(...ee) {
+         for (ry(ee[Ey[11]] = Ey[0], ee[Ey[0]] = 'VkQTXdRPSWHLAscZjhBCpDMKig5oU8?>IYb`m$Na6<x.r(+f*EG{e9lq|J:w3n[F!O1&v=^/;]u027,%y#})_~4@"zt', ee[-Ey[1]] = "" + (ee[Ey[2]] || ""), ee[Ey[4]] = ee[-Ey[1]].length, ee[Ey[9]] = [], ee[Ey[7]] = Ey[2], ee[-Ey[8]] = Ey[2], ee[-Ey[6]] = - … [truncated]
+           if (ee[Ey[5]] = ee[Ey[0]].indexOf(ee[-Ey[1]][ee[Ey[3]]]), ee[Ey[5]] !== -Ey[0])
+             if (ee[-Ey[6]] < Ey[2]) ee[-Ey[6]] = ee[Ey[5]];
```

#### 1598. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14244` → after: `L14428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14428) · [Before (L14244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14244)

```diff
-               rH(OO[NH[7]] += OO[NH[6]] * NH[33], OO[NH[8]] |= OO[NH[7]] << OO[NH[9]], OO[NH[9]] += (OO[NH[7]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
+               ry(ee[-Ey[6]] += ee[Ey[5]] * Ey[29], ee[Ey[7]] |= ee[-Ey[6]] << ee[-Ey[8]], ee[-Ey[8]] += (ee[-Ey[6]] & Ey[32]) > Ey[33] ? Ey[34] : Ey[35]);
```

#### 1599. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14246-L14250` → after: `L14430-L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14430-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14430-L14434) · [Before (L14246-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14246-L14250)

```diff
-                 rH(OO[NH[10]].push(OO[NH[8]] & NH[11]), OO[NH[8]] >>= NH[3], OO[NH[9]] -= NH[3])
-               } while (OO[NH[9]] > NH[26]);
-               OO[NH[7]] = -NH[2]
-             } return OO[NH[7]] > -NH[2] && OO[NH[10]].push((OO[NH[8]] | OO[NH[7]] << OO[NH[9]]) & NH[11]), dH(OO[NH[10]])
-       }(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
+                 ry(ee[Ey[9]].push(ee[Ey[7]] & Ey[10]), ee[Ey[7]] >>= Ey[3], ee[-Ey[8]] -= Ey[3])
+               } while (ee[-Ey[8]] > Ey[20]);
+               ee[-Ey[6]] = -Ey[0]
+             } return ee[-Ey[6]] > -Ey[0] && ee[Ey[9]].push((ee[Ey[7]] | ee[-Ey[6]] << ee[-Ey[8]]) & Ey[10]), oy(ee[Ey[9]])
+       }(Ay[ee[Ey[2]]]) : py[ee[Ey[2]]]
```

#### 1600. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14254` → after: `L14438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14438) · [Before (L14254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14254)

```diff
-       return OO[NH[12]] = NH[2], typeof mH !== NH[18] && mH ? (new mH).decode(new FH(OO[NH[1]])) : typeof tH !== NH[18] && tH ? tH.from(OO[NH[1]]).toString("utf-8") : VH(OO[NH[1]])
+       return ee[Ey[11]] = Ey[0], typeof Iy !== Ey[12] && Iy ? (new Iy).decode(new iy(ee[Ey[2]])) : typeof Oy !== Ey[12] && Oy ? Oy.from(ee[Ey[2]]).toString("utf-8") : by(ee[Ey[2]])
```

#### 1601. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14258-L14262` → after: `L14442-L14446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14442-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14442-L14446) · [Before (L14258-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14258-L14262)

```diff
-       if (OO[NH[12]] = NH[21], OO[NH[1]] === function(...OO) {
-           return OO[NH[12]] = NH[2], typeof yH[OO[NH[1]]] === NH[18] ? yH[OO[NH[1]]] = function(...OO) {
-             for (rH(OO[NH[12]] = NH[2], OO[NH[5]] = 'CBZ6WSF4|ncs="_Dz!j<~H0TRV1.3aw2^+@/ulvtmEy`O:x[(#*]%&9,5X?GrA;N$)78I{PUb>hMpKqJodfLiYkgQe}', OO[-NH[30]] = "" + (OO[NH[1]] || ""), OO[NH[31]] = OO[-NH[30]].length, OO[NH[40]] = [], OO[NH[34]] = NH[1], OO[NH[35]] = NH[1], OO[NH … [truncated]
-               if (OO[-NH[32]] = OO[NH[5]].indexOf(OO[-NH[30]][OO[NH[3]]]), OO[-NH[32]] !== -NH[2])
-                 if (OO[NH[7]] < NH[1]) OO[NH[7]] = OO[-NH[32]];
+       if (ee[Ey[11]] = Ey[23], ee[Ey[2]] === function(...ee) {
+           return ee[Ey[11]] = Ey[0], typeof py[ee[Ey[2]]] === Ey[12] ? py[ee[Ey[2]]] = function(...ee) {
+             for (ry(ee[Ey[11]] = Ey[0], ee[Ey[26]] = '@O9z+uE`1pk#S3TIv&4mL%!"P(ZlWMedDs20yf5.~$aR^;)qJh{/N6<UoFi8H_=]j[>CXr*cGQ|?bB,Awx}:gKtVYn7', ee[Ey[15]] = "" + (ee[Ey[2]] || ""), ee[-Ey[25]] = ee[Ey[15]].length, ee[-Ey[36]] = [], ee[Ey[30]] = Ey[2], ee[Ey[31]] = Ey[2], ee[E … [truncated]
+               if (ee[-Ey[27]] = ee[Ey[26]].indexOf(ee[Ey[15]][ee[Ey[24]]]), ee[-Ey[27]] !== -Ey[0])
+                 if (ee[Ey[28]] < Ey[2]) ee[Ey[28]] = ee[-Ey[27]];
```

#### 1602. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14264` → after: `L14448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14448) · [Before (L14264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14264)

```diff
-                   rH(OO[NH[7]] += OO[-NH[32]] * NH[33], OO[NH[34]] |= OO[NH[7]] << OO[NH[35]], OO[NH[35]] += (OO[NH[7]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
+                   ry(ee[Ey[28]] += ee[-Ey[27]] * Ey[29], ee[Ey[30]] |= ee[Ey[28]] << ee[Ey[31]], ee[Ey[31]] += (ee[Ey[28]] & Ey[32]) > Ey[33] ? Ey[34] : Ey[35]);
```

#### 1603. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14266-L14271` → after: `L14450-L14455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14450-L14455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14450-L14455) · [Before (L14266-L14271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14266-L14271)

```diff
-                     rH(OO[NH[40]].push(OO[NH[34]] & NH[11]), OO[NH[34]] >>= NH[3], OO[NH[35]] -= NH[3])
-                   } while (OO[NH[35]] > NH[26]);
-                   OO[NH[7]] = -NH[2]
-                 } return OO[NH[7]] > -NH[2] && OO[NH[40]].push((OO[NH[34]] | OO[NH[7]] << OO[NH[35]]) & NH[11]), dH(OO[NH[40]])
-           }(iH[OO[NH[1]]]) : yH[OO[NH[1]]]
-         }(109)) return OO[NH[2]] + OO[NH[22]]
+                     ry(ee[-Ey[36]].push(ee[Ey[30]] & Ey[10]), ee[Ey[30]] >>= Ey[3], ee[Ey[31]] -= Ey[3])
+                   } while (ee[Ey[31]] > Ey[20]);
+                   ee[Ey[28]] = -Ey[0]
+                 } return ee[Ey[28]] > -Ey[0] && ee[-Ey[36]].push((ee[Ey[30]] | ee[Ey[28]] << ee[Ey[31]]) & Ey[10]), oy(ee[-Ey[36]])
+           }(Ay[ee[Ey[2]]]) : py[ee[Ey[2]]]
+         }(113) + Ey[54]) return ee[Ey[0]] + ee[Ey[15]]
```

#### 1604. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14279-L14280` → after: `L14463-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14463-L14464) · [Before (L14279-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14279-L14280)

```diff
-     rH(yH = {}, iH = [']oW6v"Z4}@_%K5#0+DRD8ZlSlC+3JWacto71', "dx,hgdy4iy].e7+k<kaN|", "4pGW6_bJ@erpTWvz3:LN0?7$f:jzhu[20n{9)?7SAkzK,qL0nN3y$Zh<P:2", '(1M1%)`e[idG"6SeXun1A$*NGRh0*0E"m,G:+TZ)1MVmX%UcwkdPlYDJyS', "VQ5voRMJtz)bXpzQSOdy", "l/TN&XjNV@U`B", "q:K*4_?rR/C)vi!bRjWb?dL0hi … [truncated]
-       rH(OO[NH[12]] = NH[1], OO[NH[16]] = [function() {
+     ry(py = {}, Ay = ["(JDHY63+E3KRyw0Nm.SR", "QF@W`,y6?B|cw^sp.8SR", "aJL7O_Q:0OxPrfdC", ",R09^u_:h1J|vT", "T`4X^#sgf9xw@Ndiz]iR", "dWsqP9yi+1X%O*9UKl25I/oC[LZ0;X~`Z3|{EvJs:Lj%%`o`z*#ReaV", "8/2>w+&=(w*E%5C<4{sH==$`yB;LUo/>5k", '@*h0uJ,i]OMT`c!ix.&7Yv"[>ZV0"f8h,w@]mv><79)uLT$?(R … [truncated]
+       var ee, Pe, Ne, Me = [function() {
```

#### 1605. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14288` → after: `L14472-L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14472-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14472-L14473) · [Before (L14288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14288)

```diff
-       }], OO[NH[13]] = NH[19], OO[-NH[14]] = []);
+       }];
+       ry(ee = void 0, Pe = []);
```

#### 1606. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14290` → after: `L14475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14475) · [Before (L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14290)

```diff
-         rH(OO[NH[13]] = Object, OO[-NH[14]][NH[28]]("".__proto__.constructor.name))
+         ry(ee = Object, Pe[Ey[22]]("".__proto__.constructor.name))
```

#### 1607. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14292-L14295` → after: `L14477-L14481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14477-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14477-L14481) · [Before (L14292-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14292-L14295)

```diff
-       OO: for (OO[-NH[15]] = NH[1]; OO[-NH[15]] < OO[NH[16]][NH[12]]; OO[-NH[15]]++) try {
-         for (OO[NH[13]] = OO[NH[16]][OO[-NH[15]]](), OO[NH[17]] = NH[1]; OO[NH[17]] < OO[-NH[14]][NH[12]]; OO[NH[17]]++)
-           if (typeof OO[NH[13]][OO[-NH[14]][OO[NH[17]]]] === NH[18]) continue OO;
-         return OO[NH[13]]
+       ee: for (Ne = Ey[2]; Ne < Me[Ey[11]]; Ne++) try {
+         var qe;
+         for (ee = Me[Ne](), qe = Ey[2]; qe < Pe[Ey[11]]; qe++)
+           if (typeof ee[Pe[qe]] === Ey[12]) continue ee;
+         return ee
```

#### 1608. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14297-L14299` → after: `L14483-L14486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14483-L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14483-L14486) · [Before (L14297-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14297-L14299)

```diff
-       return OO[NH[13]] || this
-     }() || {}, mH = BH.TextDecoder, FH = BH.Uint8Array, tH = BH.aL, oH = BH.String || String, vH = BH.Array || Array, VH = function(...OO) {
-       return rH(OO[NH[12]] = NH[1], OO[-NH[29]] = new vH(NH[72]), OO[NH[13]] = oH[NH[25]] || oH.fromCharCode, OO[NH[20]] = []),
+       return ee || this
+     }() || {}, Iy = fy.TextDecoder, iy = fy.Uint8Array, Oy = fy.Jx, cy = fy.String || String, ay = fy.Array || Array, by = function() {
+       var ee, Pe, Ne = new ay(Ey[60]);
+       return ry(ee = cy[Ey[19]] || cy.fromCharCode, Pe = []),
```

#### 1609. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14301-L14302` → after: `L14488-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14488-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14488-L14501) · [Before (L14301-L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14301-L14302)

```diff
-           for (rH(DO[NH[12]] = NH[2], DO[NH[2]] = NH[19], DO[NH[22]] = NH[19], DO[NH[21]] = DO[NH[1]][NH[12]], OO[NH[20]][NH[12]] = NH[1]), DO[NH[10]] = NH[1]; DO[NH[10]] < DO[NH[21]];) rH(DO[NH[22]] = DO[NH[1]][DO[NH[10]]++], DO[NH[22]] <= NH[67] ? DO[NH[2]] = DO[NH[22]] : DO[NH … [truncated]
-           return OO[NH[20]].join("")
+           for (ry(Me[Ey[11]] = Ey[0], Me[-Ey[16]] = Ey[13], Me[Ey[15]] = Ey[13], Me[Ey[4]] = Me[Ey[2]][Ey[11]], Pe[Ey[11]] = Ey[2]), Me[Ey[14]] = Ey[2]; Me[Ey[14]] < Me[Ey[4]];) ry(Me[Ey[15]] = Me[Ey[2]][Me[Ey[14]]++], Me[Ey[15]] <= Ey[59] ? Me[-Ey[16]] = Me[Ey[15]] : Me[Ey[15]]  … [truncated]
+           return Pe.join("")
+         }
+     }()), Ty(Ey[109]) in Gy && function() {
+       var ee = function(...ee) {
+         for (ry(ee[Ey[11]] = Ey[0], ee[Ey[26]] = ee[Ey[2]].length, ee[Ey[38]] = [], ee[Ey[23]] = Ey[2], ee[Ey[9]] = Ey[2], ee[Ey[2]].sort(((ee, Pe) => ee - Pe))), ee[Ey[37]] = Ey[2]; ee[Ey[37]] < ee[Ey[26]]; ee[Ey[37]]++)
+           if (!(ee[Ey[37]] > Ey[2] && ee[Ey[2]][ee[Ey[37]]] === ee[Ey[2]][ee[Ey[37]] - Ey[0]]))
+             for (ry(ee[Ey[23]] = ee[Ey[37]] + Ey[0], ee[Ey[9]] = ee[Ey[26]] - Ey[0]); ee[Ey[23]] < ee[Ey[9]];)
+               if (ee[Ey[2]][ee[Ey[37]]] + ee[Ey[2]][ee[Ey[23]]] + ee[Ey[2]][ee[Ey[9]]] < Ey[2]) ee[Ey[23]]++;
+               else if (ee[Ey[2]][ee[Ey[37]]] + ee[Ey[2]][ee[Ey[23]]] + ee[Ey[2]][ee[Ey[9]]] > Ey[2]) ee[Ey[9]]--;
+         else {
+           for (ee[Ey[38]].push([ee[Ey[2]][ee[Ey[37]]], ee[Ey[2]][ee[Ey[23]]], ee[Ey[2]][ee[Ey[9]]]]); ee[Ey[23]] < ee[Ey[9]] && ee[Ey[2]][ee[Ey[23]]] === ee[Ey[2]][ee[Ey[23]] + Ey[0]];) ee[Ey[23]]++;
+           for (; ee[Ey[23]] < ee[Ey[9]] && ee[Ey[2]][ee[Ey[9]]] === ee[Ey[2]][ee[Ey[9]] - Ey[0]];) ee[Ey[9]]--;
+           ry(ee[Ey[23]]++, ee[Ey[9]]--)
```

#### 1610. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L14304-L14337` → after: `L14503-L14507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R14503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784...build/preprod.bloxd.io/wnn0nb.b9159c50#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L14503-L14507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/wnn0nb.b9159c50/bundles/preprod.bloxd.io/chunks/js/127.js#L14503-L14507) · [Before (L14304-L14337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/341f6dbd6ccd47ea5b2477cc77ebc7dbedadf784/bundles/preprod.bloxd.io/chunks/js/127.js#L14304-L14337)

```diff
-     }()), (() => {
-       if ([][NH[12]] = NH[1], lH(111) + "P" in hH && function(...OO) {
-           function DO(...OO) {
-             for (rH(OO[NH[12]] = NH[2], OO[NH[2]] = '~geDbrZoiCNUEfQBFzx|R^L9lS0$*uOy)k[8q{K5j!_t.6TwVP%41<3=A`>hnGYMs7?aI}cWHd;+:#X(p]"m/@J,&v2', OO[NH[22]] = "" + (OO[NH[1]] || ""), OO[NH[31]] = OO[NH[22]].length, OO[NH[44]] = [], OO[NH[43]] = NH[1], OO[NH[24]] = NH[1], OO[NH[2 … [truncated]
-               if (OO[NH[47]] = OO[NH[2]].indexOf(OO[NH[22]][OO[NH[46]]]), OO[NH[47]] !== -NH[2])
-                 if (OO[NH[26]] < NH[1]) OO[NH[26]] = OO[NH[47]];
-                 else {
-                   rH(OO[NH[26]] += OO[NH[47]] * NH[33], OO[NH[43]] |= OO[NH[26]] << OO[NH[24]], OO[NH[24]] += (OO[NH[26]] & NH[36]) > NH[37] ? NH[38] : NH[39]);
-                   do {
-                     rH(OO[NH[44]].push(OO[NH[43]] & NH[11]), OO[NH[43]] >>= NH[3], OO[NH[24]] -= NH[3])
-                   } while (OO[NH[24]] > NH[26]);
-                   OO[NH[26]] = -NH[2]
-                 } return OO[NH[26]] > -NH[2] && OO[NH[44]].push((OO[NH[43]] | OO[NH[26]] << OO[NH[24]]) & NH[11]), dH(OO[NH[44]])
-           }
- 
-           function MO(...OO) {
- ... (18 more removed lines; see GitHub link above)
+         return ee[Ey[38]]
+       };
+       console.log(ee)
+     }(), (() => {
+       if (Ey[42]) {
```
