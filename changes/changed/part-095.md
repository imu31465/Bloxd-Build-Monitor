# Changed — Bundle Modifications Report (Part 095 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `95 / 100` (**252** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 094](part-094.md) · [Part 096 →](part-096.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/main.js` (1363 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 57. `bundles/bloxd.io/main.js` (Changed code · before: `L1060-L1158` → after: `L1658-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1658-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1658-L1681) · [Before (L1060-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1060-L1158)

```diff
-           function tD() {
-             const DD = ["mtyZmZCXnKv4sgzYzq", "mJCYnda5nLzYr3zOsa", "mJa0odmWqwvODNvJ", "ody5mJC5vfPRAvvs", "mtu1ndm1mwjhtxjXrW", "ntvLsLrjqMe", "mJyWmZG3nhrVzM52wa", "mJC5ALDTqK53", "mZeWmJe2r1j3r2zd", "mLbvtvf3DG"];
-             return (tD = function() {
-               return DD
-             })()
-           }! function(DD) {
-             const ED = GD,
-               aD = DD();
-             for (;;) try {
-               if (597638 === parseInt(ED(399)) / 1 + -parseInt(ED(395)) / 2 * (-parseInt(ED(400)) / 3) + parseInt(ED(394)) / 4 * (parseInt(ED(391)) / 5) + -parseInt(ED(392)) / 6 + -parseInt(ED(396)) / 7 + -parseInt(ED(397)) / 8 + parseInt(ED(393)) / 9 * (-parseInt(ED(398)) / 10)) … [truncated]
-               aD.push(aD.shift())
-             } catch (cD) {
-               aD.push(aD.shift())
-             }
-           }(tD), (() => {
-             const DD = atob("RXJyb3I="),
- ... (83 more removed lines; see GitHub link above)
+           function jU(UU, pU, aU) {
+             var EU = this;
+             UU = AU(UU);
+             var cU = new hU((function(aU, cU) {
+               var XU;
+               EU.ready().then((function() {
+                 return XU = EU._dbInfo, "[object Blob]" === bU.call(pU) ? WU(XU.db).then((function(UU) {
+                   return UU ? pU : xU(pU)
+                 })) : pU
+               })).then((function(pU) {
+                 NU(EU._dbInfo, rU, (function(XU, dU) {
+                   if (XU) return cU(XU);
+                   try {
+                     var HU = dU.objectStore(EU._dbInfo.storeName);
+                     null === pU && (pU = void 0);
+                     var sU = HU.put(pU, UU);
+ ... (8 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/main.js` (Changed code · before: `L1160-L1185` → after: `L1683-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1683-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1683-L1687) · [Before (L1160-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1160-L1185)

```diff
-                   cD = !1
-                 }
- 
-                 function uD(DD) {
-                   1 !== sD.push(DD) || cD || aD()
-                 }
-                 ED.exports = uD
-               }).call(this, "undefined" !== typeof aD.g ? aD.g : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {})
-             }, {}],
-             2: [function(DD, ED, aD) {
-               var cD = DD(1);
- 
-               function mD() {}
-               var kD = {},
-                 TD = ["REJECTED"],
-                 vD = ["FULFILLED"],
- ... (10 more removed lines; see GitHub link above)
+                 }))
+               })).catch(cU)
+             }));
+             return DU(cU, aU), cU
+           }
```

#### 59. `bundles/bloxd.io/main.js` (Changed code · before: `L1187-L1189` → after: `L1689-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1689-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1689-L1695) · [Before (L1187-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1187-L1189)

```diff
-               function uD(DD, ED, aD) {
-                 cD((function() {
-                   var cD;
+           function eU(UU, pU) {
+             var aU = this;
+             UU = AU(UU);
+             var EU = new hU((function(pU, EU) {
+               aU.ready().then((function() {
+                 NU(aU._dbInfo, rU, (function(cU, XU) {
+                   if (cU) return EU(cU);
```

#### 60. `bundles/bloxd.io/main.js` (Changed code · before: `L1191` → after: `L1697-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1697-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1697-L1705) · [Before (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1191)

```diff
-                     cD = ED(aD)
+                     var dU = XU.objectStore(aU._dbInfo.storeName).delete(UU);
+                     XU.oncomplete = function() {
+                       pU()
+                     }, XU.onerror = function() {
+                       EU(dU.error)
+                     }, XU.onabort = function() {
+                       var UU = dU.error ? dU.error : dU.transaction.error;
+                       EU(UU)
+                     }
```

#### 61. `bundles/bloxd.io/main.js` (Changed code · before: `L1193` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1707) · [Before (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1193)

```diff
-                     return kD.reject(DD, mD)
+                     EU(HU)
```

#### 62. `bundles/bloxd.io/main.js` (Changed code · before: `L1197-L1204` → after: `L1710-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1710-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1710-L1713) · [Before (L1197-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1197-L1204)

```diff
-               }
- 
-               function yD(DD) {
-                 var ED = DD && DD.then;
-                 if (DD && ("object" === typeof DD || "function" === typeof DD) && "function" === typeof ED) return function() {
-                   ED.apply(DD, arguments)
-                 }
-               }
+               })).catch(EU)
+             }));
+             return DU(EU, pU), EU
+           }
```

#### 63. `bundles/bloxd.io/main.js` (Changed code · before: `L1206-L1207` → after: `L1715-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1715-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1715-L1736) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1206-L1207)

```diff
-               function SD(DD, ED) {
-                 var aD = !1;
+           function QU(UU) {
+             var pU = this,
+               aU = new hU((function(UU, aU) {
+                 pU.ready().then((function() {
+                   NU(pU._dbInfo, rU, (function(EU, cU) {
+                     if (EU) return aU(EU);
+                     try {
+                       var XU = cU.objectStore(pU._dbInfo.storeName).clear();
+                       cU.oncomplete = function() {
+                         UU()
+                       }, cU.onabort = cU.onerror = function() {
+                         var UU = XU.error ? XU.error : XU.transaction.error;
+                         aU(UU)
+                       }
+                     } catch (dU) {
+                       aU(dU)
+ ... (6 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/main.js` (Changed code · before: `L1209-L1211` → after: `L1738-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1738-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1738-L1758) · [Before (L1209-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1209-L1211)

```diff
-                 function cD(ED) {
-                   aD || (aD = !0, kD.reject(DD, ED))
-                 }
+           function tU(UU) {
+             var pU = this,
+               aU = new hU((function(UU, aU) {
+                 pU.ready().then((function() {
+                   NU(pU._dbInfo, CU, (function(EU, cU) {
+                     if (EU) return aU(EU);
+                     try {
+                       var XU = cU.objectStore(pU._dbInfo.storeName).count();
+                       XU.onsuccess = function() {
+                         UU(XU.result)
+                       }, XU.onerror = function() {
+                         aU(XU.error)
+                       }
+                     } catch (dU) {
+                       aU(dU)
+                     }
+ ... (5 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/main.js` (Changed code · before: `L1213-L1215` → after: `L1760-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1760-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1760-L1783) · [Before (L1213-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1213-L1215)

```diff
-                 function mD(ED) {
-                   aD || (aD = !0, kD.resolve(DD, ED))
-                 }
+           function JU(UU, pU) {
+             var aU = this,
+               EU = new hU((function(pU, EU) {
+                 UU < 0 ? pU(null) : aU.ready().then((function() {
+                   NU(aU._dbInfo, CU, (function(cU, XU) {
+                     if (cU) return EU(cU);
+                     try {
+                       var dU = XU.objectStore(aU._dbInfo.storeName),
+                         HU = !1,
+                         sU = dU.openKeyCursor();
+                       sU.onsuccess = function() {
+                         var aU = sU.result;
+                         aU ? 0 === UU || HU ? pU(aU.key) : (HU = !0, aU.advance(UU)) : pU(null)
+                       }, sU.onerror = function() {
+                         EU(sU.error)
+                       }
+ ... (8 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/main.js` (Changed code · before: `L1217-L1222` → after: `L1785-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1785-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1785-L1807) · [Before (L1217-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1217-L1222)

```diff
-                 function TD() {
-                   ED(mD, cD)
-                 }
-                 var vD = CD(TD);
-                 "error" === vD.status && cD(vD.value)
-               }
+           function yU(UU) {
+             var pU = this,
+               aU = new hU((function(UU, aU) {
+                 pU.ready().then((function() {
+                   NU(pU._dbInfo, CU, (function(EU, cU) {
+                     if (EU) return aU(EU);
+                     try {
+                       var XU = cU.objectStore(pU._dbInfo.storeName).openKeyCursor(),
+                         dU = [];
+                       XU.onsuccess = function() {
+                         var pU = XU.result;
+                         pU ? (dU.push(pU.key), pU.continue()) : UU(dU)
+                       }, XU.onerror = function() {
+                         aU(XU.error)
+                       }
+                     } catch (HU) {
+ ... (7 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/main.js` (Changed code · before: `L1224-L1230` → after: `L1809-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1809-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1809-L1819) · [Before (L1224-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1224-L1230)

```diff
-               function CD(DD, ED) {
-                 var aD = {};
-                 try {
-                   aD.value = DD(ED), aD.status = "success"
-                 } catch (cD) {
-                   aD.status = "error", aD.value = cD
-                 }
+           function kU(UU, pU) {
+             pU = nU.apply(this, arguments);
+             var aU = this.config();
+             (UU = "function" !== typeof UU && UU || {}).name || (UU.name = UU.name || aU.name, UU.storeName = UU.storeName || aU.storeName);
+             var EU, cU = this;
+             if (UU.name) {
+               var XU = UU.name === aU.name && cU._dbInfo.db ? hU.resolve(cU._dbInfo.db) : PU(UU).then((function(pU) {
+                 var aU = VU[UU.name],
+                   EU = aU.forages;
+                 aU.db = pU;
+                 for (var cU = 0; cU < EU.length; cU++) EU[cU]._dbInfo.db = pU;
```

#### 68. `bundles/bloxd.io/main.js` (Changed code · before: `L1232-L1254` → after: `L1821-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1821-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1821-L1831) · [Before (L1232-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1232-L1254)

```diff
-               }
- 
-               function FD(DD) {
-                 return DD instanceof this ? DD : kD.resolve(new this(mD), DD)
-               }
- 
-               function jD(DD) {
-                 var ED = new this(mD);
-                 return kD.reject(ED, DD)
-               }
- 
-               function VD(DD) {
-                 var ED = this;
-                 if ("[object Array]" !== Object.prototype.toString.call(DD)) return this.reject(new TypeError("must be an array"));
-                 var aD = DD.length,
-                   cD = !1;
- ... (7 more removed lines; see GitHub link above)
+               }));
+               EU = UU.storeName ? XU.then((function(pU) {
+                 if (pU.objectStoreNames.contains(UU.storeName)) {
+                   var aU = pU.version + 1;
+                   qU(UU);
+                   var EU = VU[UU.name],
+                     cU = EU.forages;
+                   pU.close();
+                   for (var XU = 0; XU < cU.length; XU++) {
+                     var HU = cU[XU];
+                     HU._dbInfo.db = null, HU._dbInfo.version = aU
```

#### 69. `bundles/bloxd.io/main.js` (Changed code · before: `L1256-L1257` → after: `L1833-L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1833-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1833-L1851) · [Before (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1256-L1257)

```diff
-                   ED.resolve(DD).then(nD, (function(DD) {
-                     cD || (cD = !0, kD.reject(sD, DD))
+                   var sU = new hU((function(pU, EU) {
+                     var cU = dU.open(UU.name, aU);
+                     cU.onerror = function(UU) {
+                       cU.result.close(), EU(UU)
+                     }, cU.onupgradeneeded = function() {
+                       cU.result.deleteObjectStore(UU.storeName)
+                     }, cU.onsuccess = function() {
+                       var UU = cU.result;
+                       UU.close(), pU(UU)
+                     }
+                   }));
+                   return sU.then((function(UU) {
+                     EU.db = UU;
+                     for (var pU = 0; pU < cU.length; pU++) {
+                       var aU = cU[pU];
+                       aU._dbInfo.db = UU, lU(aU._dbInfo)
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/main.js` (Changed code · before: `L1260` → after: `L1854-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1854-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1854-L1895) · [Before (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1260)

```diff
-               }
+               })) : XU.then((function(pU) {
+                 qU(UU);
+                 var aU = VU[UU.name],
+                   EU = aU.forages;
+                 pU.close();
+                 for (var cU = 0; cU < EU.length; cU++) EU[cU]._dbInfo.db = null;
+                 var XU = new hU((function(pU, aU) {
+                   var EU = dU.deleteDatabase(UU.name);
+                   EU.onerror = function() {
+                     var UU = EU.result;
+                     UU && UU.close(), aU(EU.error)
+                   }, EU.onblocked = function() {
+                     console.warn('dropInstance blocked for database "' + UU.name + '" until all open connections are closed')
+                   }, EU.onsuccess = function() {
+                     var UU = EU.result;
+                     UU && UU.close(), pU(UU)
+ ... (26 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/main.js` (Changed code · before: `L1262-L1269` → after: `L1897-L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1897-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1897-L1928) · [Before (L1262-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1262-L1269)

```diff
-               function eD(DD) {
-                 var ED = this;
-                 if ("[object Array]" !== Object.prototype.toString.call(DD)) return this.reject(new TypeError("must be an array"));
-                 var aD = DD.length,
-                   cD = !1;
-                 if (!aD) return this.resolve([]);
-                 for (var TD = -1, vD = new this(mD); ++TD < aD;) nD(DD[TD]);
-                 return vD;
+           function gU() {
+             return "function" === typeof openDatabase
+           }
+           var mU = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",
+             wU = "~~local_forage_type~",
+             OU = /^~~local_forage_type~([^~]+)~/,
+             Up = "__lfsc__:",
+             pp = Up.length,
+             ap = "arbf",
+             Ep = "blob",
+             cp = "si08",
+             Xp = "ui08",
+             dp = "uic8",
+             Hp = "si16",
+             sp = "si32",
+             hp = "ur16",
+ ... (16 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/main.js` (Changed code · before: `L1271-L1323` → after: `L1930-L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1930-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1930-L1935) · [Before (L1271-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1271-L1323)

```diff
-                 function nD(DD) {
-                   ED.resolve(DD).then((function(DD) {
-                     cD || (cD = !0, kD.resolve(vD, DD))
-                   }), (function(DD) {
-                     cD || (cD = !0, kD.reject(vD, DD))
-                   }))
-                 }
-               }
-               ED.exports = sD, sD.prototype.catch = function(DD) {
-                 return this.then(null, DD)
-               }, sD.prototype.then = function(DD, ED) {
-                 if ("function" !== typeof DD && this.state === vD || "function" !== typeof ED && this.state === TD) return this;
-                 var aD = new this.constructor(mD);
-                 return this.state !== nD ? uD(aD, this.state === vD ? DD : ED, this.outcome) : this.queue.push(new ID(aD, DD, ED)), aD
-               }, ID.prototype.callFulfilled = function(DD) {
-                 kD.resolve(this.promise, DD)
- ... (37 more removed lines; see GitHub link above)
+           function Vp(UU) {
+             var pU, aU = new Uint8Array(UU),
+               EU = "";
+             for (pU = 0; pU < aU.length; pU += 3) EU += mU[aU[pU] >> 2], EU += mU[(3 & aU[pU]) << 4 | aU[pU + 1] >> 4], EU += mU[(15 & aU[pU + 1]) << 2 | aU[pU + 2] >> 6], EU += mU[63 & aU[pU + 2]];
+             return aU.length % 3 === 2 ? EU = EU.substring(0, EU.length - 1) + "=" : aU.length % 3 === 1 && (EU = EU.substring(0, EU.length - 2) + "=="), EU
+           }
```

#### 73. `bundles/bloxd.io/main.js` (Changed code · before: `L1325-L1327` → after: `L1937-L1953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1937-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1937-L1953) · [Before (L1325-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1325-L1327)

```diff
-               function mD(DD, ED) {
-                 if (!(DD instanceof ED)) throw new TypeError("Cannot call a class as a function")
-               }
+           function bp(UU, pU) {
+             var aU = "";
+             if (UU && (aU = Mp.call(UU)), UU && ("[object ArrayBuffer]" === aU || UU.buffer && "[object ArrayBuffer]" === Mp.call(UU.buffer))) {
+               var EU, cU = Up;
+               UU instanceof ArrayBuffer ? (EU = UU, cU += ap) : (EU = UU.buffer, "[object Int8Array]" === aU ? cU += cp : "[object Uint8Array]" === aU ? cU += Xp : "[object Uint8ClampedArray]" === aU ? cU += dp : "[object Int16Array]" === aU ? cU += Hp : "[object Uint16Array]" == … [truncated]
+             } else if ("[object Blob]" === aU) {
+               var XU = new FileReader;
+               XU.onload = function() {
+                 var aU = wU + UU.type + "~" + Vp(this.result);
+                 pU(Up + Ep + aU)
+               }, XU.readAsArrayBuffer(UU)
+             } else try {
+               pU(JSON.stringify(UU))
+             } catch (dU) {
+               console.error("Couldn't convert value into a JSON string: ", UU), pU(null, dU)
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/main.js` (Changed code · before: `L1329-L1340` → after: `L1955-L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L1955-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L1955-L1998) · [Before (L1329-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1329-L1340)

```diff
-               function kD() {
-                 try {
-                   if ("undefined" !== typeof indexedDB) return indexedDB;
-                   if ("undefined" !== typeof webkitIndexedDB) return webkitIndexedDB;
-                   if ("undefined" !== typeof mozIndexedDB) return mozIndexedDB;
-                   if ("undefined" !== typeof OIndexedDB) return OIndexedDB;
-                   if ("undefined" !== typeof msIndexedDB) return msIndexedDB
-                 } catch (DD) {
-                   return
-                 }
-               }
-               var TD = kD();
+           function Cp(UU) {
+             if (UU.substring(0, pp) !== Up) return JSON.parse(UU);
+             var pU, aU = UU.substring(np),
+               EU = UU.substring(pp, np);
+             if (EU === Ep && OU.test(aU)) {
+               var cU = aU.match(OU);
+               pU = cU[1], aU = aU.substring(cU[0].length)
+             }
+             var XU = Kp(aU);
+             switch (EU) {
+               case ap:
+                 return XU;
+               case Ep:
+                 return sU([XU], {
+                   type: pU
+                 });
+ ... (28 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/main.js` (Changed code · before: `L1342-L1351` → after: `L2000-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2000-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2000-L2002) · [Before (L1342-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1342-L1351)

```diff
-               function vD() {
-                 try {
-                   if (!TD || !TD.open) return !1;
-                   var DD = "undefined" !== typeof openDatabase && /(Safari|iPhone|iPad|iPod)/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) && !/BlackBerry/.test(navigator.platform),
-                     ED = "function" === typeof fetch && -1 !== fetch.toString().indexOf("[native code");
-                   return (!DD || ED) && "undefined" !== typeof indexedDB && "undefined" !== typeof IDBKeyRange
-                 } catch (aD) {
-                   return !1
-                 }
-               }
+           function Tp(UU, pU, aU, EU) {
+             UU.executeSql("CREATE TABLE IF NOT EXISTS " + pU.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], aU, EU)
+           }
```

#### 76. `bundles/bloxd.io/main.js` (Changed code · before: `L1353-L1361` → after: `L2004-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2004-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2004-L2015) · [Before (L1353-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1353-L1361)

```diff
-               function nD(DD, ED) {
-                 DD = DD || [], ED = ED || {};
-                 try {
-                   return new Blob(DD, ED)
-                 } catch (mD) {
-                   if ("TypeError" !== mD.name) throw mD;
-                   for (var aD = new("undefined" !== typeof BlobBuilder ? BlobBuilder : "undefined" !== typeof MSBlobBuilder ? MSBlobBuilder : "undefined" !== typeof MozBlobBuilder ? MozBlobBuilder : WebKitBlobBuilder), cD = 0; cD < DD.length; cD += 1) aD.append(DD[cD]);
-                   return aD.getBlob(ED.type)
-                 }
+           function fp(UU) {
+             var pU = this,
+               aU = {
+                 db: null
+               };
+             if (UU)
+               for (var EU in UU) aU[EU] = "string" !== typeof UU[EU] ? UU[EU].toString() : UU[EU];
+             var cU = new hU((function(UU, EU) {
+               try {
+                 aU.db = openDatabase(aU.name, String(aU.version), aU.description, aU.size)
+               } catch (cU) {
+                 return EU(cU)
```

#### 77. `bundles/bloxd.io/main.js` (Changed code · before: `L1363-L1369` → after: `L2017-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2017-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2017-L2020) · [Before (L1363-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1363-L1369)

```diff
-               "undefined" === typeof Promise && DD(3);
-               var sD = Promise;
- 
-               function ID(DD, ED) {
-                 ED && DD.then((function(DD) {
-                   ED(null, DD)
-                 }), (function(DD) {
+               aU.db.transaction((function(cU) {
+                 Tp(cU, aU, (function() {
+                   pU._dbInfo = aU, UU()
+                 }), (function(UU, pU) {
```

#### 78. `bundles/bloxd.io/main.js` (Changed code · before: `L1372-L1395` → after: `L2023-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2023-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2023-L2026) · [Before (L1372-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1372-L1395)

```diff
-               }
- 
-               function uD(DD, ED, aD) {
-                 "function" === typeof ED && DD.then(ED), "function" === typeof aD && DD.catch(aD)
-               }
- 
-               function yD(DD) {
-                 return "string" !== typeof DD && (console.warn(DD + " used as a key, but it is not a string."), DD = String(DD)), DD
-               }
- 
-               function SD() {
-                 if (arguments.length && "function" === typeof arguments[arguments.length - 1]) return arguments[arguments.length - 1]
-               }
-               var CD = "local-forage-detect-blob-support",
-                 FD = void 0,
-                 jD = {},
- ... (8 more removed lines; see GitHub link above)
+               }), EU)
+             }));
+             return aU.jK = rp, cU
+           }
```

#### 79. `bundles/bloxd.io/main.js` (Changed code · before: `L1397-L1411` → after: `L2028-L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2028-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2028-L2036) · [Before (L1397-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1397-L1411)

```diff
-               function wD(DD) {
-                 return new sD((function(ED) {
-                   var aD = DD.transaction(CD, bD),
-                     cD = nD([""]);
-                   aD.objectStore(CD).put(cD, "key"), aD.onabort = function(DD) {
-                     DD.preventDefault(), DD.stopPropagation(), ED(!1)
-                   }, aD.oncomplete = function() {
-                     var DD = navigator.userAgent.match(/Chrome\/(\d+)/),
-                       aD = navigator.userAgent.match(/Edge\//);
-                     ED(aD || !DD || parseInt(DD[1], 10) >= 43)
-                   }
-                 })).catch((function() {
-                   return !1
-                 }))
-               }
+           function Wp(UU, pU, aU, EU, cU, XU) {
+             UU.executeSql(aU, EU, cU, (function(UU, dU) {
+               dU.code === dU.SYNTAX_ERR ? UU.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [pU.storeName], (function(UU, HU) {
+                 HU.rows.length ? XU(UU, dU) : Tp(UU, pU, (function() {
+                   UU.executeSql(aU, EU, cU, XU)
+                 }), XU)
+               }), XU) : XU(UU, dU)
+             }), XU)
+           }
```

#### 80. `bundles/bloxd.io/main.js` (Changed code · before: `L1413-L1415` → after: `L2038-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2038-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2038-L2050) · [Before (L1413-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1413-L1415)

```diff
-               function MD(DD) {
-                 return "boolean" === typeof FD ? sD.resolve(FD) : wD(DD).then((function(DD) {
-                   return FD = DD
+           function qp(UU, pU) {
+             var aU = this;
+             UU = AU(UU);
+             var EU = new hU((function(pU, EU) {
+               aU.ready().then((function() {
+                 var cU = aU._dbInfo;
+                 cU.db.transaction((function(aU) {
+                   Wp(aU, cU, "SELECT * FROM " + cU.storeName + " WHERE key = ? LIMIT 1", [UU], (function(UU, aU) {
+                     var EU = aU.rows.length ? aU.rows.item(0).value : null;
+                     EU && (EU = cU.jK.deserialize(EU)), pU(EU)
+                   }), (function(UU, pU) {
+                     EU(pU)
+                   }))
```

#### 81. `bundles/bloxd.io/main.js` (Changed code · before: `L1417-L1427` → after: `L2052-L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2052-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2052-L2055) · [Before (L1417-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1417-L1427)

```diff
-               }
- 
-               function AD(DD) {
-                 var ED = jD[DD.name],
-                   aD = {};
-                 aD.promise = new sD((function(DD, ED) {
-                   aD.resolve = DD, aD.reject = ED
-                 })), ED.deferredOperations.push(aD), ED.dbReady ? ED.dbReady = ED.dbReady.then((function() {
-                   return aD.promise
-                 })) : ED.dbReady = aD.promise
-               }
+               })).catch(EU)
+             }));
+             return DU(EU, pU), EU
+           }
```

#### 82. `bundles/bloxd.io/main.js` (Changed code · before: `L1429-L1432` → after: `L2057-L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2057-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2057-L2077) · [Before (L1429-L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1429-L1432)

```diff
-               function PD(DD) {
-                 var ED = jD[DD.name].deferredOperations.pop();
-                 if (ED) return ED.resolve(), ED.promise
-               }
+           function lp(UU, pU) {
+             var aU = this,
+               EU = new hU((function(pU, EU) {
+                 aU.ready().then((function() {
+                   var cU = aU._dbInfo;
+                   cU.db.transaction((function(aU) {
+                     Wp(aU, cU, "SELECT * FROM " + cU.storeName, [], (function(aU, EU) {
+                       for (var XU = EU.rows, dU = XU.length, HU = 0; HU < dU; HU++) {
+                         var sU = XU.item(HU),
+                           hU = sU.value;
+                         if (hU && (hU = cU.jK.deserialize(hU)), void 0 !== (hU = UU(hU, sU.key, HU + 1))) return void pU(hU)
+                       }
+                       pU()
+                     }), (function(UU, pU) {
+                       EU(pU)
+                     }))
+ ... (5 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/main.js` (Changed code · before: `L1434-L1454` → after: `L2079-L2097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2079-L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2079-L2097) · [Before (L1434-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1434-L1454)

```diff
-               function ND(DD, ED) {
-                 var aD = jD[DD.name].deferredOperations.pop();
-                 if (aD) return aD.reject(ED), aD.promise
-               }
- 
-               function GD(DD, ED) {
-                 return new sD((function(aD, cD) {
-                   if (jD[DD.name] = jD[DD.name] || XD(), DD.db) {
-                     if (!ED) return aD(DD.db);
-                     AD(DD), DD.db.close()
-                   }
-                   var mD = [DD.name];
-                   ED && mD.push(DD.version);
-                   var kD = TD.open.apply(TD, mD);
-                   ED && (kD.onupgradeneeded = function(ED) {
-                     var aD = kD.result;
- ... (5 more removed lines; see GitHub link above)
+           function Rp(UU, pU, aU, EU) {
+             var cU = this;
+             UU = AU(UU);
+             var XU = new hU((function(XU, dU) {
+               cU.ready().then((function() {
+                 void 0 === pU && (pU = null);
+                 var HU = pU,
+                   sU = cU._dbInfo;
+                 sU.jK.serialize(pU, (function(pU, hU) {
+                   hU ? dU(hU) : sU.db.transaction((function(aU) {
+                     Wp(aU, sU, "INSERT OR REPLACE INTO " + sU.storeName + " (key, value) VALUES (?, ?)", [UU, pU], (function() {
+                       XU(HU)
+                     }), (function(UU, pU) {
+                       dU(pU)
+                     }))
+                   }), (function(pU) {
+ ... (3 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/main.js` (Changed code · before: `L1456-L1463` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2099) · [Before (L1456-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1456-L1463)

```diff
-                   }), kD.onerror = function(DD) {
-                     DD.preventDefault(), cD(kD.error)
-                   }, kD.onsuccess = function() {
-                     var ED = kD.result;
-                     ED.onversionchange = function(DD) {
-                       DD.target.close()
-                     }, aD(ED), PD(DD)
-                   }
+                   }))
```

#### 85. `bundles/bloxd.io/main.js` (Changed code · before: `L1465` → after: `L2101-L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2101-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2101-L2104) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1465)

```diff
-               }
+               })).catch(dU)
+             }));
+             return DU(XU, aU), XU
+           }
```

#### 86. `bundles/bloxd.io/main.js` (Changed code · before: `L1467-L1469` → after: `L2106-L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2106-L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2106-L2108) · [Before (L1467-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1467-L1469)

```diff
-               function tD(DD) {
-                 return GD(DD, !1)
-               }
+           function Fp(UU, pU, aU) {
+             return Rp.apply(this, [UU, pU, aU, 1])
+           }
```

#### 87. `bundles/bloxd.io/main.js` (Changed code · before: `L1471-L1473` → after: `L2110-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2110-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2110-L2126) · [Before (L1471-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1471-L1473)

```diff
-               function KD(DD) {
-                 return GD(DD, !0)
-               }
+           function Pp(UU, pU) {
+             var aU = this;
+             UU = AU(UU);
+             var EU = new hU((function(pU, EU) {
+               aU.ready().then((function() {
+                 var cU = aU._dbInfo;
+                 cU.db.transaction((function(aU) {
+                   Wp(aU, cU, "DELETE FROM " + cU.storeName + " WHERE key = ?", [UU], (function() {
+                     pU()
+                   }), (function(UU, pU) {
+                     EU(pU)
+                   }))
+                 }))
+               })).catch(EU)
+             }));
+             return DU(EU, pU), EU
+ ... (1 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/main.js` (Changed code · before: `L1475-L1488` → after: `L2128-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2128-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2128-L2143) · [Before (L1475-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1475-L1488)

```diff
-               function HD(DD, ED) {
-                 if (!DD.db) return !0;
-                 var aD = !DD.db.objectStoreNames.contains(DD.storeName),
-                   cD = DD.version < DD.db.version,
-                   mD = DD.version > DD.db.version;
-                 if (cD && (DD.version !== ED && console.warn('The database "' + DD.name + "\" can't be downgraded from version " + DD.db.version + " to version " + DD.version + "."), DD.version = DD.db.version), mD || aD) {
-                   if (aD) {
-                     var kD = DD.db.version + 1;
-                     kD > DD.version && (DD.version = kD)
-                   }
-                   return !0
-                 }
-                 return !1
-               }
+           function Ip(UU) {
+             var pU = this,
+               aU = new hU((function(UU, aU) {
+                 pU.ready().then((function() {
+                   var EU = pU._dbInfo;
+                   EU.db.transaction((function(pU) {
+                     Wp(pU, EU, "DELETE FROM " + EU.storeName, [], (function() {
+                       UU()
+                     }), (function(UU, pU) {
+                       aU(pU)
+                     }))
+                   }))
+                 })).catch(aU)
+               }));
+             return DU(aU, UU), aU
+           }
```

#### 89. `bundles/bloxd.io/main.js` (Changed code · before: `L1490-L1500` → after: `L2145-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2145-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2145-L2209) · [Before (L1490-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1490-L1500)

```diff
-               function QD(DD) {
-                 return new sD((function(ED, aD) {
-                   var cD = new FileReader;
-                   cD.onerror = aD, cD.onloadend = function(aD) {
-                     var cD = btoa(aD.target.result || "");
-                     ED({
-                       __local_forage_encoded_blob: !0,
-                       data: cD,
-                       type: DD.type
-                     })
-                   }, cD.readAsBinaryString(DD)
+           function Zp(UU) {
+             var pU = this,
+               aU = new hU((function(UU, aU) {
+                 pU.ready().then((function() {
+                   var EU = pU._dbInfo;
+                   EU.db.transaction((function(pU) {
+                     Wp(pU, EU, "SELECT COUNT(key) as c FROM " + EU.storeName, [], (function(pU, aU) {
+                       var EU = aU.rows.item(0).c;
+                       UU(EU)
+                     }), (function(UU, pU) {
+                       aU(pU)
+                     }))
+                   }))
+                 })).catch(aU)
+               }));
+             return DU(aU, UU), aU
+ ... (49 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/main.js` (Changed code · before: `L1502` → after: `L2211-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2211-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2211-L2215) · [Before (L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1502)

```diff
-               }
+               }), (function(UU) {
+                 aU(UU)
+               }))
+             }))
+           }
```

#### 91. `bundles/bloxd.io/main.js` (Changed code · before: `L1504-L1508` → after: `L2217-L2265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2217-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2217-L2265) · [Before (L1504-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1504-L1508)

```diff
-               function rD(DD) {
-                 return nD([WD(atob(DD.data))], {
-                   type: DD.type
-                 })
-               }
+           function Yp(UU, pU) {
+             pU = nU.apply(this, arguments);
+             var aU = this.config();
+             (UU = "function" !== typeof UU && UU || {}).name || (UU.name = UU.name || aU.name, UU.storeName = UU.storeName || aU.storeName);
+             var EU, cU = this;
+             return DU(EU = UU.name ? new hU((function(pU) {
+               var EU;
+               EU = UU.name === aU.name ? cU._dbInfo.db : openDatabase(UU.name, "", "", 0), UU.storeName ? pU({
+                 db: EU,
+                 storeNames: [UU.storeName]
+               }) : pU(Bp(EU))
+             })).then((function(UU) {
+               return new hU((function(pU, aU) {
+                 UU.db.transaction((function(EU) {
+                   function cU(UU) {
+                     return new hU((function(pU, aU) {
+ ... (33 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/main.js` (Changed code · before: `L1510-L1512` → after: `L2267-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2267-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2267-L2273) · [Before (L1510-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1510-L1512)

```diff
-               function qD(DD) {
-                 return DD && DD.__local_forage_encoded_blob
-               }
+           function Lp() {
+             try {
+               return "undefined" !== typeof localStorage && "setItem" in localStorage && !!localStorage.setItem
+             } catch (UU) {
+               return !1
+             }
+           }
```

#### 93. `bundles/bloxd.io/main.js` (Changed code · before: `L1514-L1521` → after: `L2275-L2278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2275-L2278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2275-L2278) · [Before (L1514-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1514-L1521)

```diff
-               function BD(DD) {
-                 var ED = this,
-                   aD = ED._initReady().then((function() {
-                     var DD = jD[ED._dbInfo.name];
-                     if (DD && DD.dbReady) return DD.dbReady
-                   }));
-                 return uD(aD, DD, DD), aD
-               }
+           function Gp(UU, pU) {
+             var aU = UU.name + "/";
+             return UU.storeName !== pU.storeName && (aU += UU.storeName + "/"), aU
+           }
```

#### 94. `bundles/bloxd.io/main.js` (Changed code · before: `L1523-L1527` → after: `L2280-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2280-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2280-L2306) · [Before (L1523-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1523-L1527)

```diff
-               function JD(DD) {
-                 AD(DD);
-                 for (var ED = jD[DD.name], aD = ED.forages, cD = 0; cD < aD.length; cD++) {
-                   var mD = aD[cD];
-                   mD._dbInfo.db && (mD._dbInfo.db.close(), mD._dbInfo.db = null)
+           function Sp() {
+             var UU = "_localforage_support_test";
+             try {
+               return localStorage.setItem(UU, !0), localStorage.removeItem(UU), !1
+             } catch (pU) {
+               return !0
+             }
+           }
+ 
+           function ip() {
+             return !Sp() || localStorage.length > 0
+           }
+ 
+           function jp(UU) {
+             var pU = this,
+               aU = {};
+ ... (11 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/main.js` (Changed code · before: `L1529-L1537` → after: `L2308-L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2308-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2308-L2310) · [Before (L1529-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1529-L1537)

```diff
-                 return DD.db = null, tD(DD).then((function(ED) {
-                   return DD.db = ED, HD(DD) ? KD(DD) : ED
-                 })).then((function(cD) {
-                   DD.db = ED.db = cD;
-                   for (var mD = 0; mD < aD.length; mD++) aD[mD]._dbInfo.db = cD
-                 })).catch((function(ED) {
-                   throw ND(DD, ED), ED
-                 }))
-               }
+               }));
+             return DU(aU, UU), aU
+           }
```

#### 96. `bundles/bloxd.io/main.js` (Changed code · before: `L1539-L1540` → after: `L2312-L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2312-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2312-L2340) · [Before (L1539-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1539-L1540)

```diff
-               function RD(DD, ED, aD, cD) {
-                 void 0 === cD && (cD = 1);
+           function Qp(UU, pU) {
+             var aU = this;
+             UU = AU(UU);
+             var EU = aU.ready().then((function() {
+               var pU = aU._dbInfo,
+                 EU = localStorage.getItem(pU.keyPrefix + UU);
+               return EU && (EU = pU.jK.deserialize(EU)), EU
+             }));
+             return DU(EU, pU), EU
+           }
+ 
+           function tp(UU, pU) {
+             var aU = this,
+               EU = aU.ready().then((function() {
+                 for (var pU = aU._dbInfo, EU = pU.keyPrefix, cU = EU.length, XU = localStorage.length, dU = 1, HU = 0; HU < XU; HU++) {
+                   var sU = localStorage.key(HU);
+ ... (13 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/main.js` (Changed code · before: `L1542-L1543` → after: `L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2342) · [Before (L1542-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1542-L1543)

```diff
-                   var mD = DD.db.transaction(DD.storeName, ED);
-                   aD(null, mD)
+                   pU = localStorage.key(UU)
```

#### 98. `bundles/bloxd.io/main.js` (Changed code · before: `L1545-L1552` → after: `L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2344) · [Before (L1545-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1545-L1552)

```diff
-                   if (cD > 0 && (!DD.db || "InvalidStateError" === kD.name || "NotFoundError" === kD.name)) return sD.resolve().then((function() {
-                     if (!DD.db || "NotFoundError" === kD.name && !DD.db.objectStoreNames.contains(DD.storeName) && DD.version <= DD.db.version) return DD.db && (DD.version = DD.db.version + 1), KD(DD)
-                   })).then((function() {
-                     return JD(DD).then((function() {
-                       RD(DD, ED, aD, cD - 1)
-                     }))
-                   })).catch(aD);
-                   aD(kD)
+                   pU = null
```

#### 99. `bundles/bloxd.io/main.js` (Changed code · before: `L1554` → after: `L2346-L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2346-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2346-L2349) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1554)

```diff
-               }
+                 return pU && (pU = pU.substring(EU.keyPrefix.length)), pU
+               }));
+             return DU(EU, pU), EU
+           }
```

#### 100. `bundles/bloxd.io/main.js` (Changed code · before: `L1556-L1561` → after: `L2351-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2351-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2351-L2356) · [Before (L1556-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1556-L1561)

```diff
-               function XD() {
-                 return {
-                   forages: [],
-                   db: null,
-                   dbReady: null,
-                   deferredOperations: []
+           function yp(UU) {
+             var pU = this,
+               aU = pU.ready().then((function() {
+                 for (var UU = pU._dbInfo, aU = localStorage.length, EU = [], cU = 0; cU < aU; cU++) {
+                   var XU = localStorage.key(cU);
+                   0 === XU.indexOf(UU.keyPrefix) && EU.push(XU.substring(UU.keyPrefix.length))
```

#### 101. `bundles/bloxd.io/main.js` (Changed code · before: `L1563` → after: `L2358-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2358-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2358-L2361) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1563)

```diff
-               }
+                 return EU
+               }));
+             return DU(aU, UU), aU
+           }
```

#### 102. `bundles/bloxd.io/main.js` (Changed code · before: `L1565-L1574` → after: `L2363-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2363-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2363-L2368) · [Before (L1565-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1565-L1574)

```diff
-               function oD(DD) {
-                 var ED = this,
-                   aD = {
-                     db: null
-                   };
-                 if (DD)
-                   for (var cD in DD) aD[cD] = DD[cD];
-                 var mD = jD[aD.name];
-                 mD || (mD = XD(), jD[aD.name] = mD), mD.forages.push(ED), ED._initReady || (ED._initReady = ED.ready, ED.ready = BD);
-                 var kD = [];
+           function kp(UU) {
+             var pU = this.keys().then((function(UU) {
+               return UU.length
+             }));
+             return DU(pU, UU), pU
+           }
```

#### 103. `bundles/bloxd.io/main.js` (Changed code · before: `L1576-L1592` → after: `L2370-L2393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2370-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2370-L2393) · [Before (L1576-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1576-L1592)

```diff
-                 function TD() {
-                   return sD.resolve()
-                 }
-                 for (var vD = 0; vD < mD.forages.length; vD++) {
-                   var nD = mD.forages[vD];
-                   nD !== ED && kD.push(nD._initReady().catch(TD))
-                 }
-                 var ID = mD.forages.slice(0);
-                 return sD.all(kD).then((function() {
-                   return aD.db = mD.db, tD(aD)
-                 })).then((function(DD) {
-                   return aD.db = DD, HD(aD, ED._defaultConfig.version) ? KD(aD) : DD
-                 })).then((function(DD) {
-                   aD.db = mD.db = DD, ED._dbInfo = aD;
-                   for (var cD = 0; cD < ID.length; cD++) {
-                     var kD = ID[cD];
- ... (1 more removed lines; see GitHub link above)
+           function op(UU, pU) {
+             var aU = this;
+             UU = AU(UU);
+             var EU = aU.ready().then((function() {
+               var pU = aU._dbInfo;
+               localStorage.removeItem(pU.keyPrefix + UU)
+             }));
+             return DU(EU, pU), EU
+           }
+ 
+           function gp(UU, pU, aU) {
+             var EU = this;
+             UU = AU(UU);
+             var cU = EU.ready().then((function() {
+               void 0 === pU && (pU = null);
+               var aU = pU;
+ ... (8 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/main.js` (Changed code · before: `L1595` → after: `L2396-L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2396-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2396-L2399) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1595)

```diff
-               }
+               }))
+             }));
+             return DU(cU, aU), cU
+           }
```

#### 105. `bundles/bloxd.io/main.js` (Changed code · before: `L1597-L1618` → after: `L2401-L2412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2401-L2412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2401-L2412) · [Before (L1597-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1597-L1618)

```diff
-               function LD(DD, ED) {
-                 var aD = this;
-                 DD = yD(DD);
-                 var cD = new sD((function(ED, cD) {
-                   aD.ready().then((function() {
-                     RD(aD._dbInfo, eD, (function(mD, kD) {
-                       if (mD) return cD(mD);
-                       try {
-                         var TD = kD.objectStore(aD._dbInfo.storeName).get(DD);
-                         TD.onsuccess = function() {
-                           var DD = TD.result;
-                           void 0 === DD && (DD = null), qD(DD) && (DD = rD(DD)), ED(DD)
-                         }, TD.onerror = function() {
-                           cD(TD.error)
-                         }
-                       } catch (vD) {
- ... (6 more removed lines; see GitHub link above)
+           function mp(UU, pU) {
+             if (pU = nU.apply(this, arguments), !(UU = "function" !== typeof UU && UU || {}).name) {
+               var aU = this.config();
+               UU.name = UU.name || aU.name, UU.storeName = UU.storeName || aU.storeName
+             }
+             var EU, cU = this;
+             return EU = UU.name ? new hU((function(pU) {
+               UU.storeName ? pU(Gp(UU, cU._defaultConfig)) : pU(UU.name + "/")
+             })).then((function(UU) {
+               for (var pU = localStorage.length - 1; pU >= 0; pU--) {
+                 var aU = localStorage.key(pU);
+                 0 === aU.indexOf(UU) && localStorage.removeItem(aU)
```

#### 106. `bundles/bloxd.io/main.js` (Changed code · before: `L1620-L1647` → after: `L2414-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2414-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2414-L2436) · [Before (L1620-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1620-L1647)

```diff
- 
-               function xD(DD, ED) {
-                 var aD = this,
-                   cD = new sD((function(ED, cD) {
-                     aD.ready().then((function() {
-                       RD(aD._dbInfo, eD, (function(mD, kD) {
-                         if (mD) return cD(mD);
-                         try {
-                           var TD = kD.objectStore(aD._dbInfo.storeName).openCursor(),
-                             vD = 1;
-                           TD.onsuccess = function() {
-                             var aD = TD.result;
-                             if (aD) {
-                               var cD = aD.value;
-                               qD(cD) && (cD = rD(cD));
-                               var mD = DD(cD, aD.key, vD++);
- ... (12 more removed lines; see GitHub link above)
+             })) : hU.reject("Invalid arguments"), DU(EU, pU), EU
+           }
+           var wp = {
+               _driver: "localStorageWrapper",
+               _initStorage: jp,
+               _support: Lp(),
+               iterate: tp,
+               getItem: Qp,
+               setItem: gp,
+               removeItem: op,
+               clear: ep,
+               length: kp,
+               key: Jp,
+               keys: yp,
+               dropInstance: mp
+             },
+ ... (7 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/main.js` (Changed code · before: `L1650-L1679` → after: `L2462-L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2462-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2462-L2469) · [Before (L1650-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1650-L1679)

```diff
-               function iD(DD, ED, aD) {
-                 var cD = this;
-                 DD = yD(DD);
-                 var mD = new sD((function(aD, mD) {
-                   var kD;
-                   cD.ready().then((function() {
-                     return kD = cD._dbInfo, "[object Blob]" === VD.call(ED) ? MD(kD.db).then((function(DD) {
-                       return DD ? ED : QD(ED)
-                     })) : ED
-                   })).then((function(ED) {
-                     RD(cD._dbInfo, bD, (function(kD, TD) {
-                       if (kD) return mD(kD);
-                       try {
-                         var vD = TD.objectStore(cD._dbInfo.storeName);
-                         null === ED && (ED = void 0);
-                         var nD = vD.put(ED, DD);
- ... (14 more removed lines; see GitHub link above)
+           function ha(UU, pU) {
+             UU[pU] = function() {
+               var aU = arguments;
+               return UU.ready().then((function() {
+                 return UU[pU].apply(UU, aU)
+               }))
+             }
+           }
```

#### 108. `bundles/bloxd.io/main.js` (Changed code · before: `L1681-L1683` → after: `L2471-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2471-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2471-L2498) · [Before (L1681-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1681-L1683)

```diff
-               function zD(DD, ED) {
-                 var aD = this;
-                 DD = yD(DD);
+           function Da() {
+             for (var UU = 1; UU < arguments.length; UU++) {
+               var pU = arguments[UU];
+               if (pU)
+                 for (var aU in pU) pU.hasOwnProperty(aU) && (pa(pU[aU]) ? arguments[0][aU] = pU[aU].slice() : arguments[0][aU] = pU[aU])
+             }
+             return arguments[0]
+           }
+           var va = function() {
+               function UU(pU) {
+                 for (var aU in cU(this, UU), ca)
+                   if (ca.hasOwnProperty(aU)) {
+                     var EU = ca[aU],
+                       XU = EU._driver;
+                     this[aU] = XU, aa[XU] || this.defineDriver(EU)
+                   } this._defaultConfig = Da({}, sa), this._config = Da({}, this._defaultConfig, pU), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch((function() … [truncated]
+ ... (12 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/main.js` (Changed code · before: `L1685-L1699` → after: `L2500-L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2500-L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2500-L2517) · [Before (L1685-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1685-L1699)

```diff
-                   aD.ready().then((function() {
-                     RD(aD._dbInfo, bD, (function(mD, kD) {
-                       if (mD) return cD(mD);
-                       try {
-                         var TD = kD.objectStore(aD._dbInfo.storeName).delete(DD);
-                         kD.oncomplete = function() {
-                           ED()
-                         }, kD.onerror = function() {
-                           cD(TD.error)
-                         }, kD.onabort = function() {
-                           var DD = TD.error ? TD.error : TD.transaction.error;
-                           cD(DD)
-                         }
-                       } catch (vD) {
-                         cD(vD)
+                   try {
+                     var EU = UU._driver,
+                       cU = new Error("Custom driver not compliant; see https://mozilla.github.io/localForage/#definedriver");
+                     if (!UU._driver) return void aU(cU);
+                     for (var XU = Ha.concat("_initStorage"), dU = 0, HU = XU.length; dU < HU; dU++) {
+                       var sU = XU[dU];
+                       if ((!Ua(da, sU) || UU[sU]) && "function" !== typeof UU[sU]) return void aU(cU)
+                     }
+                     var vU = function() {
+                       for (var pU = function(UU) {
+                           return function() {
+                             var pU = new Error("Method " + UU + " is not implemented by the current driver"),
+                               aU = hU.reject(pU);
+                             return DU(aU, arguments[arguments.length - 1]), aU
+                           }
+                         }, aU = 0, EU = da.length; aU < EU; aU++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/main.js` (Changed code · before: `L1701-L1702` → after: `L2519-L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2519-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2519-L2527) · [Before (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1701-L1702)

```diff
-                     }))
-                   })).catch(cD)
+                     };
+                     vU();
+                     var AU = function(aU) {
+                       aa[EU] && console.info("Redefining LocalForage driver: " + EU), aa[EU] = UU, Ea[EU] = aU, pU()
+                     };
+                     "_support" in UU ? UU._support && "function" === typeof UU._support ? UU._support().then(AU, aU) : AU(!!UU._support) : AU(!0)
+                   } catch (nU) {
+                     aU(nU)
+                   }
```

#### 111. `bundles/bloxd.io/main.js` (Changed code · before: `L1705-L1707` → after: `L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2538) · [Before (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1705-L1707)

```diff
-               }
- 
-               function fD(DD) {
+               }, UU.prototype.ready = function(UU) {
```

#### 112. `bundles/bloxd.io/main.js` (Changed code · before: `L1709-L1725` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2540-L2541) · [Before (L1709-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1709-L1725)

```diff
-                   aD = new sD((function(DD, aD) {
-                     ED.ready().then((function() {
-                       RD(ED._dbInfo, bD, (function(cD, mD) {
-                         if (cD) return aD(cD);
-                         try {
-                           var kD = mD.objectStore(ED._dbInfo.storeName).clear();
-                           mD.oncomplete = function() {
-                             DD()
-                           }, mD.onabort = mD.onerror = function() {
-                             var DD = kD.error ? kD.error : kD.transaction.error;
-                             aD(DD)
-                           }
-                         } catch (TD) {
-                           aD(TD)
-                         }
-                       }))
- ... (1 more removed lines; see GitHub link above)
+                   aU = pU._driverSet.then((function() {
+                     return null === pU._ready && (pU._ready = pU._initDriver()), pU._ready
```

#### 113. `bundles/bloxd.io/main.js` (Changed code · before: `L1727-L1728` → after: `L2543-L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2543-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2543-L2547) · [Before (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1727-L1728)

```diff
-                 return ID(aD, DD), aD
-               }
+                 return vU(aU, UU, UU), aU
+               }, UU.prototype.setDriver = function(UU, pU, aU) {
+                 var EU = this;
+                 pa(UU) || (UU = [UU]);
+                 var cU = this._getSupportedDrivers(UU);
```

#### 114. `bundles/bloxd.io/main.js` (Changed code · before: `L1730-L1750` → after: `L2549-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2549-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2549-L2551) · [Before (L1730-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1730-L1750)

```diff
-               function lD(DD) {
-                 var ED = this,
-                   aD = new sD((function(DD, aD) {
-                     ED.ready().then((function() {
-                       RD(ED._dbInfo, eD, (function(cD, mD) {
-                         if (cD) return aD(cD);
-                         try {
-                           var kD = mD.objectStore(ED._dbInfo.storeName).count();
-                           kD.onsuccess = function() {
-                             DD(kD.result)
-                           }, kD.onerror = function() {
-                             aD(kD.error)
-                           }
-                         } catch (TD) {
-                           aD(TD)
-                         }
- ... (5 more removed lines; see GitHub link above)
+                 function XU() {
+                   EU._config.driver = EU.driver()
+                 }
```

#### 115. `bundles/bloxd.io/main.js` (Changed code · before: `L1752-L1775` → after: `L2553-L2555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2553-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2553-L2555) · [Before (L1752-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1752-L1775)

```diff
-               function hD(DD, ED) {
-                 var aD = this,
-                   cD = new sD((function(ED, cD) {
-                     DD < 0 ? ED(null) : aD.ready().then((function() {
-                       RD(aD._dbInfo, eD, (function(mD, kD) {
-                         if (mD) return cD(mD);
-                         try {
-                           var TD = kD.objectStore(aD._dbInfo.storeName),
-                             vD = !1,
-                             nD = TD.openKeyCursor();
-                           nD.onsuccess = function() {
-                             var aD = nD.result;
-                             aD ? 0 === DD || vD ? ED(aD.key) : (vD = !0, aD.advance(DD)) : ED(null)
-                           }, nD.onerror = function() {
-                             cD(nD.error)
-                           }
- ... (8 more removed lines; see GitHub link above)
+                 function dU(UU) {
+                   return EU._extend(UU), XU(), EU._ready = EU._initStorage(EU._config), EU._ready
+                 }
```

#### 116. `bundles/bloxd.io/main.js` (Changed code · before: `L1777-L1799` → after: `L2557-L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2557-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2557-L2559) · [Before (L1777-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1777-L1799)

```diff
-               function YD(DD) {
-                 var ED = this,
-                   aD = new sD((function(DD, aD) {
-                     ED.ready().then((function() {
-                       RD(ED._dbInfo, eD, (function(cD, mD) {
-                         if (cD) return aD(cD);
-                         try {
-                           var kD = mD.objectStore(ED._dbInfo.storeName).openKeyCursor(),
-                             TD = [];
-                           kD.onsuccess = function() {
-                             var ED = kD.result;
-                             ED ? (TD.push(ED.key), ED.continue()) : DD(TD)
-                           }, kD.onerror = function() {
-                             aD(kD.error)
-                           }
-                         } catch (vD) {
- ... (7 more removed lines; see GitHub link above)
+                 function HU(UU) {
+                   return function() {
+                     var pU = 0;
```

#### 117. `bundles/bloxd.io/main.js` (Changed code · before: `L1801-L1821` → after: `L2561-L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2561-L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2561-L2562) · [Before (L1801-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1801-L1821)

```diff
-               function UD(DD, ED) {
-                 ED = SD.apply(this, arguments);
-                 var aD = this.config();
-                 (DD = "function" !== typeof DD && DD || {}).name || (DD.name = DD.name || aD.name, DD.storeName = DD.storeName || aD.storeName);
-                 var cD, mD = this;
-                 if (DD.name) {
-                   var kD = DD.name === aD.name && mD._dbInfo.db ? sD.resolve(mD._dbInfo.db) : tD(DD).then((function(ED) {
-                     var aD = jD[DD.name],
-                       cD = aD.forages;
-                     aD.db = ED;
-                     for (var mD = 0; mD < cD.length; mD++) cD[mD]._dbInfo.db = ED;
-                     return ED
-                   }));
-                   cD = DD.storeName ? kD.then((function(ED) {
-                     if (ED.objectStoreNames.contains(DD.storeName)) {
-                       var aD = ED.version + 1;
- ... (5 more removed lines; see GitHub link above)
+                     function aU() {
+                       for (; pU < UU.length;) {
```

#### 118. `bundles/bloxd.io/main.js` (Changed code · before: `L1823` → after: `L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2564) · [Before (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1823)

```diff
-                         vD._dbInfo.db = null, vD._dbInfo.version = aD
+                         return pU++, EU._dbInfo = null, EU._ready = null, EU.getDriver(cU).then(dU).catch(aU)
```

#### 119. `bundles/bloxd.io/main.js` (Changed code · before: `L1825-L1844` → after: `L2566-L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2566-L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2566-L2568) · [Before (L1825-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1825-L1844)

```diff
-                       var nD = new sD((function(ED, cD) {
-                         var mD = TD.open(DD.name, aD);
-                         mD.onerror = function(DD) {
-                           mD.result.close(), cD(DD)
-                         }, mD.onupgradeneeded = function() {
-                           mD.result.deleteObjectStore(DD.storeName)
-                         }, mD.onsuccess = function() {
-                           var DD = mD.result;
-                           DD.close(), ED(DD)
-                         }
-                       }));
-                       return nD.then((function(DD) {
-                         cD.db = DD;
-                         for (var ED = 0; ED < mD.length; ED++) {
-                           var aD = mD[ED];
-                           aD._dbInfo.db = DD, PD(aD._dbInfo)
- ... (4 more removed lines; see GitHub link above)
+                       XU();
+                       var HU = new Error("No available storage method found.");
+                       return EU._driverSet = hU.reject(HU), EU._driverSet
```

#### 120. `bundles/bloxd.io/main.js` (Changed code · before: `L1846-L1869` → after: `L2570-L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2570-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2570-L2579) · [Before (L1846-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1846-L1869)

```diff
-                   })) : kD.then((function(ED) {
-                     AD(DD);
-                     var aD = jD[DD.name],
-                       cD = aD.forages;
-                     ED.close();
-                     for (var mD = 0; mD < cD.length; mD++) cD[mD]._dbInfo.db = null;
-                     var kD = new sD((function(ED, aD) {
-                       var cD = TD.deleteDatabase(DD.name);
-                       cD.onerror = function() {
-                         var DD = cD.result;
-                         DD && DD.close(), aD(cD.error)
-                       }, cD.onblocked = function() {
-                         console.warn('dropInstance blocked for database "' + DD.name + '" until all open connections are closed')
-                       }, cD.onsuccess = function() {
-                         var DD = cD.result;
-                         DD && DD.close(), ED(DD)
- ... (8 more removed lines; see GitHub link above)
+                     return aU()
+                   }
+                 }
+                 var sU = null !== this._driverSet ? this._driverSet.catch((function() {
+                   return hU.resolve()
+                 })) : hU.resolve();
+                 return this._driverSet = sU.then((function() {
+                   var UU = cU[0];
+                   return EU._dbInfo = null, EU._ready = null, EU.getDriver(UU).then((function(UU) {
+                     EU._driver = UU._driver, XU(), EU._wrapLibraryMethodsWithReady(), EU._initDriver = HU(cU)
```

#### 121. `bundles/bloxd.io/main.js` (Changed code · before: `L1871-L1918` → after: `L2581-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2581-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2581-L2594) · [Before (L1871-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1871-L1918)

```diff
-                 } else cD = sD.reject("Invalid arguments");
-                 return ID(cD, ED), cD
-               }
-               var pD = {
-                 _driver: "asyncStorage",
-                 _initStorage: oD,
-                 _support: vD(),
-                 iterate: xD,
-                 getItem: LD,
-                 setItem: iD,
-                 removeItem: zD,
-                 clear: fD,
-                 length: lD,
-                 key: hD,
-                 keys: YD,
-                 dropInstance: UD
- ... (32 more removed lines; see GitHub link above)
+                 })).catch((function() {
+                   XU();
+                   var UU = new Error("No available storage method found.");
+                   return EU._driverSet = hU.reject(UU), EU._driverSet
+                 })), vU(this._driverSet, pU, aU), this._driverSet
+               }, UU.prototype.supports = function(UU) {
+                 return !!Ea[UU]
+               }, UU.prototype._extend = function(UU) {
+                 Da(this, UU)
+               }, UU.prototype._getSupportedDrivers = function(UU) {
+                 for (var pU = [], aU = 0, EU = UU.length; aU < EU; aU++) {
+                   var cU = UU[aU];
+                   this.supports(cU) && pU.push(cU)
+                 }
```

#### 122. `bundles/bloxd.io/main.js` (Changed code · before: `L1920` → after: `L2596-L2631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2596-L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2596-L2631) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1920)

```diff
-               }
+               }, UU.prototype._wrapLibraryMethodsWithReady = function() {
+                 for (var UU = 0, pU = Ha.length; UU < pU; UU++) ha(this, Ha[UU])
+               }, UU.prototype.createInstance = function(pU) {
+                 return new UU(pU)
+               }, UU
+             }(),
+             Aa = new va;
+           pU.exports = Aa
+         }, {
+           3: 3
+         }]
+       }, {}, [4])(4)
+     }, , , , , , , (UU, pU, aU) => {
+       var EU, cU;
+       ! function(XU) {
+         if (void 0 === (cU = "function" === typeof(EU = XU) ? EU.call(pU, aU, pU, UU) : EU) || (UU.exports = cU), UU.exports = XU(), !!0) {
+ ... (20 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/main.js` (Changed code · before: `L1922-L1927` → after: `L2633-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2633-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2633-L2647) · [Before (L1922-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1922-L1927)

```diff
-               function jE(DD) {
-                 var ED, aD = new Uint8Array(DD),
-                   cD = "";
-                 for (ED = 0; ED < aD.length; ED += 3) cD += ZD[aD[ED] >> 2], cD += ZD[(3 & aD[ED]) << 4 | aD[ED + 1] >> 4], cD += ZD[(15 & aD[ED + 1]) << 2 | aD[ED + 2] >> 6], cD += ZD[63 & aD[ED + 2]];
-                 return aD.length % 3 === 2 ? cD = cD.substring(0, cD.length - 1) + "=" : aD.length % 3 === 1 && (cD = cD.substring(0, cD.length - 2) + "=="), cD
-               }
+           function XU(pU, aU, XU) {
+             if ("undefined" !== typeof document) {
+               "number" === typeof(XU = UU({
+                 path: "/"
+               }, cU.defaults, XU)).expires && (XU.expires = new Date(1 * new Date + 864e5 * XU.expires)), XU.expires = XU.expires ? XU.expires.toUTCString() : "";
+               try {
+                 var dU = JSON.stringify(aU);
+                 /^[\{\[]/.test(dU) && (aU = dU)
+               } catch (hU) {}
+               aU = EU.write ? EU.write(aU, pU) : encodeURIComponent(String(aU)).replace(/%(23|24|26|2B|3A|3C|3E|3D|2F|3F|40|5B|5D|5E|60|7B|7D|7C)/g, decodeURIComponent), pU = encodeURIComponent(String(pU)).replace(/%(23|24|26|2B|5E|60|7C)/g, decodeURIComponent).replace(/[\(\)]/g, … [truncated]
+               var HU = "";
+               for (var sU in XU) XU[sU] && (HU += "; " + sU, !0 !== XU[sU] && (HU += "=" + XU[sU].split(";")[0]));
+               return document.cookie = pU + "=" + aU + HU
+             }
+           }
```

#### 124. `bundles/bloxd.io/main.js` (Changed code · before: `L1929-L1944` → after: `L2649-L2661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2649-L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2649-L2661) · [Before (L1929-L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1929-L1944)

```diff
-               function VE(DD, ED) {
-                 var aD = "";
-                 if (DD && (aD = CE.call(DD)), DD && ("[object ArrayBuffer]" === aD || DD.buffer && "[object ArrayBuffer]" === CE.call(DD.buffer))) {
-                   var cD, mD = DE;
-                   DD instanceof ArrayBuffer ? (cD = DD, mD += aE) : (cD = DD.buffer, "[object Int8Array]" === aD ? mD += mE : "[object Uint8Array]" === aD ? mD += kE : "[object Uint8ClampedArray]" === aD ? mD += TE : "[object Int16Array]" === aD ? mD += vE : "[object Uint16Array] … [truncated]
-                 } else if ("[object Blob]" === aD) {
-                   var kD = new FileReader;
-                   kD.onload = function() {
-                     var aD = OD + DD.type + "~" + jE(this.result);
-                     ED(DE + cE + aD)
-                   }, kD.readAsArrayBuffer(DD)
-                 } else try {
-                   ED(JSON.stringify(DD))
-                 } catch (TD) {
-                   console.error("Couldn't convert value into a JSON string: ", DD), ED(null, TD)
-                 }
+           function dU(UU, aU) {
+             if ("undefined" !== typeof document) {
+               for (var cU = {}, XU = document.cookie ? document.cookie.split("; ") : [], dU = 0; dU < XU.length; dU++) {
+                 var HU = XU[dU].split("="),
+                   sU = HU.slice(1).join("=");
+                 aU || '"' !== sU.charAt(0) || (sU = sU.slice(1, -1));
+                 try {
+                   var hU = pU(HU[0]);
+                   if (sU = (EU.read || EU)(sU, hU) || pU(sU), aU) try {
+                     sU = JSON.parse(sU)
+                   } catch (DU) {}
+                   if (cU[hU] = sU, UU === hU) break
+                 } catch (DU) {}
```

#### 125. `bundles/bloxd.io/main.js` (Changed code · before: `L1946-L1982` → after: `L2663-L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R2663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L2663-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L2663-L3470) · [Before (L1946-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1946-L1982)

```diff
- 
-               function eE(DD) {
-                 if (DD.substring(0, EE) !== DE) return JSON.parse(DD);
-                 var ED, aD = DD.substring(SE),
-                   cD = DD.substring(EE, SE);
-                 if (cD === cE && dD.test(aD)) {
-                   var mD = aD.match(dD);
-                   ED = mD[1], aD = aD.substring(mD[0].length)
-                 }
-                 var kD = FE(aD);
-                 switch (cD) {
-                   case aE:
-                     return kD;
-                   case cE:
-                     return nD([kD], {
-                       type: ED
- ... (21 more removed lines; see GitHub link above)
+               return UU ? cU[UU] : cU
+             }
+           }
+           return cU.set = XU, cU.get = function(UU) {
+             return dU(UU, !1)
+           }, cU.getJSON = function(UU) {
+             return dU(UU, !0)
+           }, cU.remove = function(pU, aU) {
+             XU(pU, "", UU(aU, {
+               expires: -1
+             }))
+           }, cU.defaults = {}, cU.withConverter = aU, cU
+         }((function() {}))
+       }))
+     }, , , , (UU, pU, aU) => {
+       aU.d(pU, {
+ ... (792 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/main.js` (Changed code · before: `L1985-L1993` → after: `L3478-L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3478-L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L3478-L3483) · [Before (L1985-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1985-L1993)

```diff
-               var bE = {
-                 serialize: VE,
-                 deserialize: eE,
-                 stringToBuffer: FE,
-                 bufferToString: jE
-               };
- 
-               function WE(DD, ED, aD, cD) {
-                 DD.executeSql("CREATE TABLE IF NOT EXISTS " + ED.storeName + " (id INTEGER PRIMARY KEY, key unique, value)", [], aD, cD)
+               Reflect.construct(UU, [], pU)
+             } else {
+               try {
+                 pU.call()
+               } catch (sU) {
+                 EU = sU
```

#### 127. `bundles/bloxd.io/main.js` (Changed code · before: `L1995-L2017` → after: `L3485-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3485-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L3485-L3504) · [Before (L1995-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L1995-L2017)

```diff
- 
-               function wE(DD) {
-                 var ED = this,
-                   aD = {
-                     db: null
-                   };
-                 if (DD)
-                   for (var cD in DD) aD[cD] = "string" !== typeof DD[cD] ? DD[cD].toString() : DD[cD];
-                 var mD = new sD((function(DD, cD) {
-                   try {
-                     aD.db = openDatabase(aD.name, String(aD.version), aD.description, aD.size)
-                   } catch (mD) {
-                     return cD(mD)
-                   }
-                   aD.db.transaction((function(mD) {
-                     WE(mD, aD, (function() {
- ... (7 more removed lines; see GitHub link above)
+               UU.call(pU.prototype)
+             }
+           else {
+             try {
+               throw Error()
+             } catch (sU) {
+               EU = sU
+             }
+             UU()
+           }
+         } catch (sU) {
+           if (sU && EU && "string" === typeof sU.stack) {
+             for (var cU = sU.stack.split("\n"), XU = EU.stack.split("\n"), dU = cU.length - 1, HU = XU.length - 1; 1 <= dU && 0 <= HU && cU[dU] !== XU[HU];) HU--;
+             for (; 1 <= dU && 0 <= HU; dU--, HU--)
+               if (cU[dU] !== XU[HU]) {
+                 if (1 !== dU || 1 !== HU)
+ ... (4 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/main.js` (Changed code · before: `L2019-L2027` → after: `L3506-L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L3506-L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L3506-L4085) · [Before (L2019-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2019-L2027)

```diff
- 
-               function ME(DD, ED, aD, cD, mD, kD) {
-                 DD.executeSql(aD, cD, mD, (function(DD, TD) {
-                   TD.code === TD.SYNTAX_ERR ? DD.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name = ?", [ED.storeName], (function(DD, vD) {
-                     vD.rows.length ? kD(DD, TD) : WE(DD, ED, (function() {
-                       DD.executeSql(aD, cD, mD, kD)
-                     }), kD)
-                   }), kD) : kD(DD, TD)
-                 }), kD)
+           }
+         } finally {
+           oU = !1, Error.prepareStackTrace = aU
+         }
+         return (UU = UU ? UU.displayName || UU.name : "") ? kU(UU) : ""
+       }
+ 
+       function mU(UU) {
+         switch (UU.tag) {
+           case 5:
+             return kU(UU.type);
+           case 16:
+             return kU("Lazy");
+           case 13:
+             return kU("Suspense");
+           case 19:
+ ... (564 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/main.js` (Changed code · before: `L2029-L2046` → after: `L4087-L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4087-L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L4087-L4089) · [Before (L2029-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2029-L2046)

```diff
- 
-               function AE(DD, ED) {
-                 var aD = this;
-                 DD = yD(DD);
-                 var cD = new sD((function(ED, cD) {
-                   aD.ready().then((function() {
-                     var mD = aD._dbInfo;
-                     mD.db.transaction((function(aD) {
-                       ME(aD, mD, "SELECT * FROM " + mD.storeName + " WHERE key = ? LIMIT 1", [DD], (function(DD, aD) {
-                         var cD = aD.rows.length ? aD.rows.item(0).value : null;
-                         cD && (cD = mD.jV.deserialize(cD)), ED(cD)
-                       }), (function(DD, ED) {
-                         cD(ED)
-                       }))
-                     }))
-                   })).catch(cD)
- ... (2 more removed lines; see GitHub link above)
+               if (sU === EU) {
+                 HU = !0, EU = cU, aU = XU;
+                 break
```

#### 130. `bundles/bloxd.io/main.js` (Changed code · before: `L2048-L2068` → after: `L4091-L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4091-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L4091-L4103) · [Before (L2048-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2048-L2068)

```diff
- 
-               function PE(DD, ED) {
-                 var aD = this,
-                   cD = new sD((function(ED, cD) {
-                     aD.ready().then((function() {
-                       var mD = aD._dbInfo;
-                       mD.db.transaction((function(aD) {
-                         ME(aD, mD, "SELECT * FROM " + mD.storeName, [], (function(aD, cD) {
-                           for (var kD = cD.rows, TD = kD.length, vD = 0; vD < TD; vD++) {
-                             var nD = kD.item(vD),
-                               sD = nD.value;
-                             if (sD && (sD = mD.jV.deserialize(sD)), void 0 !== (sD = DD(sD, nD.key, vD + 1))) return void ED(sD)
-                           }
-                           ED()
-                         }), (function(DD, ED) {
-                           cD(ED)
- ... (5 more removed lines; see GitHub link above)
+               sU = sU.sibling
+             }
+             if (!HU) {
+               for (sU = XU.child; sU;) {
+                 if (sU === aU) {
+                   HU = !0, aU = XU, EU = cU;
+                   break
+                 }
+                 if (sU === EU) {
+                   HU = !0, EU = XU, aU = cU;
+                   break
+                 }
+                 sU = sU.sibling
```

#### 131. `bundles/bloxd.io/main.js` (Changed code · before: `L2071-L2135` → after: `L4253-L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4253-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L4253-L4255) · [Before (L2071-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2071-L2135)

```diff
-               function NE(DD, ED, aD, cD) {
-                 var mD = this;
-                 DD = yD(DD);
-                 var kD = new sD((function(kD, TD) {
-                   mD.ready().then((function() {
-                     void 0 === ED && (ED = null);
-                     var vD = ED,
-                       nD = mD._dbInfo;
-                     nD.jV.serialize(ED, (function(ED, sD) {
-                       sD ? TD(sD) : nD.db.transaction((function(aD) {
-                         ME(aD, nD, "INSERT OR REPLACE INTO " + nD.storeName + " (key, value) VALUES (?, ?)", [DD, ED], (function() {
-                           kD(vD)
-                         }), (function(DD, ED) {
-                           TD(ED)
-                         }))
-                       }), (function(ED) {
- ... (49 more removed lines; see GitHub link above)
+       function Na(UU, pU) {
+         UU.blockedOn === pU && (UU.blockedOn = null, Ca || (Ca = !0, XU.unstable_scheduleCallback(XU.unstable_NormalPriority, Ya)))
+       }
```

#### 132. `bundles/bloxd.io/main.js` (Changed code · before: `L2137-L2152` → after: `L4257-L4458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4257-L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L4257-L4458) · [Before (L2137-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2137-L2152)

```diff
-               function HE(DD) {
-                 var ED = this,
-                   aD = new sD((function(DD, aD) {
-                     ED.ready().then((function() {
-                       var cD = ED._dbInfo;
-                       cD.db.transaction((function(ED) {
-                         ME(ED, cD, "SELECT COUNT(key) as c FROM " + cD.storeName, [], (function(ED, aD) {
-                           var cD = aD.rows.item(0).c;
-                           DD(cD)
-                         }), (function(DD, ED) {
-                           aD(ED)
-                         }))
-                       }))
-                     })).catch(aD)
-                   }));
-                 return ID(aD, DD), aD
+       function La(UU) {
+         function pU(pU) {
+           return Na(pU, UU)
+         }
+         if (0 < ra.length) {
+           Na(ra[0], UU);
+           for (var aU = 1; aU < ra.length; aU++) {
+             var EU = ra[aU];
+             EU.blockedOn === UU && (EU.blockedOn = null)
+           }
+         }
+         for (null !== Ta && Na(Ta, UU), null !== fa && Na(fa, UU), null !== Wa && Na(Wa, UU), qa.forEach(pU), la.forEach(pU), aU = 0; aU < Ra.length; aU++)(EU = Ra[aU]).blockedOn === UU && (EU.blockedOn = null);
+         for (; 0 < Ra.length && null === (aU = Ra[0]).blockedOn;) za(aU), null === aU.blockedOn && Ra.shift()
+       }
+ 
+       function Ga(UU, pU) {
+ ... (186 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/main.js` (Changed code · before: `L2155-L2170` → after: `L4465-L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4465-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L4465-L4909) · [Before (L2155-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2155-L2170)

```diff
-               function QE(DD, ED) {
-                 var aD = this,
-                   cD = new sD((function(ED, cD) {
-                     aD.ready().then((function() {
-                       var mD = aD._dbInfo;
-                       mD.db.transaction((function(aD) {
-                         ME(aD, mD, "SELECT key FROM " + mD.storeName + " WHERE id = ? LIMIT 1", [DD + 1], (function(DD, aD) {
-                           var cD = aD.rows.length ? aD.rows.item(0).key : null;
-                           ED(cD)
-                         }), (function(DD, ED) {
-                           cD(ED)
-                         }))
-                       }))
-                     })).catch(cD)
-                   }));
-                 return ID(cD, ED), cD
+       function bE(UU, pU, aU, EU) {
+         var cU = Yp(EU);
+         if (null !== (cU = FX(cU))) {
+           var XU = sa(cU);
+           if (null === XU) cU = null;
+           else {
+             var dU = XU.tag;
+             if (13 === dU) {
+               if (null !== (cU = ha(XU))) return cU;
+               cU = null
+             } else if (3 === dU) {
+               if (XU.stateNode.hydrate) return 3 === XU.tag ? XU.stateNode.containerInfo : null;
+               cU = null
+             } else XU !== cU && (cU = null)
+           }
+         }
+ ... (429 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/main.js` (Changed code · before: `L2173-L2189` → after: `L4919-L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4919-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L4919-L4921) · [Before (L2173-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2173-L2189)

```diff
-               function rE(DD) {
-                 var ED = this,
-                   aD = new sD((function(DD, aD) {
-                     ED.ready().then((function() {
-                       var cD = ED._dbInfo;
-                       cD.db.transaction((function(ED) {
-                         ME(ED, cD, "SELECT key FROM " + cD.storeName, [], (function(ED, aD) {
-                           for (var cD = [], mD = 0; mD < aD.rows.length; mD++) cD.push(aD.rows.item(mD).key);
-                           DD(cD)
-                         }), (function(DD, ED) {
-                           aD(ED)
-                         }))
-                       }))
-                     })).catch(aD)
-                   }));
-                 return ID(aD, DD), aD
- ... (1 more removed lines; see GitHub link above)
+       function Lc(UU, pU) {
+         return !(!UU || !pU) && (UU === pU || (!UU || 3 !== UU.nodeType) && (pU && 3 === pU.nodeType ? Lc(UU, pU.parentNode) : "contains" in UU ? UU.contains(pU) : !!UU.compareDocumentPosition && !!(16 & UU.compareDocumentPosition(pU))))
+       }
```

#### 135. `bundles/bloxd.io/main.js` (Changed code · before: `L2191-L2206` → after: `L4923-L5054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L4923-L5054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L4923-L5054) · [Before (L2191-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2191-L2206)

```diff
-               function qE(DD) {
-                 return new sD((function(ED, aD) {
-                   DD.transaction((function(cD) {
-                     cD.executeSql("SELECT name FROM sqlite_master WHERE type='table' AND name <> '__WebKitDatabaseInfoTable__'", [], (function(aD, cD) {
-                       for (var mD = [], kD = 0; kD < cD.rows.length; kD++) mD.push(cD.rows.item(kD).name);
-                       ED({
-                         db: DD,
-                         storeNames: mD
-                       })
-                     }), (function(DD, ED) {
-                       aD(ED)
-                     }))
-                   }), (function(DD) {
-                     aD(DD)
-                   }))
-                 }))
+       function Gc() {
+         for (var UU = window, pU = cp(); pU instanceof UU.HTMLIFrameElement;) {
+           try {
+             var aU = "string" === typeof pU.contentWindow.location.href
+           } catch (EU) {
+             aU = !1
+           }
+           if (!aU) break;
+           pU = cp((UU = pU.contentWindow).document)
+         }
+         return pU
+       }
+ 
+       function Sc(UU) {
+         var pU = UU && UU.nodeName && UU.nodeName.toLowerCase();
+         return pU && ("input" === pU && ("text" === UU.type || "search" === UU.type || "tel" === UU.type || "url" === UU.type || "password" === UU.type) || "textarea" === pU || "true" === UU.contentEditable)
+ ... (116 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/main.js` (Changed code · before: `L2208-L2242` → after: `L5056-L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5056-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5056-L5060) · [Before (L2208-L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2208-L2242)

```diff
- 
-               function BE(DD, ED) {
-                 ED = SD.apply(this, arguments);
-                 var aD = this.config();
-                 (DD = "function" !== typeof DD && DD || {}).name || (DD.name = DD.name || aD.name, DD.storeName = DD.storeName || aD.storeName);
-                 var cD, mD = this;
-                 return ID(cD = DD.name ? new sD((function(ED) {
-                   var cD;
-                   cD = DD.name === aD.name ? mD._dbInfo.db : openDatabase(DD.name, "", "", 0), DD.storeName ? ED({
-                     db: cD,
-                     storeNames: [DD.storeName]
-                   }) : ED(qE(cD))
-                 })).then((function(DD) {
-                   return new sD((function(ED, aD) {
-                     DD.db.transaction((function(cD) {
-                       function mD(DD) {
- ... (19 more removed lines; see GitHub link above)
+             for (; null !== HU;) {
+               if (null === (dU = FX(HU))) return;
+               if (5 === (sU = dU.tag) || 6 === sU) {
+                 EU = XU = dU;
+                 continue UU
```

#### 137. `bundles/bloxd.io/main.js` (Changed code · before: `L2244-L2264` → after: `L5062-L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5062-L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5062-L5148) · [Before (L2244-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2244-L2264)

```diff
-               var JE = {
-                 _driver: "webSQLStorage",
-                 _initStorage: wE,
-                 _support: gD(),
-                 iterate: PE,
-                 getItem: AE,
-                 setItem: GE,
-                 removeItem: tE,
-                 clear: KE,
-                 length: HE,
-                 key: QE,
-                 keys: rE,
-                 dropInstance: BE
-               };
- 
-               function RE() {
- ... (5 more removed lines; see GitHub link above)
+               HU = HU.parentNode
+             }
+           }
+           EU = EU.return
+         }
+         gp((function() {
+           var EU = XU,
+             cU = Yp(aU),
+             dU = [];
+           UU: {
+             var HU = ka.get(UU);
+             if (void 0 !== HU) {
+               var sU = xE,
+                 hU = UU;
+               switch (UU) {
+                 case "keypress":
+ ... (71 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/main.js` (Changed code · before: `L2266-L2269` → after: `L5150-L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5150-L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5150-L5157) · [Before (L2266-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2266-L2269)

```diff
- 
-               function XE(DD, ED) {
-                 var aD = DD.name + "/";
-                 return DD.storeName !== ED.storeName && (aD += DD.storeName + "/"), aD
+               var DU = 0 !== (4 & pU),
+                 vU = !DU && "scroll" === UU,
+                 AU = DU ? null !== HU ? HU + "Capture" : null : HU;
+               DU = [];
+               for (var nU, MU = EU; null !== MU;) {
+                 var KU = (nU = MU).stateNode;
+                 if (5 === nU.tag && null !== KU && (nU = KU, null !== AU && (null != (KU = mp(MU, AU)) && DU.push(XX(MU, KU, nU)))), vU) break;
+                 MU = MU.return
```

#### 139. `bundles/bloxd.io/main.js` (Changed code · before: `L2271-L2277` → after: `L5159-L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5159-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5159-L5176) · [Before (L2271-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2271-L2277)

```diff
- 
-               function oE() {
-                 var DD = "_localforage_support_test";
-                 try {
-                   return localStorage.setItem(DD, !0), localStorage.removeItem(DD), !1
-                 } catch (ED) {
-                   return !0
+               0 < DU.length && (HU = new sU(HU, hU, null, aU, cU), dU.push({
+                 event: HU,
+                 listeners: DU
+               }))
+             }
+           }
+           if (0 === (7 & pU)) {
+             if (sU = "mouseout" === UU || "pointerout" === UU, (!(HU = "mouseover" === UU || "pointerover" === UU) || 0 !== (16 & pU) || !(hU = aU.relatedTarget || aU.fromElement) || !FX(hU) && !hU[lX]) && (sU || HU) && (HU = cU.window === cU ? cU : (HU = cU.ownerDocument) ? HU.d … [truncated]
+               if (DU = YE, KU = "onMouseLeave", AU = "onMouseEnter", MU = "mouse", "pointerout" !== UU && "pointerover" !== UU || (DU = gE, KU = "onPointerLeave", AU = "onPointerEnter", MU = "pointer"), vU = null == sU ? HU : IX(sU), nU = null == hU ? HU : IX(hU), (HU = new DU(KU … [truncated]
+                 for (AU = hU, MU = 0, nU = DU = sU; nU; nU = HX(nU)) MU++;
+                 for (nU = 0, KU = AU; KU; KU = HX(KU)) nU++;
+                 for (; 0 < MU - nU;) DU = HX(DU),
+                 MU--;
+                 for (; 0 < nU - MU;) AU = HX(AU),
+                 nU--;
+                 for (; MU--;) {
+ ... (2 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/main.js` (Changed code · before: `L2280-L2282` → after: `L5180-L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5180-L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5180-L5188) · [Before (L2280-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2280-L2282)

```diff
- 
-               function LE() {
-                 return !oE() || localStorage.length > 0
+               else DU = null;
+               null !== sU && sX(dU, HU, sU, DU, !1), null !== hU && null !== vU && sX(dU, vU, hU, DU, !0)
+             }
+             if ("select" === (sU = (HU = EU ? IX(EU) : window).nodeName && HU.nodeName.toLowerCase()) || "input" === sU && "file" === HU.type) var VU = Tc;
+             else if (Mc(HU))
+               if (fc) VU = xc;
+               else {
+                 VU = Ic;
+                 var bU = Pc
```

#### 141. `bundles/bloxd.io/main.js` (Changed code · before: `L2284-L2290` → after: `L5190-L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5190-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5190-L5223) · [Before (L2284-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2284-L2290)

```diff
- 
-               function xE(DD) {
-                 var ED = this,
-                   aD = {};
-                 if (DD)
-                   for (var cD in DD) aD[cD] = DD[cD];
-                 return aD.keyPrefix = XE(DD, ED._defaultConfig), LE() ? (ED._dbInfo = aD, aD.jV = bE, sD.resolve()) : sD.reject()
+             else(sU = HU.nodeName) && "input" === sU.toLowerCase() && ("checkbox" === HU.type || "radio" === HU.type) && (VU = Zc);
+             switch (VU && (VU = VU(UU, EU)) ? Kc(dU, VU, aU, cU) : (bU && bU(UU, HU, EU), "focusout" === UU && (bU = HU._wrapperState) && bU.controlled && "number" === HU.type && Dp(HU, "number", HU.value)), bU = EU ? IX(EU) : window, UU) {
+               case "focusin":
+                 (Mc(bU) || "true" === bU.contentEditable) && (jc = bU, ec = EU, Qc = null);
+                 break;
+               case "focusout":
+                 Qc = ec = jc = null;
+                 break;
+               case "mousedown":
+                 tc = !0;
+                 break;
+               case "contextmenu":
+               case "mouseup":
+               case "dragend":
+                 tc = !1, Jc(dU, aU, cU);
+                 break;
+ ... (18 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/main.js` (Changed code · before: `L2292-L2301` → after: `L5225-L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5225-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5225-L5349) · [Before (L2292-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2292-L2301)

```diff
- 
-               function iE(DD) {
-                 var ED = this,
-                   aD = ED.ready().then((function() {
-                     for (var DD = ED._dbInfo.keyPrefix, aD = localStorage.length - 1; aD >= 0; aD--) {
-                       var cD = localStorage.key(aD);
-                       0 === cD.indexOf(DD) && localStorage.removeItem(cD)
-                     }
-                   }));
-                 return ID(aD, DD), aD
+               rU = void 0
+             }
+             else Dc ? sc(UU, aU) && (rU = "onCompositionEnd") : "keydown" === UU && 229 === aU.keyCode && (rU = "onCompositionStart");
+             rU && (Xc && "ko" !== aU.locale && (Dc || "onCompositionStart" !== rU ? "onCompositionEnd" === rU && Dc && (CU = fE()) : (rE = "value" in (CE = cU) ? CE.value : CE.textContent, Dc = !0)), 0 < (bU = dX(EU, rU)).length && (rU = new jE(rU, UU, null, aU, cU), dU.push({
+               event: rU,
+               listeners: bU
+             }), CU ? rU.data = CU : null !== (CU = hc(aU)) && (rU.data = CU))), (CU = cc ? vc(UU, aU) : Ac(UU, aU)) && (0 < (EU = dX(EU, "onBeforeInput")).length && (cU = new jE("onBeforeInput", "beforeinput", null, aU, cU), dU.push({
+               event: cU,
+               listeners: EU
+             }), cU.data = CU))
+           }
+           wc(dU, pU)
+         }))
+       }
+ 
+       function XX(UU, pU, aU) {
+ ... (109 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/main.js` (Changed code · before: `L2303-L2312` → after: `L5351-L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5351-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5351-L5521) · [Before (L2303-L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2303-L2312)

```diff
- 
-               function zE(DD, ED) {
-                 var aD = this;
-                 DD = yD(DD);
-                 var cD = aD.ready().then((function() {
-                   var ED = aD._dbInfo,
-                     cD = localStorage.getItem(ED.keyPrefix + DD);
-                   return cD && (cD = ED.jV.deserialize(cD)), cD
-                 }));
-                 return ID(cD, ED), cD
+             return pU
+           }
+           aU = (UU = aU).parentNode
+         }
+         return null
+       }
+ 
+       function PX(UU) {
+         return !(UU = UU[WX] || UU[lX]) || 5 !== UU.tag && 6 !== UU.tag && 13 !== UU.tag && 3 !== UU.tag ? null : UU
+       }
+ 
+       function IX(UU) {
+         if (5 === UU.tag || 6 === UU.tag) return UU.stateNode;
+         throw Error(dU(33))
+       }
+ 
+ ... (155 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/main.js` (Changed code · before: `L2314-L2323` → after: `L5523-L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5523-L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5523-L5695) · [Before (L2314-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2314-L2323)

```diff
- 
-               function fE(DD, ED) {
-                 var aD = this,
-                   cD = aD.ready().then((function() {
-                     for (var ED = aD._dbInfo, cD = ED.keyPrefix, mD = cD.length, kD = localStorage.length, TD = 1, vD = 0; vD < kD; vD++) {
-                       var nD = localStorage.key(vD);
-                       if (0 === nD.indexOf(cD)) {
-                         var sD = localStorage.getItem(nD);
-                         if (sD && (sD = ED.jV.deserialize(sD)), void 0 !== (sD = DD(sD, nD.substring(mD), TD++))) return sD
-                       }
+             })), Ad = null
+           } catch (aU) {
+             throw null !== Ad && (Ad = Ad.slice(UU + 1)), wX(Xd, fd), aU
+           } finally {
+             Md = !1
+           }
+         }
+       }
+       var qd = lU.ReactCurrentBatchConfig;
+ 
+       function ld(UU, pU) {
+         if (UU && UU.defaultProps) {
+           for (var aU in pU = cU({}, pU), UU = UU.defaultProps) void 0 === pU[aU] && (pU[aU] = UU[aU]);
+           return pU
+         }
+         return pU
+ ... (157 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/main.js` (Changed code · before: `L2325-L2326` → after: `L5697-L5707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5697-L5707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5697-L5707) · [Before (L2325-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2325-L2326)

```diff
-                   }));
-                 return ID(cD, ED), cD
+                     AU = MU;
+                     break UU;
+                   case 3:
+                     MU.flags = -4097 & MU.flags | 64;
+                   case 0:
+                     if (null === (sU = "function" === typeof(MU = KU.payload) ? MU.call(nU, AU, sU) : MU) || void 0 === sU) break UU;
+                     AU = cU({}, AU, sU);
+                     break UU;
+                   case 2:
+                     Yd = !0
+                 }
```

#### 146. `bundles/bloxd.io/main.js` (Changed code · before: `L2329-L2385` → after: `L5727-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5727-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5727-L5966) · [Before (L2329-L2385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2329-L2385)

```diff
-               function lE(DD, ED) {
-                 var aD = this,
-                   cD = aD.ready().then((function() {
-                     var ED, cD = aD._dbInfo;
-                     try {
-                       ED = localStorage.key(DD)
-                     } catch (mD) {
-                       ED = null
-                     }
-                     return ED && (ED = ED.substring(cD.keyPrefix.length)), ED
-                   }));
-                 return ID(cD, ED), cD
-               }
- 
-               function hE(DD) {
-                 var ED = this,
- ... (41 more removed lines; see GitHub link above)
+       function ed(UU, pU, aU) {
+         if (UU = pU.effects, pU.effects = null, null !== UU)
+           for (pU = 0; pU < UU.length; pU++) {
+             var EU = UU[pU],
+               cU = EU.callback;
+             if (null !== cU) {
+               if (EU.callback = null, EU = aU, "function" !== typeof cU) throw Error(dU(191, cU));
+               cU.call(EU)
+             }
+           }
+       }
+       var Qd = (new EU.Component).refs;
+ 
+       function td(UU, pU, aU, EU) {
+         aU = null === (aU = aU(EU, pU = UU.memoizedState)) || void 0 === aU ? pU : cU({}, pU, aU), UU.memoizedState = aU, 0 === UU.lanes && (UU.updateQueue.baseState = aU)
+       }
+ ... (224 more added lines; see GitHub link above)
```

#### 147. `bundles/bloxd.io/main.js` (Changed code · before: `L2387-L2428` → after: `L5968-L5973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5968-L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5968-L5973) · [Before (L2387-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2387-L2428)

```diff
-                     }))
-                   }))
-                 }));
-                 return ID(mD, aD), mD
-               }
- 
-               function gE(DD, ED) {
-                 if (ED = SD.apply(this, arguments), !(DD = "function" !== typeof DD && DD || {}).name) {
-                   var aD = this.config();
-                   DD.name = DD.name || aD.name, DD.storeName = DD.storeName || aD.storeName
-                 }
-                 var cD, mD = this;
-                 return cD = DD.name ? new sD((function(ED) {
-                   DD.storeName ? ED(XE(DD, mD._defaultConfig)) : ED(DD.name + "/")
-                 })).then((function(DD) {
-                   for (var ED = localStorage.length - 1; ED >= 0; ED--) {
- ... (26 more removed lines; see GitHub link above)
+                     } else if (hU.elementType === XU.type) {
+                       aU(UU, hU.sibling), (EU = cU(hU, XU.props)).ref = wd(UU, hU, XU), EU.return = UU, UU = EU;
+                       break UU
+                     }
+                     aU(UU, hU);
+                     break
```

#### 148. `bundles/bloxd.io/main.js` (Changed code · before: `L2430-L2467` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5975) · [Before (L2430-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2430-L2467)

```diff
-                   return !1
-                 },
-                 Da = Array.isArray || function(DD) {
-                   return "[object Array]" === Object.prototype.toString.call(DD)
-                 },
-                 Ea = {},
-                 aa = {},
-                 ca = {
-                   INDEXEDDB: pD,
-                   WEBSQL: JE,
-                   LOCALSTORAGE: ZE
-                 },
-                 ma = [ca.INDEXEDDB._driver, ca.WEBSQL._driver, ca.LOCALSTORAGE._driver],
-                 ka = ["dropInstance"],
-                 Ta = ["clear", "getItem", "iterate", "key", "keys", "length", "removeItem", "setItem"].concat(ka),
-                 va = {
- ... (22 more removed lines; see GitHub link above)
+                   pU(UU, hU), hU = hU.sibling
```

#### 149. `bundles/bloxd.io/main.js` (Changed code · before: `L2469` → after: `L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5977) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2469)

```diff
-                 return arguments[0]
+                 XU.type === PU ? ((EU = YD(XU.props.children, UU.mode, sU, XU.key)).return = UU, UU = EU) : ((sU = uD(XU.type, XU.key, XU.props, null, UU.mode, sU)).ref = wd(UU, EU, XU), sU.return = UU, UU = sU)
```

#### 150. `bundles/bloxd.io/main.js` (Changed code · before: `L2471-L2585` → after: `L5979-L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5979-L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5979-L5986) · [Before (L2471-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2471-L2585)

```diff
-               var Ia = function() {
-                   function DD(ED) {
-                     for (var aD in mD(this, DD), ca)
-                       if (ca.hasOwnProperty(aD)) {
-                         var cD = ca[aD],
-                           kD = cD._driver;
-                         this[aD] = kD, Ea[kD] || this.defineDriver(cD)
-                       } this._defaultConfig = sa({}, va), this._config = sa({}, this._defaultConfig, ED), this._driverSet = null, this._initDriver = null, this._ready = !1, this._dbInfo = null, this._wrapLibraryMethodsWithReady(), this.setDriver(this._config.driver).catch((functi … [truncated]
-                   }
-                   return DD.prototype.config = function(DD) {
-                     if ("object" === ("undefined" === typeof DD ? "undefined" : cD(DD))) {
-                       if (this._ready) return new Error("Can't call config() after localforage has been used.");
-                       for (var ED in DD) {
-                         if ("storeName" === ED && (DD[ED] = DD[ED].replace(/\W/g, "_")), "version" === ED && "number" !== typeof DD[ED]) return new Error("Database version must be a number.");
-                         this._config[ED] = DD[ED]
-                       }
- ... (99 more removed lines; see GitHub link above)
+               return HU(UU);
+             case FU:
+               UU: {
+                 for (hU = XU.key; null !== EU;) {
+                   if (EU.key === hU) {
+                     if (4 === EU.tag && EU.stateNode.containerInfo === XU.containerInfo && EU.stateNode.implementation === XU.implementation) {
+                       aU(UU, EU.sibling), (EU = cU(EU, XU.children || [])).return = UU, UU = EU;
+                       break UU
```

#### 151. `bundles/bloxd.io/main.js` (Changed code · before: `L2587-L2653` → after: `L5988-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5988-L5989) · [Before (L2587-L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2587-L2653)

```diff
-                     return ED
-                   }, DD.prototype._wrapLibraryMethodsWithReady = function() {
-                     for (var DD = 0, ED = Ta.length; DD < ED; DD++) na(this, Ta[DD])
-                   }, DD.prototype.createInstance = function(ED) {
-                     return new DD(ED)
-                   }, DD
-                 }(),
-                 ua = new Ia;
-               ED.exports = ua
-             }, {
-               3: 3
-             }]
-           }, {}, [4])(4)
-         }, , (DD, ED, aD) => {
-           var cD, mD;
-           ! function(kD) {
- ... (51 more removed lines; see GitHub link above)
+                     aU(UU, EU);
+                     break
```

#### 152. `bundles/bloxd.io/main.js` (Changed code · before: `L2655-L2688` → after: `L5991-L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5991-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5991-L5993) · [Before (L2655-L2688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2655-L2688)

```diff
-                   return DD ? mD[DD] : mD
-                 }
-               }
-               return mD.set = kD, mD.get = function(DD) {
-                 return TD(DD, !1)
-               }, mD.getJSON = function(DD) {
-                 return TD(DD, !0)
-               }, mD.remove = function(ED, aD) {
-                 kD(ED, "", DD(aD, {
-                   expires: -1
-                 }))
-               }, mD.defaults = {}, mD.withConverter = aD, mD
-             }((function() {}))
-           }))
-         }, , , (DD, ED, aD) => {
-           aD.d(ED, {
- ... (18 more removed lines; see GitHub link above)
+                   pU(UU, EU), EU = EU.sibling
+                 }(EU = GD(XU, UU.mode, sU)).return = UU,
+                 UU = EU
```

#### 153. `bundles/bloxd.io/main.js` (Changed code · before: `L2690-L2694` → after: `L5995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5995) · [Before (L2690-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2690-L2694)

```diff
-               if (!(TD < aD && DD[TD] === cD[nD])) return -1;
-               TD++
-             }
-             var vD;
-             return TD
+               return HU(UU)
```

#### 154. `bundles/bloxd.io/main.js` (Changed code · before: `L2696-L2723` → after: `L5997-L6087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L5997-L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L5997-L6087) · [Before (L2696-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2696-L2723)

```diff
- 
-           function TD(DD, ED, aD, cD) {
-             const mD = function(DD, ED, aD) {
-               let cD = ED;
-               for (; cD < aD && (" " === (mD = DD[cD]) || "\t" === mD);) cD++;
-               var mD;
-               if (cD + 3 <= aD && "a" === DD[cD] && "t" === DD[cD + 1] && " " === DD[cD + 2]) {
-                 for (")" === DD[aD - 1] && aD--, cD = aD; cD > ED && "(" !== DD[cD - 1] && " " !== DD[cD - 1];) cD--;
-                 return {
-                   at: cD,
-                   end: aD
-                 }
-               }
-               for (; cD < aD && "@" !== DD[cD];) cD++;
-               return cD < aD ? {
-                 at: cD + 1,
- ... (12 more removed lines; see GitHub link above)
+           if ("string" === typeof XU || "number" === typeof XU) return XU = "" + XU, null !== EU && 6 === EU.tag ? (aU(UU, EU.sibling), (EU = cU(EU, XU)).return = UU, UU = EU) : (aU(UU, EU), (EU = LD(XU, UU.mode, sU)).return = UU, UU = EU), HU(UU);
+           if (md(XU)) return KU(UU, EU, XU, sU);
+           if (yU(XU)) return VU(UU, EU, XU, sU);
+           if (DU && Od(UU, XU), "undefined" === typeof XU && !hU) switch (UU.tag) {
+             case 1:
+             case 22:
+             case 0:
+             case 11:
+             case 15:
+               throw Error(dU(152, wU(UU.type) || "Component"))
+           }
+           return aU(UU, EU)
+         }
+       }
+       var pH = UH(!0),
+         aH = UH(!1),
+ ... (75 more added lines; see GitHub link above)
```

#### 155. `bundles/bloxd.io/main.js` (Changed code · before: `L2725-L3016` → after: `L6089-L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6089-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6089-L6090) · [Before (L2725-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L2725-L3016)

```diff
-           }
- 
-           function vD(DD, ED, aD) {
-             let cD = "";
-             for (let mD = ED; mD < aD; mD++) cD += DD[mD];
-             return cD
-           }
- 
-           function nD(DD) {
-             let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cD,
-               aD = !1,
-               mD = "",
-               kD = !1,
-               nD = 0;
-             for (; nD <= DD.length;) {
-               let cD = nD;
- ... (276 more removed lines; see GitHub link above)
+         }
+       }
```

#### 156. `bundles/bloxd.io/main.js` (Changed code · before: `L3018-L3038` → after: `L6092-L6099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6092-L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6092-L6099) · [Before (L3018-L3038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3018-L3038)

```diff
-           function AD(DD, ED, aD) {
-             var cD, kD = {},
-               TD = null,
-               vD = null;
-             if (null != ED)
-               for (cD in void 0 !== ED.ref && (vD = ED.ref), void 0 !== ED.key && (TD = "" + ED.key), ED) wD.call(ED, cD) && !MD.hasOwnProperty(cD) && (kD[cD] = ED[cD]);
-             var nD = arguments.length - 2;
-             if (1 === nD) kD.children = aD;
-             else if (1 < nD) {
-               for (var sD = Array(nD), ID = 0; ID < nD; ID++) sD[ID] = arguments[ID + 2];
-               kD.children = sD
-             }
-             if (DD && DD.defaultProps)
-               for (cD in nD = DD.defaultProps) void 0 === kD[cD] && (kD[cD] = nD[cD]);
-             return {
-               $$typeof: mD,
- ... (5 more removed lines; see GitHub link above)
+       function rH(UU) {
+         if (VH) {
+           var pU = KH;
+           if (pU) {
+             var aU = pU;
+             if (!CH(UU, pU)) {
+               if (!(pU = bX(aU.nextSibling)) || !CH(UU, pU)) return UU.flags = -1025 & UU.flags | 2, VH = !1, void(MH = UU);
+               bH(MH, aU)
```

#### 157. `bundles/bloxd.io/main.js` (Changed code · before: `L3040-L3048` → after: `L6101-L6243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6101-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6101-L6243) · [Before (L3040-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3040-L3048)

```diff
-           }
- 
-           function PD(DD) {
-             return "object" === typeof DD && null !== DD && DD.$$typeof === mD
-           }
-           var ND = /\/+/g;
- 
-           function GD(DD, ED) {
-             return "object" === typeof DD && null !== DD && null != DD.key ? function(DD) {
+             MH = UU, KH = bX(pU.firstChild)
+           } else UU.flags = -1025 & UU.flags | 2, VH = !1, MH = UU
+         }
+       }
+ 
+       function TH(UU) {
+         for (UU = UU.return; null !== UU && 5 !== UU.tag && 3 !== UU.tag && 13 !== UU.tag;) UU = UU.return;
+         MH = UU
+       }
+ 
+       function fH(UU) {
+         if (UU !== MH) return !1;
+         if (!VH) return TH(UU), VH = !0, !1;
+         var pU = UU.type;
+         if (5 !== UU.tag || "head" !== pU && "body" !== pU && !nX(pU, UU.memoizedProps))
+           for (pU = KH; pU;) bH(UU, pU), pU = bX(pU.nextSibling);
+ ... (127 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/main.js` (Changed code · before: `L3050-L3051` → after: `L6245-L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6245-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6245-L6249) · [Before (L3050-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3050-L3051)

```diff
-                 "=": "=0",
-                 ":": "=2"
+                 lane: DU,
+                 action: hU.action,
+                 eagerReducer: hU.eagerReducer,
+                 eagerState: hU.eagerState,
+                 next: null
```

#### 159. `bundles/bloxd.io/main.js` (Changed code · before: `L3053-L3116` → after: `L6251-L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6251-L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6251-L6317) · [Before (L3053-L3116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3053-L3116)

```diff
-               return "$" + DD.replace(/[=:]/g, (function(DD) {
-                 return ED[DD]
-               }))
-             }("" + DD.key) : ED.toString(36)
-           }
- 
-           function tD(DD, ED, aD, cD, TD) {
-             var vD = typeof DD;
-             "undefined" !== vD && "boolean" !== vD || (DD = null);
-             var nD = !1;
-             if (null === DD) nD = !0;
-             else switch (vD) {
-               case "string":
-               case "number":
-                 nD = !0;
-                 break;
- ... (48 more removed lines; see GitHub link above)
+               null === sU ? (HU = sU = vU, XU = EU) : sU = sU.next = vU, IH.lanes |= DU, qh |= DU
+             }
+             hU = hU.next
+           } while (null !== hU && hU !== cU);
+           null === sU ? XU = EU : sU.next = HU, zc(EU, pU.memoizedState) || (ns = !0), pU.memoizedState = EU, pU.baseState = XU, pU.baseQueue = sU, aU.lastRenderedState = EU
+         }
+         return [pU.memoizedState, aU.dispatch]
+       }
+ 
+       function jH(UU) {
+         var pU = GH(),
+           aU = pU.queue;
+         if (null === aU) throw Error(dU(311));
+         aU.lastRenderedReducer = UU;
+         var EU = aU.dispatch,
+           cU = aU.pending,
+ ... (51 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/main.js` (Changed code · before: `L3121-L3251` → after: `L6320-L6323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6320-L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6320-L6323) · [Before (L3121-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3121-L3251)

```diff
-           var QD = {
-             current: null
-           };
- 
-           function rD() {
-             var DD = QD.current;
-             if (null === DD) throw Error(SD(321));
-             return DD
-           }
-           var qD = {
-             ReactCurrentDispatcher: QD,
-             ReactCurrentBatchConfig: {
-               transition: 0
-             },
-             ReactCurrentOwner: WD,
-             IsSomeRendererActing: {
- ... (115 more removed lines; see GitHub link above)
+         }), [aU, pU, EU]), sU.useEffect((function() {
+           return EU(pU._source, (function() {
+             var UU = nU.getSnapshot,
+               aU = nU.setSnapshot;
```

#### 161. `bundles/bloxd.io/main.js` (Changed code · before: `L3253-L3263` → after: `L6325-L6327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6325-L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6325-L6327) · [Before (L3253-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3253-L3263)

```diff
-               if (!Object.assign) return !1;
-               var DD = new String("abc");
-               if (DD[5] = "de", "5" === Object.getOwnPropertyNames(DD)[0]) return !1;
-               for (var ED = {}, aD = 0; aD < 10; aD++) ED["_" + String.fromCharCode(aD)] = aD;
-               if ("0123456789" !== Object.getOwnPropertyNames(ED).map((function(DD) {
-                   return ED[DD]
-                 })).join("")) return !1;
-               var cD = {};
-               return "abcdefghijklmnopqrst".split("").forEach((function(DD) {
-                 cD[DD] = DD
-               })), "abcdefghijklmnopqrst" === Object.keys(Object.assign({}, cD)).join("")
+               aU(UU(pU._source));
+               var EU = mh(VU);
+               cU.mutableReadLanes |= EU & cU.pendingLanes
```

#### 162. `bundles/bloxd.io/main.js` (Changed code · before: `L3265` → after: `L6329-L6331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6329-L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6329-L6331) · [Before (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3265)

```diff
-               return !1
+               aU((function() {
+                 throw XU
+               }))
```

#### 163. `bundles/bloxd.io/main.js` (Changed code · before: `L3267-L3275` → after: `L6333-L6527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6333-L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6333-L6527) · [Before (L3267-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3267-L3275)

```diff
-           }() ? Object.assign : function(DD, mD) {
-             for (var kD, TD, vD = function(DD) {
-                 if (null === DD || void 0 === DD) throw new TypeError("Object.assign cannot be called with null or undefined");
-                 return Object(DD)
-               }(DD), nD = 1; nD < arguments.length; nD++) {
-               for (var sD in kD = Object(arguments[nD])) aD.call(kD, sD) && (vD[sD] = kD[sD]);
-               if (ED) {
-                 TD = ED(kD);
-                 for (var ID = 0; ID < TD.length; ID++) cD.call(kD, TD[ID]) && (vD[TD[ID]] = kD[TD[ID]])
+           }))
+         }), [pU, EU]), zc(MU, aU) && zc(KU, pU) && zc(AU, EU) || ((UU = {
+           pending: null,
+           dispatch: null,
+           lastRenderedReducer: SH,
+           lastRenderedState: vU
+         }).dispatch = DU = Hs.bind(null, IH, UU), hU.queue = UU, hU.baseQueue = null, vU = eH(cU, pU, aU), hU.memoizedState = hU.baseState = vU), vU
+       }
+ 
+       function tH(UU, pU, aU) {
+         return QH(GH(), UU, pU, aU)
+       }
+ 
+       function JH(UU) {
+         var pU = LH();
+         return "function" === typeof UU && (UU = UU()), pU.memoizedState = pU.baseState = UU, UU = (UU = pU.queue = {
+ ... (179 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/main.js` (Changed code · before: `L3277-L3373` → after: `L6529-L6586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6529-L6586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6529-L6586) · [Before (L3277-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3277-L3373)

```diff
-             }
-             return vD
-           }
-         }, , , , (DD, ED, aD) => {
-           ! function DD() {
-             if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" === typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
-               __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(DD)
-             } catch (ED) {
-               console.error(ED)
-             }
-           }(), DD.exports = aD(90)
-         }, , , , , (DD, ED, aD) => {
-           var cD = aD(70),
-             mD = aD(81),
-             kD = aD(95);
- 
- ... (81 more removed lines; see GitHub link above)
+             }), [UU]), aU
+           },
+           useTransition: function() {
+             var UU = JH(!1),
+               pU = UU[0];
+             return kH(UU = ds.bind(null, UU[1])), [UU, pU]
+           },
+           useMutableSource: function(UU, pU, aU) {
+             var EU = LH();
+             return EU.memoizedState = {
+               refs: {
+                 getSnapshot: pU,
+                 setSnapshot: null
+               },
+               source: UU,
+               subscribe: aU
+ ... (42 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/main.js` (Changed code · before: `L3375-L3427` → after: `L6588-L6824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6588-L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6588-L6824) · [Before (L3375-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3375-L3427)

```diff
-               return !1
-             }(ED, aD, mD, cD) && (aD = null), cD || null === mD ? function(DD) {
-               return !!SD.call(FD, DD) || !SD.call(CD, DD) && (yD.test(DD) ? FD[DD] = !0 : (CD[DD] = !0, !1))
-             }(ED) && (null === aD ? DD.removeAttribute(ED) : DD.setAttribute(ED, "" + aD)) : mD.mustUseProperty ? DD[mD.propertyName] = null === aD ? 3 !== mD.type && "" : aD : (ED = mD.attributeName, cD = mD.attributeNamespace, null === aD ? DD.removeAttribute(ED) : (aD = 3 ===  … [truncated]
-           }
-           "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family fon … [truncated]
-             var ED = DD.replace(eD, bD);
-             VD[ED] = new jD(ED, 1, !1, DD, null, !1, !1)
-           })), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach((function(DD) {
-             var ED = DD.replace(eD, bD);
-             VD[ED] = new jD(ED, 1, !1, DD, "http://www.w3.org/1999/xlink", !1, !1)
-           })), ["xml:base", "xml:lang", "xml:space"].forEach((function(DD) {
-             var ED = DD.replace(eD, bD);
-             VD[ED] = new jD(ED, 1, !1, DD, "http://www.w3.org/XML/1998/namespace", !1, !1)
-           })), ["tabIndex", "crossOrigin"].forEach((function(DD) {
-             VD[DD] = new jD(DD, 1, !1, DD.toLowerCase(), null, !1, !1)
- ... (37 more removed lines; see GitHub link above)
+             }), [UU]), aU
+           },
+           useTransition: function() {
+             var UU = iH(SH)[0];
+             return [oH().current, UU]
+           },
+           useMutableSource: tH,
+           useOpaqueIdentifier: function() {
+             return iH(SH)[0]
+           },
+           unstable_isNewReconciler: !1
+         },
+         vs = {
+           readContext: ud,
+           useCallback: cs,
+           useContext: ud,
+ ... (221 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/main.js` (Changed code · before: `L3429-L3456` → after: `L6826-L7006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L6826-L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L6826-L7006) · [Before (L3429-L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3429-L3456)

```diff
-             return "\n" + iD + DD
-           }
-           var hD = !1;
- 
-           function YD(DD, ED) {
-             if (!DD || hD) return "";
-             hD = !0;
-             var aD = Error.prepareStackTrace;
-             Error.prepareStackTrace = void 0;
-             try {
-               if (ED)
-                 if (ED = function() {
-                     throw Error()
-                   }, Object.defineProperty(ED.prototype, "props", {
-                     set: function() {
-                       throw Error()
- ... (12 more removed lines; see GitHub link above)
+             UU.sibling.return = UU.return, UU = UU.sibling
+           }
+           EU &= 1
+         }
+         if (NX(AH, EU), 0 === (2 & pU.mode)) pU.memoizedState = null;
+         else switch (cU) {
+           case "forwards":
+             for (aU = pU.child, cU = null; null !== aU;) null !== (UU = aU.alternate) && null === nH(UU) && (cU = aU), aU = aU.sibling;
+             null === (aU = cU) ? (cU = pU.child, pU.child = null) : (cU = aU.sibling, aU.sibling = null), Ys(pU, !1, cU, aU, XU, pU.lastEffect);
+             break;
+           case "backwards":
+             for (aU = null, cU = pU.child, pU.child = null; null !== cU;) {
+               if (null !== (UU = cU.alternate) && null === nH(UU)) {
+                 pU.child = cU;
+                 break
+               }
+ ... (165 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/main.js` (Changed code · before: `L3461-L3465` → after: `L7009-L7029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7009-L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7009-L7029) · [Before (L3461-L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3461-L3465)

```diff
-               else {
-                 try {
-                   throw Error()
-                 } catch (nD) {
-                   cD = nD
+                 zp(aU, XU);
+                 var DU = XU;
+                 for (HU in DU)
+                   if (DU.hasOwnProperty(HU)) {
+                     var vU = DU[HU];
+                     "style" === HU ? Zp(UU, vU) : "dangerouslySetInnerHTML" === HU ? null != (vU = vU ? vU.__html : void 0) && lp(UU, vU) : "children" === HU ? "string" === typeof vU ? ("textarea" !== aU || "" !== vU) && Rp(UU, vU) : "number" === typeof vU && Rp(UU, "" + vU) : "s … [truncated]
+                   } switch (aU) {
+                   case "input":
+                     ap(UU), hp(UU, EU, !1);
+                     break;
+                   case "textarea":
+                     ap(UU), bp(UU);
+                     break;
+                   case "option":
+                     null != EU.value && UU.setAttribute("value", "" + OU(EU.value));
+                     break;
+ ... (5 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/main.js` (Changed code · before: `L3467` → after: `L7031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7031) · [Before (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3467)

```diff
-                 DD()
+                 AX(aU, EU) && (pU.flags |= 4)
```

#### 169. `bundles/bloxd.io/main.js` (Changed code · before: `L3469-L3478` → after: `L7033-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7033-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7033-L7063) · [Before (L3469-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3469-L3478)

```diff
-             } catch (nD) {
-               if (nD && cD && "string" === typeof nD.stack) {
-                 for (var mD = nD.stack.split("\n"), kD = cD.stack.split("\n"), TD = mD.length - 1, vD = kD.length - 1; 1 <= TD && 0 <= vD && mD[TD] !== kD[vD];) vD--;
-                 for (; 1 <= TD && 0 <= vD; TD--, vD--)
-                   if (mD[TD] !== kD[vD]) {
-                     if (1 !== TD || 1 !== vD)
-                       do {
-                         if (TD--, 0 > --vD || mD[TD] !== kD[vD]) return "\n" + mD[TD].replace(" at new ", " at ")
-                       } while (1 <= TD && 0 <= vD);
-                     break
+               null !== pU.ref && (pU.flags |= 128)
+             }
+             return null;
+           case 6:
+             if (UU && null != pU.stateNode) Ps(UU, pU, UU.memoizedProps, EU);
+             else {
+               if ("string" !== typeof EU && null === pU.stateNode) throw Error(dU(166));
+               aU = HH(dH.current), HH(cH.current), fH(pU) ? (EU = pU.stateNode, aU = pU.memoizedProps, EU[WX] = pU, EU.nodeValue !== aU && (pU.flags |= 4)) : ((EU = (9 === aU.nodeType ? aU : aU.ownerDocument).createTextNode(EU))[WX] = pU, pU.stateNode = EU)
+             }
+             return null;
+           case 13:
+             return YX(AH), EU = pU.memoizedState, 0 !== (64 & pU.flags) ? (pU.lanes = aU, pU) : (EU = null !== EU, aU = !1, null === UU ? void 0 !== pU.memoizedProps.fallback && fH(pU) : aU = null !== UU.memoizedState, EU && !aU && 0 !== (2 & pU.mode) && (null === UU && !0 !== pU … [truncated]
+           case 4:
+             return hH(), Rs(pU), null === UU && pX(pU.stateNode.containerInfo), null;
+           case 10:
+             return xd(pU), null;
+ ... (15 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/main.js` (Changed code · before: `L3481-L3547` → after: `L7067-L7104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7067-L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7067-L7104) · [Before (L3481-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3481-L3547)

```diff
-             } finally {
-               hD = !1, Error.prepareStackTrace = aD
-             }
-             return (DD = DD ? DD.displayName || DD.name : "") ? lD(DD) : ""
-           }
- 
-           function UD(DD) {
-             switch (DD.tag) {
-               case 5:
-                 return lD(DD.type);
-               case 16:
-                 return lD("Lazy");
-               case 13:
-                 return lD("Suspense");
-               case 19:
-                 return lD("SuspenseList");
- ... (51 more removed lines; see GitHub link above)
+             else {
+               if (!HU)
+                 if (null !== (UU = nH(hU))) {
+                   if (pU.flags |= 64, HU = !0, null !== (aU = UU.updateQueue) && (pU.updateQueue = aU, pU.flags |= 4), Gs(EU, !0), null === EU.tail && "hidden" === EU.tailMode && !hU.alternate && !VH) return null !== (pU = pU.lastEffect = EU.lastEffect) && (pU.nextEffect = null), … [truncated]
+                 } else 2 * Vd() - EU.renderingStartTime > Ih && 1073741824 !== aU && (pU.flags |= 64, HU = !0, Gs(EU, !1), pU.lanes = 33554432);
+               EU.isBackwards ? (hU.sibling = pU.child, pU.child = hU) : (null !== (aU = EU.last) ? aU.sibling = hU : pU.child = hU, EU.last = hU)
+             }
+             return null !== EU.tail ? (aU = EU.tail, EU.CA = aU, EU.tail = aU.sibling, EU.lastEffect = pU.lastEffect, EU.renderingStartTime = Vd(), aU.sibling = null, pU = AH.current, NX(AH, HU ? 1 & pU | 2 : 1 & pU), aU) : null;
+           case 23:
+           case 24:
+             return sD(), null !== UU && null !== UU.memoizedState !== (null !== pU.memoizedState) && "unstable-defer-without-hiding" !== EU.mode && (pU.flags |= 4), null
+         }
+         throw Error(dU(156, pU.tag))
+       }
+ 
+       function es(UU) {
+ ... (22 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/main.js` (Changed code · before: `L3549-L3562` → after: `L7106-L7107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7106-L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7106-L7107) · [Before (L3549-L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3549-L3562)

```diff
-           }
- 
-           function gD(DD) {
-             switch (typeof DD) {
-               case "boolean":
-               case "number":
-               case "object":
-               case "string":
-               case "undefined":
-                 return DD;
-               default:
-                 return ""
-             }
-           }
+         }
+       }
```

#### 172. `bundles/bloxd.io/main.js` (Changed code · before: `L3564-L3566` → after: `L7109-L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7109-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7109-L7189) · [Before (L3564-L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3564-L3566)

```diff
-           function ZD(DD) {
-             var ED = DD.type;
-             return (DD = DD.nodeName) && "input" === DD.toLowerCase() && ("checkbox" === ED || "radio" === ED)
+       function Qs(UU, pU) {
+         try {
+           var aU = "",
+             EU = pU;
+           do {
+             aU += mU(EU), EU = EU.return
+           } while (EU);
+           var cU = aU
+         } catch (XU) {
+           cU = "\nError generating stack: " + XU.message + "\n" + XU.stack
+         }
+         return {
+           value: UU,
+           source: pU,
+           stack: cU
+         }
+ ... (65 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/main.js` (Changed code · before: `L3568-L3596` → after: `L7191-L7275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7191-L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7191-L7275) · [Before (L3568-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3568-L3596)

```diff
- 
-           function OD(DD) {
-             DD._valueTracker || (DD._valueTracker = function(DD) {
-               var ED = ZD(DD) ? "checked" : "value",
-                 aD = Object.getOwnPropertyDescriptor(DD.constructor.prototype, ED),
-                 cD = "" + DD[ED];
-               if (!DD.hasOwnProperty(ED) && "undefined" !== typeof aD && "function" === typeof aD.get && "function" === typeof aD.set) {
-                 var mD = aD.get,
-                   kD = aD.set;
-                 return Object.defineProperty(DD, ED, {
-                   configurable: !0,
-                   get: function() {
-                     return mD.call(this)
-                   },
-                   set: function(DD) {
-                     cD = "" + DD, kD.call(this, DD)
- ... (13 more removed lines; see GitHub link above)
+           aU && (HU = HU || []).push("style", aU);
+           var vU = HU;
+           (pU.updateQueue = vU) && (pU.flags |= 4)
+         }
+       }, Ps = function(UU, pU, aU, EU) {
+         aU !== EU && (pU.flags |= 4)
+       };
+       var ys = "function" === typeof WeakMap ? WeakMap : Map;
+ 
+       function ks(UU, pU, aU) {
+         (aU = Gd(-1, aU)).tag = 3, aU.payload = {
+           element: null
+         };
+         var EU = pU.value;
+         return aU.callback = function() {
+           Bh || (Bh = !0, uh = EU), ts(0, pU)
+ ... (69 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/main.js` (Changed code · before: `L3599-L3616` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7297) · [Before (L3599-L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3599-L3616)

```diff
-             }(DD))
-           }
- 
-           function dD(DD) {
-             if (!DD) return !1;
-             var ED = DD._valueTracker;
-             if (!ED) return !0;
-             var aD = ED.getValue(),
-               cD = "";
-             return DD && (cD = ZD(DD) ? DD.checked ? "true" : "false" : DD.value), (DD = cD) !== aD && (ED.setValue(DD), !0)
-           }
- 
-           function DE(DD) {
-             if ("undefined" === typeof(DD = DD || ("undefined" !== typeof document ? document : void 0))) return null;
-             try {
-               return DD.activeElement || DD.body
- ... (2 more removed lines; see GitHub link above)
+               ed(aU, pU, UU)
```

#### 175. `bundles/bloxd.io/main.js` (Changed code · before: `L3618-L3636` → after: `L7299-L7367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7299-L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7299-L7367) · [Before (L3618-L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3618-L3636)

```diff
-           }
- 
-           function EE(DD, ED) {
-             var aD = ED.checked;
-             return mD({}, ED, {
-               defaultChecked: void 0,
-               defaultValue: void 0,
-               value: void 0,
-               checked: null != aD ? aD : DD._wrapperState.initialChecked
-             })
-           }
- 
-           function aE(DD, ED) {
-             var aD = null == ED.defaultValue ? "" : ED.defaultValue,
-               cD = null != ED.checked ? ED.checked : ED.defaultChecked;
-             aD = gD(null != ED.value ? ED.value : aD), DD._wrapperState = {
- ... (3 more removed lines; see GitHub link above)
+             return;
+           case 5:
+             return UU = aU.stateNode, void(null === pU && 4 & aU.flags && AX(aU.type, aU.memoizedProps) && UU.focus());
+           case 6:
+           case 4:
+           case 12:
+           case 19:
+           case 17:
+           case 20:
+           case 21:
+           case 23:
+           case 24:
+             return;
+           case 13:
+             return void(null === aU.memoizedState && (aU = aU.alternate, null !== aU && (aU = aU.memoizedState, null !== aU && (aU = aU.dehydrated, null !== aU && La(aU)))))
+         }
+ ... (53 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/main.js` (Changed code · before: `L3638-L3657` → after: `L7369-L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7369-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7369-L7374) · [Before (L3638-L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3638-L3657)

```diff
-           }
- 
-           function cE(DD, ED) {
-             null != (ED = ED.checked) && WD(DD, "checked", ED, !1)
-           }
- 
-           function mE(DD, ED) {
-             cE(DD, ED);
-             var aD = gD(ED.value),
-               cD = ED.type;
-             if (null != aD) "number" === cD ? (0 === aD && "" === DD.value || DD.value != aD) && (DD.value = "" + aD) : DD.value !== "" + aD && (DD.value = "" + aD);
-             else if ("submit" === cD || "reset" === cD) return void DD.removeAttribute("value");
-             ED.hasOwnProperty("value") ? TE(DD, ED.type, aD) : ED.hasOwnProperty("defaultValue") && TE(DD, ED.type, gD(ED.defaultValue)), null == ED.checked && null != ED.defaultChecked && (DD.defaultChecked = !!ED.defaultChecked)
-           }
- 
-           function kE(DD, ED, aD) {
- ... (4 more removed lines; see GitHub link above)
+             break;
+           case 1:
+             if (ms(pU), "function" === typeof(UU = pU.stateNode).componentWillUnmount) try {
+               UU.props = pU.memoizedProps, UU.state = pU.memoizedState, UU.componentWillUnmount()
+             } catch (XU) {
+               RD(pU, XU)
```

#### 177. `bundles/bloxd.io/main.js` (Changed code · before: `L3659-L3685` → after: `L7376-L7463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7376-L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7376-L7463) · [Before (L3659-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3659-L3685)

```diff
-             "" !== (aD = DD.name) && (DD.name = ""), DD.defaultChecked = !!DD._wrapperState.initialChecked, "" !== aD && (DD.name = aD)
-           }
- 
-           function TE(DD, ED, aD) {
-             "number" === ED && DE(DD.ownerDocument) === DD || (null == aD ? DD.defaultValue = "" + DD._wrapperState.initialValue : DD.defaultValue !== "" + aD && (DD.defaultValue = "" + aD))
-           }
- 
-           function vE(DD, ED) {
-             return DD = mD({
-               children: void 0
-             }, ED), (ED = function(DD) {
-               var ED = "";
-               return cD.Children.forEach(DD, (function(DD) {
-                 null != DD && (ED += DD)
-               })), ED
-             }(ED.children)) && (DD.children = ED), DD
- ... (11 more removed lines; see GitHub link above)
+             break;
+           case 5:
+             ms(pU);
+             break;
+           case 4:
+             Hh(UU, pU)
+         }
+       }
+ 
+       function ah(UU) {
+         UU.alternate = null, UU.child = null, UU.dependencies = null, UU.firstEffect = null, UU.lastEffect = null, UU.memoizedProps = null, UU.memoizedState = null, UU.pendingProps = null, UU.return = null, UU.updateQueue = null
+       }
+ 
+       function Eh(UU) {
+         return 5 === UU.tag || 3 === UU.tag || 4 === UU.tag
+       }
+ ... (72 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/main.js` (Changed code · before: `L3687` → after: `L7465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7465) · [Before (L3687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3687)

```diff
-               null !== ED && (ED.selected = !0)
+               XU = XU.return
```

#### 179. `bundles/bloxd.io/main.js` (Changed code · before: `L3690-L3707` → after: `L7469-L7538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7469-L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7469-L7538) · [Before (L3690-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3690-L3707)

```diff
- 
-           function sE(DD, ED) {
-             if (null != ED.dangerouslySetInnerHTML) throw Error(TD(91));
-             return mD({}, ED, {
-               value: void 0,
-               defaultValue: void 0,
-               children: "" + DD._wrapperState.initialValue
-             })
-           }
- 
-           function IE(DD, ED) {
-             var aD = ED.value;
-             if (null == aD) {
-               if (aD = ED.children, ED = ED.defaultValue, null != aD) {
-                 if (null != ED) throw Error(TD(92));
-                 if (Array.isArray(aD)) {
- ... (2 more removed lines; see GitHub link above)
+           if (5 === cU.tag || 6 === cU.tag) {
+             UU: for (var HU = UU, sU = cU, hU = sU;;)
+               if (ph(HU, hU), null !== hU.child && 4 !== hU.tag) hU.child.return = hU, hU = hU.child;
+               else {
+                 if (hU === sU) break UU;
+                 for (; null === hU.sibling;) {
+                   if (null === hU.return || hU.return === sU) break UU;
+                   hU = hU.return
+                 }
+                 hU.sibling.return = hU.return, hU = hU.sibling
+               }EU ? (HU = aU, sU = cU.stateNode, 8 === HU.nodeType ? HU.parentNode.removeChild(sU) : HU.removeChild(sU)) : aU.removeChild(cU.stateNode)
+           }
+           else if (4 === cU.tag) {
+             if (null !== cU.child) {
+               aU = cU.stateNode.containerInfo, EU = !0, cU.child.return = cU, cU = cU.child;
+               continue
+ ... (54 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/main.js` (Changed code · before: `L3713-L3714` → after: `L7542-L7811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7542-L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7542-L7811) · [Before (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3713-L3714)

```diff
-             DD._wrapperState = {
-               initialValue: gD(aD)
+             return;
+           case 6:
+             if (null === pU.stateNode) throw Error(dU(162));
+             return void(pU.stateNode.nodeValue = pU.memoizedProps);
+           case 3:
+             return void((aU = pU.stateNode).hydrate && (aU.hydrate = !1, La(aU.containerInfo)));
+           case 13:
+             return null !== pU.memoizedState && (Ph = Vd(), Uh(pU.child, !0)), void hh(pU);
+           case 19:
+             return void hh(pU);
+           case 23:
+           case 24:
+             return void Uh(pU, null !== pU.memoizedState)
+         }
+         throw Error(dU(163))
+       }
+ ... (254 more added lines; see GitHub link above)
```

#### 181. `bundles/bloxd.io/main.js` (Changed code · before: `L3718-L3738` → after: `L7818-L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7818-L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7818-L7827) · [Before (L3718-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3718-L3738)

```diff
-           function uE(DD, ED) {
-             var aD = gD(ED.value),
-               cD = gD(ED.defaultValue);
-             null != aD && ((aD = "" + aD) !== DD.value && (DD.value = aD), null == ED.defaultValue && DD.defaultValue !== aD && (DD.defaultValue = aD)), null != cD && (DD.defaultValue = "" + cD)
-           }
- 
-           function yE(DD) {
-             var ED = DD.textContent;
-             ED === DD._wrapperState.initialValue && "" !== ED && null !== ED && (DD.value = ED)
-           }
-           var SE = "http://www.w3.org/1999/xhtml",
-             CE = "http://www.w3.org/2000/svg";
- 
-           function FE(DD) {
-             switch (DD) {
-               case "svg":
- ... (5 more removed lines; see GitHub link above)
+       function DD(UU, pU) {
+         for (;;) {
+           var aU = Vh;
+           try {
+             if (Zd(), RH.current = ss, zH) {
+               for (var EU = IH.memoizedState; null !== EU;) {
+                 var cU = EU.queue;
+                 null !== cU && (cU.pending = null), EU = EU.next
+               }
+               zH = !1
```

#### 182. `bundles/bloxd.io/main.js` (Changed code · before: `L3740-L3749` → after: `L7829-L7831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7829-L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7829-L7831) · [Before (L3740-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3740-L3749)

```diff
-           }
- 
-           function jE(DD, ED) {
-             return null == DD || "http://www.w3.org/1999/xhtml" === DD ? FE(ED) : "http://www.w3.org/2000/svg" === DD && "foreignObject" === ED ? "http://www.w3.org/1999/xhtml" : DD
-           }
-           var VE, eE, bE = (eE = function(DD, ED) {
-             if (DD.namespaceURI !== CE || "innerHTML" in DD) DD.innerHTML = ED;
-             else {
-               for ((VE = VE || document.createElement("div")).innerHTML = "<svg>" + ED.valueOf().toString() + "</svg>", ED = VE.firstChild; DD.firstChild;) DD.removeChild(DD.firstChild);
-               for (; ED.firstChild;) DD.appendChild(ED.firstChild)
+             if (PH = 0, xH = ZH = IH = null, BH = !1, nh.current = null, null === aU || null === aU.return) {
+               Th = 1, fh = pU, Vh = null;
+               break
```

#### 183. `bundles/bloxd.io/main.js` (Changed code · before: `L3751-L3760` → after: `L7833-L7902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7833-L7902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7833-L7902) · [Before (L3751-L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3751-L3760)

```diff
-           }, "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(DD, ED, aD, cD) {
-             MSApp.execUnsafeLocalFunction((function() {
-               return eE(DD, ED)
-             }))
-           } : eE);
- 
-           function WE(DD, ED) {
-             if (ED) {
-               var aD = DD.firstChild;
-               if (aD && aD === DD.lastChild && 3 === aD.nodeType) return void(aD.nodeValue = ED)
+             UU: {
+               var XU = UU,
+                 dU = aU.return,
+                 HU = aU,
+                 sU = pU;
+               if (pU = bh, HU.flags |= 2048, HU.firstEffect = HU.lastEffect = null, null !== sU && "object" === typeof sU && "function" === typeof sU.then) {
+                 var hU = sU;
+                 if (0 === (2 & HU.mode)) {
+                   var DU = HU.alternate;
+                   DU ? (HU.updateQueue = DU.updateQueue, HU.memoizedState = DU.memoizedState, HU.lanes = DU.lanes) : (HU.updateQueue = null, HU.memoizedState = null)
+                 }
+                 var vU = 0 !== (1 & AH.current),
+                   AU = dU;
+                 do {
+                   var nU;
+                   if (nU = 13 === AU.tag) {
+ ... (54 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/main.js` (Changed code · before: `L3762-L3819` → after: `L7904-L8001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R7904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L7904-L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L7904-L8001) · [Before (L3762-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3762-L3819)

```diff
-             DD.textContent = ED
-           }
-           var wE = {
-               animationIterationCount: !0,
-               borderImageOutset: !0,
-               borderImageSlice: !0,
-               borderImageWidth: !0,
-               boxFlex: !0,
-               boxFlexGroup: !0,
-               boxOrdinalGroup: !0,
-               columnCount: !0,
-               columns: !0,
-               flex: !0,
-               flexGrow: !0,
-               flexPositive: !0,
-               flexShrink: !0,
- ... (42 more removed lines; see GitHub link above)
+             VD(aU)
+           } catch (qU) {
+             pU = qU, Vh === aU && null !== aU && (Vh = aU = aU.return);
+             continue
+           }
+           break
+         }
+       }
+ 
+       function vD() {
+         var UU = Ah.current;
+         return Ah.current = ss, null === UU ? ss : UU
+       }
+ 
+       function AD(UU, pU) {
+         var aU = Mh;
+ ... (82 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/main.js` (Changed code · before: `L3821-L3852` → after: `L8003-L8021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8003-L8021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8003-L8021) · [Before (L3821-L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3821-L3852)

```diff
-           }
-           Object.keys(wE).forEach((function(DD) {
-             ME.forEach((function(ED) {
-               ED = ED + DD.charAt(0).toUpperCase() + DD.substring(1), wE[ED] = wE[DD]
-             }))
-           }));
-           var NE = mD({
-             menuitem: !0
-           }, {
-             area: !0,
-             base: !0,
-             br: !0,
-             col: !0,
-             embed: !0,
-             hr: !0,
-             img: !0,
- ... (16 more removed lines; see GitHub link above)
+               var vU = 0,
+                 AU = -1,
+                 nU = -1,
+                 MU = 0,
+                 KU = 0,
+                 VU = HU,
+                 bU = null;
+               pU: for (;;) {
+                 for (var CU; VU !== sU || 0 !== XU && 3 !== VU.nodeType || (AU = vU + XU), VU !== hU || 0 !== DU && 3 !== VU.nodeType || (nU = vU + DU), 3 === VU.nodeType && (vU += VU.nodeValue.length), null !== (CU = VU.firstChild);) bU = VU, VU = CU;
+                 for (;;) {
+                   if (VU === HU) break pU;
+                   if (bU === sU && ++MU === XU && (AU = vU), bU === hU && ++KU === DU && (nU = vU), null !== (CU = VU.nextSibling)) break;
+                   bU = (VU = bU).parentNode
+                 }
+                 VU = CU
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/main.js` (Changed code · before: `L3854` → after: `L8023-L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8023-L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8023-L8038) · [Before (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3854)

```diff
-               if (null != ED.style && "object" !== typeof ED.style) throw Error(TD(62))
+             } else sU = null;
+             sU = sU || {
+               start: 0,
+               end: 0
+             }
+           } else sU = null;
+           vX = {
+             focusedElem: HU,
+             selectionRange: sU
+           }, nE = !1, kh = null, oh = !1, zh = EU;
+           do {
+             try {
+               rD()
+             } catch (FU) {
+               if (null === zh) throw Error(dU(330));
+               RD(zh, FU), zh = zh.nextEffect
```

#### 187. `bundles/bloxd.io/main.js` (Changed code · before: `L3856-L3871` → after: `L8040-L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8040-L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8040-L8078) · [Before (L3856-L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3856-L3871)

```diff
-           }
- 
-           function tE(DD, ED) {
-             if (-1 === DD.indexOf("-")) return "string" === typeof ED.is;
-             switch (DD) {
-               case "annotation-xml":
-               case "color-profile":
-               case "font-face":
-               case "font-face-src":
-               case "font-face-uri":
-               case "font-face-format":
-               case "font-face-name":
-               case "missing-glyph":
-                 return !1;
-               default:
-                 return !0
+           } while (null !== zh);
+           kh = null, zh = EU;
+           do {
+             try {
+               for (HU = UU; null !== zh;) {
+                 var rU = zh.flags;
+                 if (16 & rU && Rp(zh.stateNode, ""), 128 & rU) {
+                   var TU = zh.alternate;
+                   if (null !== TU) {
+                     var fU = TU.ref;
+                     null !== fU && ("function" === typeof fU ? fU(null) : fU.current = null)
+                   }
+                 }
+                 switch (1038 & rU) {
+                   case 2:
+                     ch(zh), zh.flags &= -3;
+ ... (23 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/main.js` (Changed code · before: `L3874-L3884` → after: `L8090-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8090-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8090-L8198) · [Before (L3874-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3874-L3884)

```diff
- 
-           function KE(DD) {
-             return (DD = DD.target || DD.srcElement || window).correspondingUseElement && (DD = DD.correspondingUseElement), 3 === DD.nodeType ? DD.parentNode : DD
-           }
-           var HE = null,
-             QE = null,
-             rE = null;
- 
-           function qE(DD) {
-             if (DD = Sk(DD)) {
-               if ("function" !== typeof HE) throw Error(TD(280));
+           nE = !!DX, vX = DX = null, UU.current = aU, zh = EU;
+           do {
+             try {
+               for (rU = UU; null !== zh;) {
+                 var qU = zh.flags;
+                 if (36 & qU && Os(rU, zh.alternate, zh), 128 & qU) {
+                   TU = void 0;
+                   var lU = zh.ref;
+                   if (null !== lU) {
+                     var RU = zh.stateNode;
+                     zh.tag, TU = RU, "function" === typeof lU ? lU(TU) : lU.current = TU
+                   }
+                 }
+                 zh = zh.nextEffect
+               }
+             } catch (FU) {
+ ... (93 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/main.js` (Changed code · before: `L3886` → after: `L8200-L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8200-L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8200-L8207) · [Before (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3886)

```diff
-               ED && (ED = Fk(ED), HE(DD.stateNode, DD.type, ED))
+               if ("function" === typeof aU.type.getDerivedStateFromError || "function" === typeof EU.componentDidCatch && (null === Yh || !Yh.has(EU))) {
+                 var cU = os(aU, UU = Qs(pU, UU), 1);
+                 if (Sd(aU, cU), cU = gh(), null !== (aU = Oh(aU, 1))) HE(aU, 1, cU), UD(aU, cU);
+                 else if ("function" === typeof EU.componentDidCatch && (null === Yh || !Yh.has(EU))) try {
+                   EU.componentDidCatch(pU, UU)
+                 } catch (XU) {}
+                 break
+               }
```

#### 190. `bundles/bloxd.io/main.js` (Changed code · before: `L3888-L3938` → after: `L8209-L8278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8209-L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8209-L8278) · [Before (L3888-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3888-L3938)

```diff
-           }
- 
-           function BE(DD) {
-             QE ? rE ? rE.push(DD) : rE = [DD] : QE = DD
-           }
- 
-           function JE() {
-             if (QE) {
-               var DD = QE,
-                 ED = rE;
-               if (rE = QE = null, qE(DD), ED)
-                 for (DD = 0; DD < ED.length; DD++) qE(ED[DD])
-             }
-           }
- 
-           function RE(DD, ED) {
- ... (35 more removed lines; see GitHub link above)
+             aU = aU.return
+           }
+       }
+ 
+       function FD(UU, pU, aU) {
+         var EU = UU.pingCache;
+         null !== EU && EU.delete(pU), pU = gh(), UU.pingedLanes |= UU.suspendedLanes & aU, Kh === UU && (bh & aU) === aU && (4 === Th || 3 === Th && (62914560 & bh) === bh && 500 > Vd() - Ph ? hD(UU, 0) : Rh |= aU), UD(UU, pU)
+       }
+ 
+       function PD(UU, pU) {
+         var aU = UU.stateNode;
+         null !== aU && aU.delete(pU), 0 === (pU = 0) && (0 === (2 & (pU = UU.mode)) ? pU = 1 : 0 === (4 & pU) ? pU = 99 === bd() ? 1 : 2 : (0 === Jh && (Jh = Wh), 0 === (pU = XE(62914560 & ~Jh)) && (pU = 4194304))), aU = gh(), null !== (UU = Oh(UU, pU)) && (HE(UU, pU, aU), UD(UU, … [truncated]
+       }
+ 
+       function ID(UU, pU, aU, EU) {
+         this.tag = UU, this.key = aU, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = pU, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, th … [truncated]
+ ... (54 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/main.js` (Changed code · before: `L3940-L3941` → after: `L8280-L8294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8280-L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8280-L8294) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3940-L3941)

```diff
-               default:
-                 DD = !1
+               case zU:
+                 HU = 9;
+                 break UU;
+               case BU:
+                 HU = 11;
+                 break UU;
+               case NU:
+                 HU = 14;
+                 break UU;
+               case LU:
+                 HU = 16, EU = null;
+                 break UU;
+               case GU:
+                 HU = 22;
+                 break UU
```

#### 192. `bundles/bloxd.io/main.js` (Changed code · before: `L3943-L3952` → after: `L8296-L8352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8296-L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8296-L8352) · [Before (L3943-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3943-L3952)

```diff
-             if (DD) return null;
-             if (aD && "function" !== typeof aD) throw Error(TD(231, ED, typeof aD));
-             return aD
-           }
-           var lE = !1;
-           if (uD) try {
-             var hE = {};
-             Object.defineProperty(hE, "passive", {
-               get: function() {
-                 lE = !0
+             throw Error(dU(130, null == UU ? UU : typeof UU, ""))
+         }
+         return (pU = ZD(HU, aU, pU, cU)).elementType = UU, pU.type = EU, pU.lanes = XU, pU
+       }
+ 
+       function YD(UU, pU, aU, EU) {
+         return (UU = ZD(7, UU, EU, pU)).lanes = aU, UU
+       }
+ 
+       function ND(UU, pU, aU, EU) {
+         return (UU = ZD(23, UU, EU, pU)).elementType = jU, UU.lanes = aU, UU
+       }
+ 
+       function LD(UU, pU, aU) {
+         return (UU = ZD(6, UU, null, pU)).lanes = aU, UU
+       }
+ ... (41 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/main.js` (Changed code · before: `L3954-L3956` → after: `L8354-L8356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8354-L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8354-L8356) · [Before (L3954-L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3954-L3956)

```diff
-             }), window.addEventListener("test", hE, hE), window.removeEventListener("test", hE, hE)
-           } catch (eE) {
-             lE = !1
+               sU = sU.return
+             } while (null !== sU);
+             throw Error(dU(171))
```

#### 194. `bundles/bloxd.io/main.js` (Changed code · before: `L3958-L3964` → after: `L8358-L8418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8358-L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8358-L8418) · [Before (L3958-L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3958-L3964)

```diff
- 
-           function YE(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-             var sD = Array.prototype.slice.call(arguments, 3);
-             try {
-               ED.apply(aD, sD)
-             } catch (ID) {
-               this.onError(ID)
+           if (1 === aU.tag) {
+             var hU = aU.type;
+             if (eX(hU)) {
+               aU = JX(aU, hU, sU);
+               break UU
+             }
+           }
+           aU = sU
+         }
+         else aU = LX;
+         return null === pU.context ? pU.context = aU : pU.pendingContext = aU, (pU = Gd(XU, HU)).payload = {
+           element: UU
+         }, null !== (EU = void 0 === EU ? null : EU) && (pU.callback = EU), Sd(cU, pU), wh(cU, HU, XU), HU
+       }
+ 
+       function eD(UU) {
+ ... (45 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/main.js` (Changed code · before: `L3967-L3990` → after: `L8421-L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8421-L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8421-L8427) · [Before (L3967-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3967-L3990)

```diff
-           var UE = !1,
-             pE = null,
-             gE = !1,
-             ZE = null,
-             OE = {
-               onError: function(DD) {
-                 UE = !0, pE = DD
-               }
-             };
- 
-           function dE(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-             UE = !1, pE = null, YE.apply(OE, arguments)
-           }
- 
-           function Da(DD) {
-             var ED = DD,
- ... (8 more removed lines; see GitHub link above)
+           jD(pU, dU, UU, cU)
+         } else {
+           if (XU = aU._reactRootContainer = kD(aU, EU), dU = XU._internalRoot, "function" === typeof cU) {
+             var sU = cU;
+             cU = function() {
+               var UU = eD(dU);
+               sU.call(UU)
```

#### 196. `bundles/bloxd.io/main.js` (Changed code · before: `L3994-L3998` → after: `L8430-L8481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8430-L8481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8430-L8481) · [Before (L3994-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L3994-L3998)

```diff
- 
-           function Ea(DD) {
-             if (13 === DD.tag) {
-               var ED = DD.memoizedState;
-               if (null === ED && (null !== (DD = DD.alternate) && (ED = DD.memoizedState)), null !== ED) return ED.dehydrated
+           dD((function() {
+             jD(pU, dU, UU, cU)
+           }))
+         }
+         return eD(dU)
+       }
+ 
+       function gD(UU, pU) {
+         var aU = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!yD(pU)) throw Error(dU(200));
+         return iD(UU, pU, null, aU)
+       }
+       xh = function(UU, pU, aU) {
+         var EU = pU.lanes;
+         if (null !== UU)
+           if (UU.memoizedProps !== pU.pendingProps || SX.current) ns = !0;
+ ... (36 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/main.js` (Changed code · before: `L4000-L4004` → after: `L8483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8483) · [Before (L4000-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4000-L4004)

```diff
-             return null
-           }
- 
-           function aa(DD) {
-             if (Da(DD) !== DD) throw Error(TD(188))
+             ns = 0 !== (16384 & UU.flags)
```

#### 198. `bundles/bloxd.io/main.js` (Changed code · before: `L4006-L4031` → after: `L8485-L8560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8485-L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8485-L8560) · [Before (L4006-L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4006-L4031)

```diff
- 
-           function ca(DD) {
-             if (DD = function(DD) {
-                 var ED = DD.alternate;
-                 if (!ED) {
-                   if (null === (ED = Da(DD))) throw Error(TD(188));
-                   return ED !== DD ? null : DD
-                 }
-                 for (var aD = DD, cD = ED;;) {
-                   var mD = aD.return;
-                   if (null === mD) break;
-                   var kD = mD.alternate;
-                   if (null === kD) {
-                     if (null !== (cD = mD.return)) {
-                       aD = cD;
-                       continue
- ... (10 more removed lines; see GitHub link above)
+         else ns = !1;
+         switch (pU.lanes = 0, pU.tag) {
+           case 2:
+             if (EU = pU.type, null !== UU && (UU.alternate = null, pU.alternate = null, pU.flags |= 2), UU = pU.pendingProps, cU = jX(pU, GX.current), Bd(pU, aU), cU = NH(null, pU, EU, UU, cU, aU), pU.flags |= 1, "object" === typeof cU && null !== cU && "function" === typeof cU.r … [truncated]
+               if (pU.tag = 1, pU.memoizedState = null, pU.updateQueue = null, eX(EU)) {
+                 var XU = !0;
+                 yX(pU)
+               } else XU = !1;
+               pU.memoizedState = null !== cU.state && void 0 !== cU.state ? cU.state : null, Nd(pU);
+               var HU = EU.getDerivedStateFromProps;
+               "function" === typeof HU && td(pU, EU, HU, UU), cU.updater = Jd, pU.stateNode = cU, cU._reactInternals = pU, gd(pU, EU, UU, aU), pU = Ws(null, pU, EU, !0, XU, aU)
+             } else pU.tag = 0, Ms(null, pU, cU, aU), pU = pU.child;
+             return pU;
+           case 16:
+             cU = pU.elementType;
+             UU: {
+ ... (60 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/main.js` (Changed code · before: `L4033-L4042` → after: `L8562-L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8562-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8562-L8572) · [Before (L4033-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4033-L4042)

```diff
-                   if (aD.return !== cD.return) aD = mD, cD = kD;
-                   else {
-                     for (var vD = !1, nD = mD.child; nD;) {
-                       if (nD === aD) {
-                         vD = !0, aD = mD, cD = kD;
-                         break
-                       }
-                       if (nD === cD) {
-                         vD = !0, cD = mD, aD = kD;
-                         break
+                 } else
+                   for (null !== (sU = pU.child) && (sU.return = pU); null !== sU;) {
+                     var hU = sU.dependencies;
+                     if (null !== hU) {
+                       HU = sU.child;
+                       for (var DU = hU.firstContext; null !== DU;) {
+                         if (DU.context === EU && 0 !== (DU.observedBits & XU)) {
+                           1 === sU.tag && ((DU = Gd(-1, aU & -aU)).tag = 2, Sd(sU, DU)), sU.lanes |= aU, null !== (DU = sU.alternate) && (DU.lanes |= aU), zd(sU.return, aU), hU.lanes |= aU;
+                           break
+                         }
+                         DU = DU.next
```

#### 200. `bundles/bloxd.io/main.js` (Changed code · before: `L4044-L4047` → after: `L8574-L8577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8574-L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8574-L8577) · [Before (L4044-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4044-L4047)

```diff
-                       nD = nD.sibling
-                     }
-                     if (!vD) {
-                       for (nD = kD.child; nD;) {
+                     } else HU = 10 === sU.tag && sU.type === pU.type ? null : sU.child;
+                     if (null !== HU) HU.return = sU;
+                     else
+                       for (HU = sU; null !== HU;) {
```

#### 201. `bundles/bloxd.io/main.js` (Changed code · before: `L4049` → after: `L8579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8579) · [Before (L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4049)

```diff
-                           vD = !0, aD = kD, cD = mD;
+                           HU = null;
```

#### 202. `bundles/bloxd.io/main.js` (Changed code · before: `L4052-L4053` → after: `L8582-L8583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8582-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8582-L8583) · [Before (L4052-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4052-L4053)

```diff
-                         if (nD === cD) {
-                           vD = !0, cD = kD, aD = mD;
+                         if (null !== (sU = HU.sibling)) {
+                           sU.return = HU.return, HU = sU;
```

#### 203. `bundles/bloxd.io/main.js` (Changed code · before: `L4056` → after: `L8586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8586) · [Before (L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4056)

```diff
-                         nD = nD.sibling
+                         HU = HU.return
```

#### 204. `bundles/bloxd.io/main.js` (Changed code · before: `L4058-L4059` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8588) · [Before (L4058-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4058-L4059)

```diff
-                       if (!vD) throw Error(TD(189))
-                     }
+                     sU = HU
```

#### 205. `bundles/bloxd.io/main.js` (Changed code · before: `L4061-L4073` → after: `L8590-L8639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8590-L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8590-L8639) · [Before (L4061-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4061-L4073)

```diff
-                   if (aD.alternate !== cD) throw Error(TD(190))
-                 }
-                 if (3 !== aD.tag) throw Error(TD(188));
-                 return aD.stateNode.current === aD ? DD : ED
-               }(DD), !DD) return null;
-             for (var ED = DD;;) {
-               if (5 === ED.tag || 6 === ED.tag) return ED;
-               if (ED.child) ED.child.return = ED, ED = ED.child;
-               else {
-                 if (ED === DD) break;
-                 for (; !ED.sibling;) {
-                   if (!ED.return || ED.return === DD) return null;
-                   ED = ED.return
+               Ms(UU, pU, cU.children, aU),
+               pU = pU.child
+             }
+             return pU;
+           case 9:
+             return cU = pU.type, EU = (XU = pU.pendingProps).children, Bd(pU, aU), EU = EU(cU = ud(cU, XU.unstable_observedBits)), pU.flags |= 1, Ms(UU, pU, EU, aU), pU.child;
+           case 14:
+             return XU = ld(cU = pU.type, pU.pendingProps), Vs(UU, pU, cU, XU = ld(cU.type, XU), EU, aU);
+           case 15:
+             return bs(UU, pU, pU.type, pU.pendingProps, EU, aU);
+           case 17:
+             return EU = pU.type, cU = pU.pendingProps, cU = pU.elementType === EU ? cU : ld(EU, cU), null !== UU && (UU.alternate = null, pU.alternate = null, pU.flags |= 2), pU.tag = 1, eX(EU) ? (UU = !0, yX(pU)) : UU = !1, Bd(pU, aU), kd(pU, EU, cU), gd(pU, EU, cU, aU), Ws(null … [truncated]
+           case 19:
+             return Ns(UU, pU, aU);
+           case 23:
+           case 24:
+ ... (34 more added lines; see GitHub link above)
```

#### 206. `bundles/bloxd.io/main.js` (Changed code · before: `L4079-L4084` → after: `L8699-L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8699-L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8699-L8774) · [Before (L4079-L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4079-L4084)

```diff
-           }
- 
-           function ma(DD, ED) {
-             for (var aD = DD.alternate; null !== ED;) {
-               if (ED === DD || ED === aD) return !0;
-               ED = ED.return
+           },
+           findHostInstancesForRefresh: null,
+           scheduleRefresh: null,
+           scheduleRoot: null,
+           setRefreshHandler: null,
+           getCurrentFiber: null
+         };
+       if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
+         var Uv = __REACT_DEVTOOLS_GLOBAL_HOOK__;
+         if (!Uv.isDisabled && Uv.supportsFiber) try {
+           oX = Uv.inject(OD), gX = Uv
+         } catch (qp) {}
+       }
+       pU.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = mD, pU.createPortal = gD, pU.findDOMNode = function(UU) {
+         if (null == UU) return null;
+         if (1 === UU.nodeType) return UU;
+ ... (60 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/main.js` (Changed code · before: `L4086-L4104` → after: `L8776-L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8776-L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8776-L8856) · [Before (L4086-L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4086-L4104)

```diff
-             return !1
-           }
-           var ka, Ta, va, na, sa = !1,
-             Ia = [],
-             ua = null,
-             ya = null,
-             Sa = null,
-             Ca = new Map,
-             Fa = new Map,
-             ja = [],
-             Va = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ") … [truncated]
- 
-           function ea(DD, ED, aD, cD, mD) {
-             return {
-               blockedOn: DD,
-               domEventName: ED,
- ... (3 more removed lines; see GitHub link above)
+           };
+         aU = function(UU) {
+           null !== hU ? setTimeout(aU, 0, UU) : (hU = UU, setTimeout(vU, 0))
+         }, EU = function(UU, pU) {
+           DU = setTimeout(UU, pU)
+         }, cU = function() {
+           clearTimeout(DU)
+         }, pU.unstable_shouldYield = function() {
+           return !1
+         }, XU = pU.unstable_forceFrameRate = function() {}
+       } else {
+         var AU = window.setTimeout,
+           nU = window.clearTimeout;
+         if ("undefined" !== typeof console) {
+           var MU = window.cancelAnimationFrame;
+           "function" !== typeof window.requestAnimationFrame && console.error("This browser doesn't support requestAnimationFrame. Make sure that you load a polyfill in older browsers. https://reactjs.org/link/react-polyfills"), "function" !== typeof MU && console.error("This bro … [truncated]
+ ... (65 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/main.js` (Changed code · before: `L4107-L4129` → after: `L8859-L8893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8859-L8893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8859-L8893) · [Before (L4107-L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4107-L4129)

```diff
- 
-           function ba(DD, ED) {
-             switch (DD) {
-               case "focusin":
-               case "focusout":
-                 ua = null;
-                 break;
-               case "dragenter":
-               case "dragleave":
-                 ya = null;
-                 break;
-               case "mouseover":
-               case "mouseout":
-                 Sa = null;
-                 break;
-               case "pointerover":
- ... (7 more removed lines; see GitHub link above)
+           return pU
+         }
+         return null
+       }
+ 
+       function RU(UU, pU) {
+         var aU = UU.sortIndex - pU.sortIndex;
+         return 0 !== aU ? aU : UU.id - pU.id
+       }
+       var FU = [],
+         PU = [],
+         IU = 1,
+         ZU = null,
+         xU = 3,
+         zU = !1,
+         BU = !1,
+ ... (19 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/main.js` (Changed code · before: `L4132-L4133` → after: `L8897-L8908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8897-L8908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8897-L8908) · [Before (L4132-L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4132-L4133)

```diff
-           function Wa(DD, ED, aD, cD, mD, kD) {
-             return null === DD || DD.nativeEvent !== kD ? (DD = ea(ED, aD, cD, mD, kD), null !== ED && (null !== (ED = Sk(ED)) && Ta(ED)), DD) : (DD.eventSystemFlags |= cD, ED = DD.targetContainers, null !== mD && -1 === ED.indexOf(mD) && ED.push(mD), DD)
+       function LU(UU, aU) {
+         BU = !1, uU && (uU = !1, cU()), zU = !0;
+         var XU = xU;
+         try {
+           for (YU(aU), ZU = qU(FU); null !== ZU && (!(ZU.expirationTime > aU) || UU && !pU.unstable_shouldYield());) {
+             var dU = ZU.callback;
+             if ("function" === typeof dU) {
+               ZU.callback = null, xU = ZU.priorityLevel;
+               var HU = dU(ZU.expirationTime <= aU);
+               aU = pU.unstable_now(), "function" === typeof HU ? ZU.callback = HU : ZU === qU(FU) && lU(FU), YU(aU)
+             } else lU(FU);
+             ZU = qU(FU)
```

#### 210. `bundles/bloxd.io/main.js` (Changed code · before: `L4135-L4149` → after: `L8910-L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L8910-L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L8910-L8998) · [Before (L4135-L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4135-L4149)

```diff
- 
-           function wa(DD) {
-             var ED = yk(DD.target);
-             if (null !== ED) {
-               var aD = Da(ED);
-               if (null !== aD)
-                 if (13 === (ED = aD.tag)) {
-                   if (null !== (ED = Ea(aD))) return DD.blockedOn = ED, void na(DD.lanePriority, (function() {
-                     kD.unstable_runWithPriority(DD.priority, (function() {
-                       va(aD)
-                     }))
-                   }))
-                 } else if (3 === ED && aD.stateNode.hydrate) return void(DD.blockedOn = 3 === aD.tag ? aD.stateNode.containerInfo : null)
-             }
-             DD.blockedOn = null
+           if (null !== ZU) var sU = !0;
+           else {
+             var hU = qU(PU);
+             null !== hU && EU(NU, hU.startTime - aU), sU = !1
+           }
+           return sU
+         } finally {
+           ZU = null, xU = XU, zU = !1
+         }
+       }
+       var GU = XU;
+       pU.unstable_IdlePriority = 5, pU.unstable_ImmediatePriority = 1, pU.unstable_LowPriority = 4, pU.unstable_NormalPriority = 3, pU.unstable_Profiling = null, pU.unstable_UserBlockingPriority = 2, pU.unstable_cancelCallback = function(UU) {
+         UU.callback = null
+       }, pU.unstable_continueExecution = function() {
+         BU || zU || (BU = !0, aU(LU))
+       }, pU.unstable_getCurrentPriorityLevel = function() {
+ ... (73 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/main.js` (Changed code · before: `L4151-L4157` → after: `L9000-L9290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9000-L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9000-L9290) · [Before (L4151-L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4151-L4157)

```diff
- 
-           function Ma(DD) {
-             if (null !== DD.blockedOn) return !1;
-             for (var ED = DD.targetContainers; 0 < ED.length;) {
-               var aD = kc(DD.domEventName, DD.eventSystemFlags, ED[0], DD.nativeEvent);
-               if (null !== aD) return null !== (ED = Sk(aD)) && Ta(ED), DD.blockedOn = aD, !1;
-               ED.shift()
+         }
+       }
+     }, , (UU, pU, aU) => {
+       aU.r(pU), aU.d(pU, {
+         canSearchBrowserSettings: () => RU,
+         compliance: () => QU,
+         featureFlags: () => eU,
+         getBrowserDebugInfo: () => rU,
+         getBrowserFamily: () => pp,
+         getBrowserName: () => TU,
+         getBrowserVersion: () => fU,
+         getDeviceDefaultPixelScale: () => kU,
+         getGamePlatformScope: () => IU,
+         getGpuVendor: () => ap,
+         getOperatingSystem: () => ZU,
+         getOperatingSystemVersion: () => qU,
+ ... (275 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/main.js` (Changed code · before: `L4159-L4160` → after: `L9292-L9296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9292-L9296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9292-L9296) · [Before (L4159-L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4159-L4160)

```diff
-             return !0
-           }
+             const XU = pU + aU[0],
+               dU = UU[XU];
+             return dU ? cU = dU : (cU = Dp.kGdYVv(cU), UU[XU] = cU), cU
+           }, Dp(UU, pU)
+         }
```

#### 213. `bundles/bloxd.io/main.js` (Changed code · before: `L4162-L4163` → after: `L9298-L9310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9298-L9310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9298-L9310) · [Before (L4162-L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4162-L4163)

```diff
-           function Aa(DD, ED, aD) {
-             Ma(DD) && aD.delete(ED)
+         function vp() {
+           const UU = ["ody0u2TSD2PV", "ndeXmZeZwwPcALHO", "ntiYmZa2rNvIvhrN", "ndu0mtK2ne92qKnczG", "mJGZntiWnw54EfjUCW", "ntDuBKz3s20", "mZC5oda4nenxzKPIza", "mtuYExPbsurH", "mJeWnZHpvK5LBLu"];
+           return (vp = function() {
+             return UU
+           })()
+         }! function(UU) {
+           const pU = Dp,
+             aU = UU();
+           for (;;) try {
+             if (827390 === -parseInt(pU(164)) / 1 * (-parseInt(pU(168)) / 2) + parseInt(pU(165)) / 3 + parseInt(pU(162)) / 4 + -parseInt(pU(163)) / 5 + parseInt(pU(170)) / 6 + -parseInt(pU(169)) / 7 * (parseInt(pU(166)) / 8) + -parseInt(pU(167)) / 9) break;
+             aU.push(aU.shift())
+           } catch (EU) {
+             aU.push(aU.shift())
```

#### 214. `bundles/bloxd.io/main.js` (Changed code · before: `L4165-L4181` → after: `L9312-L9319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9312-L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9312-L9319) · [Before (L4165-L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4165-L4181)

```diff
- 
-           function Pa() {
-             for (sa = !1; 0 < Ia.length;) {
-               var DD = Ia[0];
-               if (null !== DD.blockedOn) {
-                 null !== (DD = Sk(DD.blockedOn)) && ka(DD);
-                 break
-               }
-               for (var ED = DD.targetContainers; 0 < ED.length;) {
-                 var aD = kc(DD.domEventName, DD.eventSystemFlags, ED[0], DD.nativeEvent);
-                 if (null !== aD) {
-                   DD.blockedOn = aD;
-                   break
-                 }
-                 ED.shift()
-               }
- ... (1 more removed lines; see GitHub link above)
+         }(vp);
+         const Ap = UU => {
+             var pU;
+             UU = null !== (pU = UU) && void 0 !== pU ? pU : "";
+             let aU = "";
+             for (let cU = 0; cU < 10; cU++) {
+               var EU;
+               aU += (null !== (EU = UU[cU]) && void 0 !== EU ? EU : cU.toString()).charCodeAt(0).toString(32)
```

#### 215. `bundles/bloxd.io/main.js` (Changed code · before: `L4183-L4184` → after: `L9321-L9611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9321-L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9321-L9611) · [Before (L4183-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4183-L4184)

```diff
-             null !== ua && Ma(ua) && (ua = null), null !== ya && Ma(ya) && (ya = null), null !== Sa && Ma(Sa) && (Sa = null), Ca.forEach(Aa), Fa.forEach(Aa)
-           }
+             return aU
+           },
+           np = aU(956).shouldUseUkPrivacyPolicy;
+         QU = Ap(nU.siteUsed) + "_" + Ap(nU.subsiteUsed) + "_" + (np() ? "eu-gdpr" : "non-eu") + "_secure=" + window.isSecureContext
+       }
+     }, , , , , , function(UU) {
+       UU.exports = function(UU) {
+         var pU = {};
+ 
+         function aU(EU) {
+           if (pU[EU]) return pU[EU].exports;
+           var cU = pU[EU] = {
+             i: EU,
+             l: !1,
+             exports: {}
+           };
+ ... (275 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/main.js` (Changed code · before: `L4187` → after: `L9614-L9617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9614-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9614-L9617) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4187)

```diff
-             DD.blockedOn === ED && (DD.blockedOn = null, sa || (sa = !0, kD.unstable_scheduleCallback(kD.unstable_NormalPriority, Pa)))
+             for (var aU = 0; aU < pU.length; aU++) {
+               var EU = pU[aU];
+               EU.enumerable = EU.enumerable || !1, EU.configurable = !0, "value" in EU && (EU.writable = !0), Object.defineProperty(UU, EU.key, EU)
+             }
```

#### 217. `bundles/bloxd.io/main.js` (Changed code · before: `L4189-L4198` → after: `L9619-L9630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9619-L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9619-L9630) · [Before (L4189-L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4189-L4198)

```diff
- 
-           function Ga(DD) {
-             function ED(ED) {
-               return Na(ED, DD)
-             }
-             if (0 < Ia.length) {
-               Na(Ia[0], DD);
-               for (var aD = 1; aD < Ia.length; aD++) {
-                 var cD = Ia[aD];
-                 cD.blockedOn === DD && (cD.blockedOn = null)
+           var HU = function() {
+             function UU() {}
+             var pU, aU, EU;
+             return UU.getParser = function(UU, pU) {
+               if (void 0 === pU && (pU = !1), "string" != typeof UU) throw new Error("UserAgent should be a string");
+               return new cU.default(UU, pU)
+             }, UU.parse = function(UU) {
+               return new cU.default(UU).getResult()
+             }, pU = UU, EU = [{
+               key: "BROWSER_MAP",
+               get: function() {
+                 return XU.BROWSER_MAP
```

#### 218. `bundles/bloxd.io/main.js` (Changed code · before: `L4200-L4299` → after: `L9632-L9657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9632-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9632-L9657) · [Before (L4200-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4200-L4299)

```diff
-             }
-             for (null !== ua && Na(ua, DD), null !== ya && Na(ya, DD), null !== Sa && Na(Sa, DD), Ca.forEach(ED), Fa.forEach(ED), aD = 0; aD < ja.length; aD++)(cD = ja[aD]).blockedOn === DD && (cD.blockedOn = null);
-             for (; 0 < ja.length && null === (aD = ja[0]).blockedOn;) wa(aD), null === aD.blockedOn && ja.shift()
-           }
- 
-           function ta(DD, ED) {
-             var aD = {};
-             return aD[DD.toLowerCase()] = ED.toLowerCase(), aD["Webkit" + DD] = "webkit" + ED, aD["Moz" + DD] = "moz" + ED, aD
-           }
-           var Ka = {
-               animationend: ta("Animation", "AnimationEnd"),
-               animationiteration: ta("Animation", "AnimationIteration"),
-               animationstart: ta("Animation", "AnimationStart"),
-               transitionend: ta("Transition", "TransitionEnd")
-             },
-             Ha = {},
- ... (84 more removed lines; see GitHub link above)
+             }, {
+               key: "ENGINE_MAP",
+               get: function() {
+                 return XU.ENGINE_MAP
+               }
+             }, {
+               key: "OS_MAP",
+               get: function() {
+                 return XU.OS_MAP
+               }
+             }, {
+               key: "PLATFORMS_MAP",
+               get: function() {
+                 return XU.PLATFORMS_MAP
+               }
+             }], (aU = null) && dU(pU.prototype, aU), EU && dU(pU, EU), UU
+ ... (10 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/main.js` (Changed code · before: `L4302-L4328` → after: `L9660-L9661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9660-L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9660-L9661) · [Before (L4302-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4302-L4328)

```diff
-             for (var ED = [], aD = 0; 31 > aD; aD++) ED.push(DD);
-             return ED
-           }
- 
-           function pa(DD, ED, aD) {
-             DD.pendingLanes |= ED;
-             var cD = ED - 1;
-             DD.suspendedLanes &= cD, DD.pingedLanes &= cD, (DD = DD.eventTimes)[ED = 31 - ga(ED)] = aD
-           }
-           var ga = Math.clz32 ? Math.clz32 : function(DD) {
-               return 0 === DD ? 32 : 31 - (Za(DD) / Oa | 0) | 0
-             },
-             Za = Math.log,
-             Oa = Math.LN2;
-           var da = kD.unstable_UserBlockingPriority,
-             Dc = kD.unstable_runWithPriority,
- ... (11 more removed lines; see GitHub link above)
+             return UU && UU.__esModule ? UU : {
+               default: UU
```

#### 220. `bundles/bloxd.io/main.js` (Changed code · before: `L4331-L4364` → after: `L9664-L9768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9664-L9768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9664-L9768) · [Before (L4331-L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4331-L4364)

```diff
- 
-           function cc(DD, ED, aD, cD) {
-             Dc(da, mc.bind(null, DD, ED, aD, cD))
-           }
- 
-           function mc(DD, ED, aD, cD) {
-             var mD;
-             if (Ec)
-               if ((mD = 0 === (4 & ED)) && 0 < Ia.length && -1 < Va.indexOf(DD)) DD = ea(null, DD, ED, aD, cD), Ia.push(DD);
-               else {
-                 var kD = kc(DD, ED, aD, cD);
-                 if (null === kD) mD && ba(DD, cD);
-                 else {
-                   if (mD) {
-                     if (-1 < Va.indexOf(DD)) return DD = ea(kD, DD, ED, aD, cD), void Ia.push(DD);
-                     if (function(DD, ED, aD, cD, mD) {
- ... (18 more removed lines; see GitHub link above)
+           var hU = function() {
+             function UU(UU, pU) {
+               if (void 0 === pU && (pU = !1), null == UU || "" === UU) throw new Error("UserAgent parameter can't be empty");
+               this._ua = UU, this.parsedResult = {}, !0 !== pU && this.parse()
+             }
+             var pU = UU.prototype;
+             return pU.getUA = function() {
+               return this._ua
+             }, pU.test = function(UU) {
+               return UU.test(this._ua)
+             }, pU.parseBrowser = function() {
+               var UU = this;
+               this.parsedResult.browser = {};
+               var pU = HU.default.find(EU.default, (function(pU) {
+                 if ("function" == typeof pU.test) return pU.test(UU);
+                 if (pU.test instanceof Array) return pU.test.some((function(pU) {
+ ... (89 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/main.js` (Changed code · before: `L4367-L4382` → after: `L9771-L9776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9771-L9776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9771-L9776) · [Before (L4367-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4367-L4382)

```diff
-           }
- 
-           function kc(DD, ED, aD, cD) {
-             var mD = KE(cD);
-             if (null !== (mD = yk(mD))) {
-               var kD = Da(mD);
-               if (null === kD) mD = null;
-               else {
-                 var TD = kD.tag;
-                 if (13 === TD) {
-                   if (null !== (mD = Ea(kD))) return mD;
-                   mD = null
-                 } else if (3 === TD) {
-                   if (kD.stateNode.hydrate) return 3 === kD.tag ? kD.stateNode.containerInfo : null;
-                   mD = null
-                 } else kD !== mD && (mD = null)
+               if (XU > 0) {
+                 var AU = Object.keys(cU),
+                   nU = HU.default.find(AU, (function(UU) {
+                     return pU.isBrowser(UU, !0)
+                   }));
+                 if (void 0 !== nU) return this.compareVersion(cU[nU])
```

#### 222. `bundles/bloxd.io/main.js` (Changed code · before: `L4384-L4443` → after: `L9778-L9810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9778-L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9778-L9810) · [Before (L4384-L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4384-L4443)

```diff
-             }
-             return lm(DD, ED, cD, mD, aD), null
-           }
-           var Tc = null,
-             vc = null,
-             nc = null;
- 
-           function sc() {
-             if (nc) return nc;
-             var DD, ED, aD = vc,
-               cD = aD.length,
-               mD = "value" in Tc ? Tc.value : Tc.textContent,
-               kD = mD.length;
-             for (DD = 0; DD < cD && aD[DD] === mD[DD]; DD++);
-             var TD = cD - DD;
-             for (ED = 1; ED <= TD && aD[cD - ED] === mD[kD - ED]; ED++);
- ... (44 more removed lines; see GitHub link above)
+             }, pU.isBrowser = function(UU, pU) {
+               void 0 === pU && (pU = !1);
+               var aU = this.getBrowserName().toLowerCase(),
+                 EU = UU.toLowerCase(),
+                 cU = HU.default.getBrowserTypeByAlias(EU);
+               return pU && cU && (EU = cU.toLowerCase()), EU === aU
+             }, pU.compareVersion = function(UU) {
+               var pU = [0],
+                 aU = UU,
+                 EU = !1,
+                 cU = this.getBrowserVersion();
+               if ("string" == typeof cU) return ">" === UU[0] || "<" === UU[0] ? (aU = UU.substr(1), "=" === UU[1] ? (EU = !0, aU = UU.substr(2)) : pU = [], ">" === UU[0] ? pU.push(1) : pU.push(-1)) : "=" === UU[0] ? aU = UU.substr(1) : "~" === UU[0] && (EU = !0, aU = UU.substr(1 … [truncated]
+             }, pU.isOS = function(UU) {
+               return this.getOSName(!0) === String(UU).toLowerCase()
+             }, pU.isPlatform = function(UU) {
+               return this.getPlatformType(!0) === String(UU).toLowerCase()
+ ... (17 more added lines; see GitHub link above)
```

#### 223. `bundles/bloxd.io/main.js` (Changed code · before: `L4445-L4472` → after: `L9812-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9812-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9812-L9820) · [Before (L4445-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4445-L4472)

```diff
-             ec = Sc(Vc),
-             bc = mD({}, Vc, {
-               view: 0,
-               detail: 0
-             }),
-             Wc = Sc(bc),
-             wc = mD({}, bc, {
-               screenX: 0,
-               screenY: 0,
-               clientX: 0,
-               clientY: 0,
-               pageX: 0,
-               pageY: 0,
-               ctrlKey: 0,
-               shiftKey: 0,
-               altKey: 0,
- ... (12 more removed lines; see GitHub link above)
+             XU = /version\/(\d+(\.?_?\d+)+)/i,
+             dU = [{
+               test: [/googlebot/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Googlebot"
+                   },
+                   aU = cU.default.getFirstMatch(/googlebot\/(\d+(\.\d+))/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 224. `bundles/bloxd.io/main.js` (Changed code · before: `L4474-L4489` → after: `L9822-L9829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9822-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9822-L9829) · [Before (L4474-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4474-L4489)

```diff
-             }),
-             Mc = Sc(wc),
-             Ac = Sc(mD({}, wc, {
-               dataTransfer: 0
-             })),
-             Pc = Sc(mD({}, bc, {
-               relatedTarget: 0
-             })),
-             Nc = Sc(mD({}, Vc, {
-               animationName: 0,
-               elapsedTime: 0,
-               pseudoElement: 0
-             })),
-             Gc = mD({}, Vc, {
-               clipboardData: function(DD) {
-                 return "clipboardData" in DD ? DD.clipboardData : window.clipboardData
+             }, {
+               test: [/opera/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Opera"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
```

#### 225. `bundles/bloxd.io/main.js` (Changed code · before: `L4491-L4587` → after: `L9831-L9838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9831-L9838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9831-L9838) · [Before (L4491-L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4491-L4587)

```diff
-             }),
-             tc = Sc(Gc),
-             Kc = Sc(mD({}, Vc, {
-               data: 0
-             })),
-             Hc = {
-               Esc: "Escape",
-               Spacebar: " ",
-               Left: "ArrowLeft",
-               Up: "ArrowUp",
-               Right: "ArrowRight",
-               Down: "ArrowDown",
-               Del: "Delete",
-               Win: "OS",
-               Menu: "ContextMenu",
-               Apps: "ContextMenu",
- ... (81 more removed lines; see GitHub link above)
+             }, {
+               test: [/opr\/|opios/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Opera"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:opr|opios)[\s/](\S+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 226. `bundles/bloxd.io/main.js` (Changed code · before: `L4589-L4707` → after: `L9840-L9847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9840-L9847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9840-L9847) · [Before (L4589-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4589-L4707)

```diff
-             }),
-             Rc = Sc(Jc),
-             Xc = Sc(mD({}, wc, {
-               pointerId: 0,
-               width: 0,
-               height: 0,
-               pressure: 0,
-               tangentialPressure: 0,
-               tiltX: 0,
-               tiltY: 0,
-               twist: 0,
-               pointerType: 0,
-               isPrimary: 0
-             })),
-             oc = Sc(mD({}, bc, {
-               touches: 0,
- ... (103 more removed lines; see GitHub link above)
+             }, {
+               test: [/SamsungBrowser/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Samsung Internet for Android"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
```

#### 227. `bundles/bloxd.io/main.js` (Changed code · before: `L4709-L4728` → after: `L9849-L9856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9849-L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9849-L9856) · [Before (L4709-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4709-L4728)

```diff
-               sm = Im
-             } else sm = !1;
-             nm = sm && (!document.documentMode || 9 < document.documentMode)
-           }
- 
-           function ym() {
-             am && (am.detachEvent("onpropertychange", Sm), cm = am = null)
-           }
- 
-           function Sm(DD) {
-             if ("value" === DD.propertyName && km(cm)) {
-               var ED = [];
-               if (Em(ED, cm, DD, KE(DD)), DD = mm, xE) DD(ED);
-               else {
-                 xE = !0;
-                 try {
- ... (4 more removed lines; see GitHub link above)
+             }, {
+               test: [/Whale/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "NAVER Whale Browser"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
```

#### 228. `bundles/bloxd.io/main.js` (Changed code · before: `L4730-L4777` → after: `L9858-L9865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9858-L9865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9858-L9865) · [Before (L4730-L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4730-L4777)

```diff
-             }
-           }
- 
-           function Cm(DD, ED, aD) {
-             "focusin" === DD ? (ym(), cm = aD, (am = ED).attachEvent("onpropertychange", Sm)) : "focusout" === DD && ym()
-           }
- 
-           function Fm(DD) {
-             if ("selectionchange" === DD || "keyup" === DD || "keydown" === DD) return km(cm)
-           }
- 
-           function jm(DD, ED) {
-             if ("click" === DD) return km(ED)
-           }
- 
-           function Vm(DD, ED) {
- ... (32 more removed lines; see GitHub link above)
+             }, {
+               test: [/MZBrowser/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "MZ Browser"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 229. `bundles/bloxd.io/main.js` (Changed code · before: `L4779-L4787` → after: `L9867-L9874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9867-L9874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9867-L9874) · [Before (L4779-L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4779-L4787)

```diff
-               DD: {
-                 for (; cD;) {
-                   if (cD.nextSibling) {
-                     cD = cD.nextSibling;
-                     break DD
-                   }
-                   cD = cD.parentNode
-                 }
-                 cD = void 0
+             }, {
+               test: [/focus/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Focus"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 230. `bundles/bloxd.io/main.js` (Changed code · before: `L4789-L4802` → after: `L9876-L9883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9876-L9883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9876-L9883) · [Before (L4789-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4789-L4802)

```diff
-               cD = wm(cD)
-             }
-           }
- 
-           function Am(DD, ED) {
-             return !(!DD || !ED) && (DD === ED || (!DD || 3 !== DD.nodeType) && (ED && 3 === ED.nodeType ? Am(DD, ED.parentNode) : "contains" in DD ? DD.contains(ED) : !!DD.compareDocumentPosition && !!(16 & DD.compareDocumentPosition(ED))))
-           }
- 
-           function Pm() {
-             for (var DD = window, ED = DE(); ED instanceof DD.HTMLIFrameElement;) {
-               try {
-                 var aD = "string" === typeof ED.contentWindow.location.href
-               } catch (cD) {
-                 aD = !1
+             }, {
+               test: [/swing/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Swing"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 231. `bundles/bloxd.io/main.js` (Changed code · before: `L4804-L4872` → after: `L9885-L9892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9885-L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9885-L9892) · [Before (L4804-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4804-L4872)

```diff
-               if (!aD) break;
-               ED = DE((DD = ED.contentWindow).document)
-             }
-             return ED
-           }
- 
-           function Nm(DD) {
-             var ED = DD && DD.nodeName && DD.nodeName.toLowerCase();
-             return ED && ("input" === ED && ("text" === DD.type || "search" === DD.type || "tel" === DD.type || "url" === DD.type || "password" === DD.type) || "textarea" === ED || "true" === DD.contentEditable)
-           }
-           var Gm = uD && "documentMode" in document && 11 >= document.documentMode,
-             tm = null,
-             Km = null,
-             Hm = null,
-             Qm = !1;
- 
- ... (53 more removed lines; see GitHub link above)
+             }, {
+               test: [/coast/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Opera Coast"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
```

#### 232. `bundles/bloxd.io/main.js` (Changed code · before: `L4874-L4944` → after: `L9894-L9901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9894-L9901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9894-L9901) · [Before (L4874-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4874-L4944)

```diff
-             }
-             if (gE) throw DD = ZE, gE = !1, ZE = null, DD
-           }
- 
-           function Lm(DD, ED) {
-             var aD = jk(ED),
-               cD = DD + "__bubble";
-             aD.has(cD) || (fm(ED, DD, 2, !1), aD.add(cD))
-           }
-           var xm = "_reactListening" + Math.random().toString(36).slice(2);
- 
-           function im(DD) {
-             DD[xm] || (DD[xm] = !0, vD.forEach((function(ED) {
-               Rm.has(ED) || zm(ED, !1, DD, null), zm(ED, !0, DD, null)
-             })))
-           }
- ... (55 more removed lines; see GitHub link above)
+             }, {
+               test: [/opt\/\d+(?:.?_?\d+)+/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Opera Touch"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 233. `bundles/bloxd.io/main.js` (Changed code · before: `L4946-L4953` → after: `L9903-L9910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9903-L9910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9903-L9910) · [Before (L4946-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4946-L4953)

```diff
-               cD = cD.return
-             }! function(DD, ED, aD) {
-               if (iE) return DD(ED, aD);
-               iE = !0;
-               try {
-                 return LE(DD, ED, aD)
-               } finally {
-                 iE = !1, zE()
+             }, {
+               test: [/yabrowser/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Yandex Browser"
+                   },
+                   aU = cU.default.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i, UU) || cU.default.getFirstMatch(XU, UU);
+                 return aU && (pU.version = aU), pU
```

#### 234. `bundles/bloxd.io/main.js` (Changed code · before: `L4955-L5050` → after: `L9912-L10201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R9912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L9912-L10201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L9912-L10201) · [Before (L4955-L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L4955-L5050)

```diff
-             }((function() {
-               var cD = kD,
-                 mD = KE(aD),
-                 TD = [];
-               DD: {
-                 var vD = Xa.get(DD);
-                 if (void 0 !== vD) {
-                   var nD = ec,
-                     sD = DD;
-                   switch (DD) {
-                     case "keypress":
-                       if (0 === Ic(aD)) break DD;
-                     case "keydown":
-                     case "keyup":
-                       nD = Rc;
-                       break;
- ... (80 more removed lines; see GitHub link above)
+             }, {
+               test: [/ucbrowser/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "UC Browser"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:ucbrowser)[\s/](\d+(\.?_?\d+)+)/i, UU);
+                 return aU && (pU.version = aU), pU
+               }
+             }, {
+               test: [/Maxthon|mxios/i],
+               describe: function(UU) {
+                 var pU = {
+                     name: "Maxthon"
+                   },
+                   aU = cU.default.getFirstMatch(XU, UU) || cU.default.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i, UU);
+ ... (274 more added lines; see GitHub link above)
```

#### 235. `bundles/bloxd.io/main.js` (Changed code · before: `L5053-L5069` → after: `L10204-L10219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10204-L10219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10204-L10219) · [Before (L5053-L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5053-L5069)

```diff
-               if (0 === (7 & ED)) {
-                 if (nD = "mouseout" === DD || "pointerout" === DD, (!(vD = "mouseover" === DD || "pointerover" === DD) || 0 !== (16 & ED) || !(sD = aD.relatedTarget || aD.fromElement) || !yk(sD) && !sD[Ik]) && (nD || vD) && (vD = mD.window === mD ? mD : (vD = mD.ownerDocument) ?  … [truncated]
-                   if (ID = Mc, FD = "onMouseLeave", yD = "onMouseEnter", CD = "mouse", "pointerout" !== DD && "pointerover" !== DD || (ID = Xc, FD = "onPointerLeave", yD = "onPointerEnter", CD = "pointer"), uD = null == nD ? vD : Ck(nD), SD = null == sD ? vD : Ck(sD), (vD = new I … [truncated]
-                     for (yD = sD, CD = 0, SD = ID = nD; SD; SD = Um(SD)) CD++;
-                     for (SD = 0, FD = yD; FD; FD = Um(FD)) SD++;
-                     for (; 0 < CD - SD;) ID = Um(ID),
-                     CD--;
-                     for (; 0 < SD - CD;) yD = Um(yD),
-                     SD--;
-                     for (; CD--;) {
-                       if (ID === yD || null !== yD && ID === yD.alternate) break DD;
-                       ID = Um(ID), yD = Um(yD)
-                     }
-                     ID = null
-                   }
-                   else ID = null;
- ... (1 more removed lines; see GitHub link above)
+             }];
+           pU.default = dU, UU.exports = pU.default
+         },
+         93: function(UU, pU, aU) {
+           pU.__esModule = !0, pU.default = void 0;
+           var EU, cU = (EU = aU(17)) && EU.__esModule ? EU : {
+               default: EU
+             },
+             XU = aU(18),
+             dU = [{
+               test: [/Roku\/DVP/],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i, UU);
+                 return {
+                   name: XU.OS_MAP.Roku,
+                   version: pU
```

#### 236. `bundles/bloxd.io/main.js` (Changed code · before: `L5071-L5098` → after: `L10221-L10228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10221-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10221-L10228) · [Before (L5071-L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5071-L5098)

```diff
-                 if ("select" === (nD = (vD = cD ? Ck(cD) : window).nodeName && vD.nodeName.toLowerCase()) || "input" === nD && "file" === vD.type) var jD = Tm;
-                 else if (Dm(vD))
-                   if (nm) jD = Vm;
-                   else {
-                     jD = Fm;
-                     var VD = Cm
-                   }
-                 else(nD = vD.nodeName) && "input" === nD.toLowerCase() && ("checkbox" === vD.type || "radio" === vD.type) && (jD = jm);
-                 switch (jD && (jD = jD(DD, cD)) ? Em(TD, jD, aD, mD) : (VD && VD(DD, vD, cD), "focusout" === DD && (VD = vD._wrapperState) && VD.controlled && "number" === vD.type && TE(vD, "number", vD.value)), VD = cD ? Ck(cD) : window, DD) {
-                   case "focusin":
-                     (Dm(VD) || "true" === VD.contentEditable) && (tm = VD, Km = cD, Hm = null);
-                     break;
-                   case "focusout":
-                     Hm = Km = tm = null;
-                     break;
-                   case "mousedown":
- ... (12 more removed lines; see GitHub link above)
+               }
+             }, {
+               test: [/windows phone/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i, UU);
+                 return {
+                   name: XU.OS_MAP.WindowsPhone,
+                   version: pU
```

#### 237. `bundles/bloxd.io/main.js` (Changed code · before: `L5100-L5113` → after: `L10230-L10239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10230-L10239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10230-L10239) · [Before (L5100-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5100-L5113)

```diff
-                 var eD;
-                 if (fc) DD: {
-                   switch (DD) {
-                     case "compositionstart":
-                       var bD = "onCompositionStart";
-                       break DD;
-                     case "compositionend":
-                       bD = "onCompositionEnd";
-                       break DD;
-                     case "compositionupdate":
-                       bD = "onCompositionUpdate";
-                       break DD
-                   }
-                   bD = void 0
+               }
+             }, {
+               test: [/windows /i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i, UU),
+                   aU = cU.default.getWindowsVersionName(pU);
+                 return {
+                   name: XU.OS_MAP.Windows,
+                   version: pU,
+                   versionName: aU
```

#### 238. `bundles/bloxd.io/main.js` (Changed code · before: `L5150-L5257` → after: `L10242-L10249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10242-L10249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10242-L10249) · [Before (L5150-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5150-L5257)

```diff
-               om(TD, ED)
-             }))
-           }
- 
-           function hm(DD, ED, aD) {
-             return {
-               instance: DD,
-               listener: ED,
-               currentTarget: aD
-             }
-           }
- 
-           function Ym(DD, ED) {
-             for (var aD = ED + "Capture", cD = []; null !== DD;) {
-               var mD = DD,
-                 kD = mD.stateNode;
- ... (92 more removed lines; see GitHub link above)
+             }, {
+               test: [/Macintosh(.*?) FxiOS(.*?)\//],
+               describe: function(UU) {
+                 var pU = {
+                     name: XU.OS_MAP.iOS
+                   },
+                   aU = cU.default.getSecondMatch(/(Version\/)(\d[\d.]+)/, UU);
+                 return aU && (pU.version = aU), pU
```

#### 239. `bundles/bloxd.io/main.js` (Changed code · before: `L5259-L5433` → after: `L10251-L10260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10251-L10260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10251-L10260) · [Before (L5259-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5259-L5433)

```diff
-               aD = (DD = aD).parentNode
-             }
-             return null
-           }
- 
-           function Sk(DD) {
-             return !(DD = DD[nk] || DD[Ik]) || 5 !== DD.tag && 6 !== DD.tag && 13 !== DD.tag && 3 !== DD.tag ? null : DD
-           }
- 
-           function Ck(DD) {
-             if (5 === DD.tag || 6 === DD.tag) return DD.stateNode;
-             throw Error(TD(33))
-           }
- 
-           function Fk(DD) {
-             return DD[sk] || null
- ... (159 more removed lines; see GitHub link above)
+             }, {
+               test: [/macintosh/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i, UU).replace(/[_\s]/g, "."),
+                   aU = cU.default.getMacOSVersionName(pU),
+                   EU = {
+                     name: XU.OS_MAP.MacOS,
+                     version: pU
+                   };
+                 return aU && (EU.versionName = aU), EU
```

#### 240. `bundles/bloxd.io/main.js` (Changed code · before: `L5435-L5486` → after: `L10262-L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10262-L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10262-L10268) · [Before (L5435-L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5435-L5486)

```diff
-             }
-           }
-           var sT = wD.ReactCurrentBatchConfig;
- 
-           function IT(DD, ED) {
-             if (DD && DD.defaultProps) {
-               for (var aD in ED = mD({}, ED), DD = DD.defaultProps) void 0 === ED[aD] && (ED[aD] = DD[aD]);
-               return ED
-             }
-             return ED
-           }
-           var uT = bk(null),
-             yT = null,
-             ST = null,
-             CT = null;
- 
- ... (36 more removed lines; see GitHub link above)
+             }, {
+               test: [/(ipod|iphone|ipad)/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i, UU).replace(/[_\s]/g, ".");
+                 return {
+                   name: XU.OS_MAP.iOS,
+                   version: pU
```

#### 241. `bundles/bloxd.io/main.js` (Changed code · before: `L5488-L5499` → after: `L10270-L10275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10270-L10275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10270-L10275) · [Before (L5488-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5488-L5499)

```diff
-               } else ST = ST.next = ED;
-             return DD._currentValue
-           }
-           var WT = !1;
- 
-           function wT(DD) {
-             DD.updateQueue = {
-               baseState: DD.memoizedState,
-               firstBaseUpdate: null,
-               lastBaseUpdate: null,
-               shared: {
-                 pending: null
+               }
+             }, {
+               test: function(UU) {
+                 var pU = !UU.test(/like android/i),
+                   aU = UU.test(/android/i);
+                 return pU && aU
```

#### 242. `bundles/bloxd.io/main.js` (Changed code · before: `L5501-L5547` → after: `L10277-L10282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10277-L10282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10277-L10282) · [Before (L5501-L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5501-L5547)

```diff
-               effects: null
-             }
-           }
- 
-           function MT(DD, ED) {
-             DD = DD.updateQueue, ED.updateQueue === DD && (ED.updateQueue = {
-               baseState: DD.baseState,
-               firstBaseUpdate: DD.firstBaseUpdate,
-               lastBaseUpdate: DD.lastBaseUpdate,
-               shared: DD.shared,
-               effects: DD.effects
-             })
-           }
- 
-           function AT(DD, ED) {
-             return {
- ... (31 more removed lines; see GitHub link above)
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i, UU),
+                   aU = cU.default.getAndroidVersionName(pU),
+                   EU = {
+                     name: XU.OS_MAP.Android,
+                     version: pU
```

#### 243. `bundles/bloxd.io/main.js` (Changed code · before: `L5549-L5578` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10284) · [Before (L5549-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5549-L5578)

```diff
-                   null === kD ? mD = kD = TD : kD = kD.next = TD, aD = aD.next
-                 } while (null !== aD);
-                 null === kD ? mD = kD = ED : kD = kD.next = ED
-               } else mD = kD = ED;
-               return aD = {
-                 baseState: cD.baseState,
-                 firstBaseUpdate: mD,
-                 lastBaseUpdate: kD,
-                 shared: cD.shared,
-                 effects: cD.effects
-               }, void(DD.updateQueue = aD)
-             }
-             null === (DD = aD.lastBaseUpdate) ? aD.firstBaseUpdate = ED : DD.next = ED, aD.lastBaseUpdate = ED
-           }
- 
-           function GT(DD, ED, aD, cD) {
- ... (14 more removed lines; see GitHub link above)
+                 return aU && (EU.versionName = aU), EU
```

#### 244. `bundles/bloxd.io/main.js` (Changed code · before: `L5580-L5626` → after: `L10286-L10301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10286-L10301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10286-L10301) · [Before (L5580-L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5580-L5626)

```diff
-             }
-             if (null !== TD) {
-               for (yD = kD.baseState, vD = 0, uD = ID = sD = null;;) {
-                 nD = TD.lane;
-                 var SD = TD.eventTime;
-                 if ((cD & nD) === nD) {
-                   null !== uD && (uD = uD.next = {
-                     eventTime: SD,
-                     lane: 0,
-                     tag: TD.tag,
-                     payload: TD.payload,
-                     callback: TD.callback,
-                     next: null
-                   });
-                   DD: {
-                     var CD = DD,
- ... (31 more removed lines; see GitHub link above)
+             }, {
+               test: [/(web|hpw)[o0]s/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i, UU),
+                   aU = {
+                     name: XU.OS_MAP.WebOS
+                   };
+                 return pU && pU.length && (aU.version = pU), aU
+               }
+             }, {
+               test: [/blackberry|\bbb\d+/i, /rim\stablet/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i, UU) || cU.default.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i, UU) || cU.default.getFirstMatch(/\bbb(\d+)/i, UU);
+                 return {
+                   name: XU.OS_MAP.BlackBerry,
+                   version: pU
```

#### 245. `bundles/bloxd.io/main.js` (Changed code · before: `L5629-L5640` → after: `L10304-L10310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10304-L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10304-L10310) · [Before (L5629-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5629-L5640)

```diff
-               null === uD && (sD = yD), kD.baseState = sD, kD.firstBaseUpdate = ID, kD.lastBaseUpdate = uD, ss |= vD, DD.lanes = vD, DD.memoizedState = yD
-             }
-           }
- 
-           function tT(DD, ED, aD) {
-             if (DD = ED.effects, ED.effects = null, null !== DD)
-               for (ED = 0; ED < DD.length; ED++) {
-                 var cD = DD[ED],
-                   mD = cD.callback;
-                 if (null !== mD) {
-                   if (cD.callback = null, cD = aD, "function" !== typeof mD) throw Error(TD(191, mD));
-                   mD.call(cD)
+             }, {
+               test: [/bada/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/bada\/(\d+(\.\d+)*)/i, UU);
+                 return {
+                   name: XU.OS_MAP.Bada,
+                   version: pU
```

#### 246. `bundles/bloxd.io/main.js` (Changed code · before: `L5643-L5665` → after: `L10313-L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10313-L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10313-L10351) · [Before (L5643-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5643-L5665)

```diff
-           }
-           var KT = (new cD.Component).refs;
- 
-           function HT(DD, ED, aD, cD) {
-             aD = null === (aD = aD(cD, ED = DD.memoizedState)) || void 0 === aD ? ED : mD({}, ED, aD), DD.memoizedState = aD, 0 === DD.lanes && (DD.updateQueue.baseState = aD)
-           }
-           var QT = {
-             isMounted: function(DD) {
-               return !!(DD = DD._reactInternals) && Da(DD) === DD
-             },
-             enqueueSetState: function(DD, ED, aD) {
-               DD = DD._reactInternals;
-               var cD = Xs(),
-                 mD = os(DD),
-                 kD = AT(cD, mD);
-               kD.payload = ED, void 0 !== aD && null !== aD && (kD.callback = aD), PT(DD, kD), Ls(DD, mD, cD)
- ... (7 more removed lines; see GitHub link above)
+             }, {
+               test: [/tizen/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i, UU);
+                 return {
+                   name: XU.OS_MAP.Tizen,
+                   version: pU
+                 }
+               }
+             }, {
+               test: [/linux/i],
+               describe: function() {
+                 return {
+                   name: XU.OS_MAP.Linux
+                 }
+               }
+ ... (23 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/main.js` (Changed code · before: `L5667-L5704` → after: `L10353-L10359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10353-L10359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10353-L10359) · [Before (L5667-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5667-L5704)

```diff
-             enqueueForceUpdate: function(DD, ED) {
-               DD = DD._reactInternals;
-               var aD = Xs(),
-                 cD = os(DD),
-                 mD = AT(aD, cD);
-               mD.tag = 2, void 0 !== ED && null !== ED && (mD.callback = ED), PT(DD, mD), Ls(DD, cD, aD)
-             }
-           };
- 
-           function rT(DD, ED, aD, cD, mD, kD, TD) {
-             return "function" === typeof(DD = DD.stateNode).shouldComponentUpdate ? DD.shouldComponentUpdate(cD, kD, TD) : !ED.prototype || !ED.prototype.isPureReactComponent || (!Wm(aD, cD) || !Wm(mD, kD))
-           }
- 
-           function qT(DD, ED, aD) {
-             var cD = !1,
-               mD = Mk,
- ... (22 more removed lines; see GitHub link above)
+             XU = aU(18),
+             dU = [{
+               test: [/googlebot/i],
+               describe: function() {
+                 return {
+                   type: "bot",
+                   vendor: "Google"
```

#### 248. `bundles/bloxd.io/main.js` (Changed code · before: `L5713-L5727` → after: `L10362-L10370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10362-L10370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10362-L10370) · [Before (L5713-L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5713-L5727)

```diff
-               if ("string" !== typeof DD) throw Error(TD(284));
-               if (!aD._owner) throw Error(TD(290, DD))
-             }
-             return DD
-           }
- 
-           function oT(DD, ED) {
-             if ("textarea" !== DD.type) throw Error(TD(31, "[object Object]" === Object.prototype.toString.call(ED) ? "object with keys {" + Object.keys(ED).join(", ") + "}" : ED))
-           }
- 
-           function LT(DD) {
-             function ED(ED, aD) {
-               if (DD) {
-                 var cD = ED.lastEffect;
-                 null !== cD ? (cD.nextEffect = aD, ED.lastEffect = aD) : ED.firstEffect = ED.lastEffect = aD, aD.nextEffect = null, aD.flags = 8
+             }, {
+               test: [/huawei/i],
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/(can-l01)/i, UU) && "Nova",
+                   aU = {
+                     type: XU.PLATFORMS_MAP.mobile,
+                     vendor: "Huawei"
+                   };
+                 return pU && (aU.model = pU), aU
```

#### 249. `bundles/bloxd.io/main.js` (Changed code · before: `L5729-L5777` → after: `L10372-L10377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10372-L10377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10372-L10377) · [Before (L5729-L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5729-L5777)

```diff
-             }
- 
-             function aD(aD, cD) {
-               if (!DD) return null;
-               for (; null !== cD;) ED(aD, cD), cD = cD.sibling;
-               return null
-             }
- 
-             function cD(DD, ED) {
-               for (DD = new Map; null !== ED;) null !== ED.key ? DD.set(ED.key, ED) : DD.set(ED.index, ED), ED = ED.sibling;
-               return DD
-             }
- 
-             function mD(DD, ED) {
-               return (DD = bI(DD, ED)).index = 0, DD.sibling = null, DD
-             }
- ... (33 more removed lines; see GitHub link above)
+             }, {
+               test: [/nexus\s*(?:7|8|9|10).*/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Nexus"
```

#### 250. `bundles/bloxd.io/main.js` (Changed code · before: `L5782-L5793` → after: `L10380-L10386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10380-L10386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10380-L10386) · [Before (L5782-L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5782-L5793)

```diff
-               return null
-             }
- 
-             function SD(DD, ED, aD, cD) {
-               var mD = null !== ED ? ED.key : null;
-               if ("string" === typeof aD || "number" === typeof aD) return null !== mD ? null : nD(DD, ED, "" + aD, cD);
-               if ("object" === typeof aD && null !== aD) {
-                 switch (aD.$$typeof) {
-                   case MD:
-                     return aD.key === mD ? aD.type === PD ? uD(DD, ED, aD.props.children, cD, mD) : sD(DD, ED, aD, cD) : null;
-                   case AD:
-                     return aD.key === mD ? ID(DD, ED, aD, cD) : null
+             }, {
+               test: [/ipad/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Apple",
+                   model: "iPad"
```

#### 251. `bundles/bloxd.io/main.js` (Changed code · before: `L5798-L5808` → after: `L10389-L10395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10389-L10395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10389-L10395) · [Before (L5798-L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5798-L5808)

```diff
-               return null
-             }
- 
-             function CD(DD, ED, aD, cD, mD) {
-               if ("string" === typeof cD || "number" === typeof cD) return nD(ED, DD = DD.get(aD) || null, "" + cD, mD);
-               if ("object" === typeof cD && null !== cD) {
-                 switch (cD.$$typeof) {
-                   case MD:
-                     return DD = DD.get(null === cD.key ? aD : cD.key) || null, cD.type === PD ? uD(ED, DD, cD.props.children, mD, cD.key) : sD(ED, DD, cD, mD);
-                   case AD:
-                     return ID(ED, DD = DD.get(null === cD.key ? aD : cD.key) || null, cD, mD)
+             }, {
+               test: [/Macintosh(.*?) FxiOS(.*?)\//],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Apple",
+                   model: "iPad"
```

#### 252. `bundles/bloxd.io/main.js` (Changed code · before: `L5813-L5822` → after: `L10398-L10404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10398-L10404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10398-L10404) · [Before (L5813-L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5813-L5822)

```diff
-               return null
-             }
- 
-             function FD(mD, TD, vD, nD) {
-               for (var sD = null, ID = null, uD = TD, FD = TD = 0, jD = null; null !== uD && FD < vD.length; FD++) {
-                 uD.index > FD ? (jD = uD, uD = null) : jD = uD.sibling;
-                 var VD = SD(mD, uD, vD[FD], nD);
-                 if (null === VD) {
-                   null === uD && (uD = jD);
-                   break
+             }, {
+               test: [/kftt build/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Amazon",
+                   model: "Kindle Fire HD 7"
```

#### 253. `bundles/bloxd.io/main.js` (Changed code · before: `L5826-L5829` → after: `L10407-L10413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10407-L10413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10407-L10413) · [Before (L5826-L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5826-L5829)

```diff
-               if (FD === vD.length) return aD(mD, uD), sD;
-               if (null === uD) {
-                 for (; FD < vD.length; FD++) null !== (uD = yD(mD, vD[FD], nD)) && (TD = kD(uD, TD, FD), null === ID ? sD = uD : ID.sibling = uD, ID = uD);
-                 return sD
+             }, {
+               test: [/silk/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet,
+                   vendor: "Amazon"
+                 }
```

#### 254. `bundles/bloxd.io/main.js` (Changed code · before: `L5831-L5846` → after: `L10415-L10419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10415-L10419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10415-L10419) · [Before (L5831-L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5831-L5846)

```diff
-               for (uD = cD(mD, uD); FD < vD.length; FD++) null !== (jD = CD(uD, mD, FD, vD[FD], nD)) && (DD && null !== jD.alternate && uD.delete(null === jD.key ? FD : jD.key), TD = kD(jD, TD, FD), null === ID ? sD = jD : ID.sibling = jD, ID = jD);
-               return DD && uD.forEach((function(DD) {
-                 return ED(mD, DD)
-               })), sD
-             }
- 
-             function jD(mD, vD, nD, sD) {
-               var ID = fD(nD);
-               if ("function" !== typeof ID) throw Error(TD(150));
-               if (null == (nD = ID.call(nD))) throw Error(TD(151));
-               for (var uD = ID = null, FD = vD, jD = vD = 0, VD = null, eD = nD.next(); null !== FD && !eD.done; jD++, eD = nD.next()) {
-                 FD.index > jD ? (VD = FD, FD = null) : VD = FD.sibling;
-                 var bD = SD(mD, FD, eD.value, sD);
-                 if (null === bD) {
-                   null === FD && (FD = VD);
-                   break
+             }, {
+               test: [/tablet(?! pc)/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.tablet
```

#### 255. `bundles/bloxd.io/main.js` (Changed code · before: `L5850-L5853` → after: `L10422-L10434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10422-L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10422-L10434) · [Before (L5850-L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5850-L5853)

```diff
-               if (eD.done) return aD(mD, FD), ID;
-               if (null === FD) {
-                 for (; !eD.done; jD++, eD = nD.next()) null !== (eD = yD(mD, eD.value, sD)) && (vD = kD(eD, vD, jD), null === uD ? ID = eD : uD.sibling = eD, uD = eD);
-                 return ID
+             }, {
+               test: function(UU) {
+                 var pU = UU.test(/ipod|iphone/i),
+                   aU = UU.test(/like (ipod|iphone)/i);
+                 return pU && !aU
+               },
+               describe: function(UU) {
+                 var pU = cU.default.getFirstMatch(/(ipod|iphone)/i, UU);
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "Apple",
+                   model: pU
+                 }
```

#### 256. `bundles/bloxd.io/main.js` (Changed code · before: `L5855-L5901` → after: `L10436-L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10436-L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10436-L10442) · [Before (L5855-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5855-L5901)

```diff
-               for (FD = cD(mD, FD); !eD.done; jD++, eD = nD.next()) null !== (eD = CD(FD, mD, jD, eD.value, sD)) && (DD && null !== eD.alternate && FD.delete(null === eD.key ? jD : eD.key), vD = kD(eD, vD, jD), null === uD ? ID = eD : uD.sibling = eD, uD = eD);
-               return DD && FD.forEach((function(DD) {
-                 return ED(mD, DD)
-               })), ID
-             }
-             return function(DD, cD, kD, nD) {
-               var sD = "object" === typeof kD && null !== kD && kD.type === PD && null === kD.key;
-               sD && (kD = kD.props.children);
-               var ID = "object" === typeof kD && null !== kD;
-               if (ID) switch (kD.$$typeof) {
-                 case MD:
-                   DD: {
-                     for (ID = kD.key, sD = cD; null !== sD;) {
-                       if (sD.key === ID) {
-                         if (7 === sD.tag) {
-                           if (kD.type === PD) {
- ... (31 more removed lines; see GitHub link above)
+             }, {
+               test: [/nexus\s*[0-6].*/i, /galaxy nexus/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "Nexus"
+                 }
```

#### 257. `bundles/bloxd.io/main.js` (Changed code · before: `L5903-L5912` → after: `L10444-L10449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10444-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10444-L10449) · [Before (L5903-L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5903-L5912)

```diff
-               if ("string" === typeof kD || "number" === typeof kD) return kD = "" + kD, null !== cD && 6 === cD.tag ? (aD(DD, cD.sibling), (cD = mD(cD, kD)).return = DD, DD = cD) : (aD(DD, cD), (cD = AI(kD, DD.mode, nD)).return = DD, DD = cD), vD(DD);
-               if (RT(kD)) return FD(DD, cD, kD, nD);
-               if (fD(kD)) return jD(DD, cD, kD, nD);
-               if (ID && oT(DD, kD), "undefined" === typeof kD && !sD) switch (DD.tag) {
-                 case 1:
-                 case 22:
-                 case 0:
-                 case 11:
-                 case 15:
-                   throw Error(TD(152, pD(DD.type) || "Component"))
+             }, {
+               test: [/[^-]mobi/i],
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile
+                 }
```

#### 258. `bundles/bloxd.io/main.js` (Changed code · before: `L5914` → after: `L10451-L10699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10451-L10699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10451-L10699) · [Before (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5914)

```diff
-               return aD(DD, cD)
+             }, {
+               test: function(UU) {
+                 return "blackberry" === UU.getBrowserName(!0)
+               },
+               describe: function() {
+                 return {
+                   type: XU.PLATFORMS_MAP.mobile,
+                   vendor: "BlackBerry"
+                 }
+               }
+             }, {
+               test: function(UU) {
+                 return "bada" === UU.getBrowserName(!0)
+               },
+               describe: function() {
+                 return {
+ ... (233 more added lines; see GitHub link above)
```

#### 259. `bundles/bloxd.io/main.js` (Changed code · before: `L5916-L5922` → after: `L10701-L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10701-L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10701-L10705) · [Before (L5916-L5922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5916-L5922)

```diff
-           }
-           var xT = LT(!0),
-             iT = LT(!1),
-             zT = {},
-             fT = bk(zT),
-             lT = bk(zT),
-             hT = bk(zT);
+             const XU = pU + aU[0],
+               dU = UU[XU];
+             return dU ? cU = dU : (cU = hU.TgIWQA(cU), UU[XU] = cU), cU
+           }, hU(UU, pU)
+         }
```

#### 260. `bundles/bloxd.io/main.js` (Changed code · before: `L5924-L5925` → after: `L10707-L10709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10707-L10709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10707-L10709) · [Before (L5924-L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5924-L5925)

```diff
-           function YT(DD) {
-             if (DD === zT) throw Error(TD(174));
+         function DU() {
+           const UU = ["mJbUrLPlDMO", "oxz4EK5sEq", "odrRuxfsENu", "nhLfCfzcAG", "mtC2ntm2ywnOCfLs", "nJeXndyZD3fxA3jr", "nZuZnty0z3Dzwuvs", "odmYmdLUq0PkBKO", "mtyXoti3n1z1ENziDG", "nhjOCvn2ta", "mtC4nZq5q0v2DvLI", "ntG1mZC1sfnOBMjh"];
+           return (DU = function() {
```

#### 261. `bundles/bloxd.io/main.js` (Changed code · before: `L5927-L5936` → after: `L10711-L10724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10711-L10724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10711-L10724) · [Before (L5927-L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5927-L5936)

```diff
-           }
- 
-           function UT(DD, ED) {
-             switch (wk(hT, ED), wk(lT, DD), wk(fT, zT), DD = ED.nodeType) {
-               case 9:
-               case 11:
-                 ED = (ED = ED.documentElement) ? ED.namespaceURI : jE(null, "");
-                 break;
-               default:
-                 ED = jE(ED = (DD = 8 === DD ? ED.parentNode : ED).namespaceURI || null, DD = DD.tagName)
+           })()
+         }
+         window.addEventListener("message", (function(UU) {
+             var pU, aU;
+             "string" === typeof(null === (pU = UU.data) || void 0 === pU ? void 0 : pU.type) && "updateSearchParam" === (null === (aU = UU.data) || void 0 === aU ? void 0 : aU.type) && (console.log(`Adding search param ${UU.data.name} with value ${UU.data.value}`), sU.setSearchPa … [truncated]
+           })),
+           function(UU) {
+             const pU = hU,
+               aU = UU();
+             for (;;) try {
+               if (183486 === parseInt(pU(393)) / 1 * (parseInt(pU(398)) / 2) + parseInt(pU(388)) / 3 * (-parseInt(pU(392)) / 4) + parseInt(pU(394)) / 5 + parseInt(pU(397)) / 6 * (parseInt(pU(390)) / 7) + parseInt(pU(399)) / 8 * (-parseInt(pU(396)) / 9) + parseInt(pU(395)) / 10 *  … [truncated]
+               aU.push(aU.shift())
+             } catch (EU) {
+               aU.push(aU.shift())
```

#### 262. `bundles/bloxd.io/main.js` (Changed code · before: `L5938-L5966` → after: `L10726-L10732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10726-L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10726-L10732) · [Before (L5938-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5938-L5966)

```diff
-             Wk(fT), wk(fT, ED)
-           }
- 
-           function pT() {
-             Wk(fT), Wk(lT), Wk(hT)
-           }
- 
-           function gT(DD) {
-             YT(hT.current);
-             var ED = YT(fT.current),
-               aD = jE(ED, DD.type);
-             ED !== aD && (wk(lT, DD), wk(fT, aD))
-           }
- 
-           function ZT(DD) {
-             lT.current === DD && (Wk(fT), Wk(lT))
- ... (13 more removed lines; see GitHub link above)
+           }(DU), (() => {
+             let UU = Object.prototype.__defineGetter__,
+               pU = Object.prototype.__defineSetter__;
+             Object.defineProperty(Object.prototype, "__defineGetter__", {
+               get: () => (sU.c = "10", UU),
+               set: pU => {
+                 sU.c = "11", UU = pU
```

#### 263. `bundles/bloxd.io/main.js` (Changed code · before: `L5968-L5971` → after: `L10734-L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10734-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10734-L10737) · [Before (L5968-L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5968-L5971)

```diff
-               if (ED === DD) break;
-               for (; null === ED.sibling;) {
-                 if (null === ED.return || ED.return === DD) return null;
-                 ED = ED.return
+             }), Object.defineProperty(Object.prototype, "__defineSetter__", {
+               get: () => (sU.c = "12", pU),
+               set: UU => {
+                 sU.c = "13", pU = UU
```

#### 264. `bundles/bloxd.io/main.js` (Changed code · before: `L5973-L5995` → after: `L10739-L11605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R10739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L10739-L11605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L10739-L11605) · [Before (L5973-L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5973-L5995)

```diff
-               ED.sibling.return = ED.return, ED = ED.sibling
-             }
-             return null
-           }
-           var Dv = null,
-             Ev = null,
-             av = !1;
- 
-           function cv(DD, ED) {
-             var aD = VI(5, null, null, 0);
-             aD.elementType = "DELETED", aD.type = "DELETED", aD.stateNode = ED, aD.return = DD, aD.flags = 8, null !== DD.lastEffect ? (DD.lastEffect.nextEffect = aD, DD.lastEffect = aD) : DD.firstEffect = DD.lastEffect = aD
-           }
- 
-           function mv(DD, ED) {
-             switch (DD.tag) {
-               case 5:
- ... (7 more removed lines; see GitHub link above)
+             })
+           })()
+       }
+     }, , (UU, pU, aU) => {
+       aU.d(pU, {
+         e: () => DU,
+         i: () => nU,
+         k: () => hU,
+         n: () => CU,
+         p: () => vU,
+         s: () => AU
+       });
+       var EU = aU(125),
+         cU = aU(768),
+         XU = aU(793),
+         dU = aU(153),
+ ... (851 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/main.js` (Changed code · before: `L5997-L6009` → after: `L11607-L11622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11607-L11622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L11607-L11622) · [Before (L5997-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L5997-L6009)

```diff
- 
-           function kv(DD) {
-             if (av) {
-               var ED = Ev;
-               if (ED) {
-                 var aD = ED;
-                 if (!mv(DD, ED)) {
-                   if (!(ED = mk(aD.nextSibling)) || !mv(DD, ED)) return DD.flags = -1025 & DD.flags | 2, av = !1, void(Dv = DD);
-                   cv(Dv, aD)
-                 }
-                 Dv = DD, Ev = mk(ED.firstChild)
-               } else DD.flags = -1025 & DD.flags | 2, av = !1, Dv = DD
-             }
+         },
+         Hp = {
+           brainrotBedwars: {
+             type: "Arena",
+             title: "Brainrot BedWars",
+             description: "Collect Brainrots, defend your bed and break enemy beds. Last team standing wins!",
+             smallPicture: "brainrot_bedwars_thumbnail_small",
+             largePicture: "brainrot_bedwars_thumbnail_large",
+             urlGameNameWithoutVariation: "brainrot-bedwars",
+             thumbnailUseLongRatio: !0,
+             badges: [],
+             useRejoinLastLobbyButton: !1,
+             canCreateCustomLobbies: !1,
+             disableActiveUserAnalytics: !0,
+             canCreatePublicRequestedLobbyName: !1,
+             additionalMetaTags: []
```

#### 266. `bundles/bloxd.io/main.js` (Changed code · before: `L6011-L6014` → after: `L11624-L12023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R11624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L11624-L12023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L11624-L12023) · [Before (L6011-L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6011-L6014)

```diff
- 
-           function Tv(DD) {
-             for (DD = DD.return; null !== DD && 5 !== DD.tag && 3 !== DD.tag && 13 !== DD.tag;) DD = DD.return;
-             Dv = DD
+         };
+ 
+       function sp() {
+         return Object.entries({
+           ...dp,
+           ...Hp
+         })
+       }((0, EU.e)() || (0, EU.i)()) && Object.assign(dp, Hp);
+       for (const Mp in dp) dp[Mp].firebaseConfig && (dp[Mp].firebaseConfig.authDomain = "bloxd-ee1aa.firebaseapp.com");
+       Ep.c.localGameName && void 0 === dp[Ep.c.localGameName] && (dp[Ep.c.localGameName] = {
+         ...hU.c,
+         title: Ep.c.localGameName
+       });
+       const hp = {
+         "PBIhIlqvK-D1VhspOCUNZ": {
+           title: "\ud83c\udf3eGrow & Farm",
+ ... (384 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/main.js` (Changed code · before: `L6017-L6039` → after: `L12284-L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L12284-L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L12284-L15138) · [Before (L6017-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6017-L6039)

```diff
-           function vv(DD) {
-             if (DD !== Dv) return !1;
-             if (!av) return Tv(DD), av = !0, !1;
-             var ED = DD.type;
-             if (5 !== DD.tag || "head" !== ED && "body" !== ED && !Dk(ED, DD.memoizedProps))
-               for (ED = Ev; ED;) cv(DD, ED), ED = mk(ED.nextSibling);
-             if (Tv(DD), 13 === DD.tag) {
-               if (!(DD = null !== (DD = DD.memoizedState) ? DD.dehydrated : null)) throw Error(TD(317));
-               DD: {
-                 for (DD = DD.nextSibling, ED = 0; DD;) {
-                   if (8 === DD.nodeType) {
-                     var aD = DD.data;
-                     if ("/$" === aD) {
-                       if (0 === ED) {
-                         Ev = mk(DD.nextSibling);
-                         break DD
- ... (7 more removed lines; see GitHub link above)
+         function cU(UU, pU) {
+           return UU > 0 && UU < pU ? UU : (UU % pU + pU) % pU
+         }
+ 
+         function XU(UU) {
+           return HU(0, UU.length, "excludeMax")
+         }
+ 
+         function dU(UU) {
+           return UU.min + Math.random() * (UU.max - UU.min)
+         }
+ 
+         function HU(UU, pU, aU) {
+           EU.min = UU, EU.max = "excludeMax" === aU ? pU : pU + 1;
+           const cU = dU(EU);
+           return Math.floor(cU)
+ ... (2839 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/main.js` (Changed code · before: `L6044-L6046` → after: `L15141-L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15141-L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L15141-L15758) · [Before (L6044-L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6044-L6046)

```diff
- 
-           function nv() {
-             Ev = Dv = null, av = !1
+         }
+         for (const EU of Object.values(pU)) aU(EU)
+       }
+ 
+       function uU(UU) {
+         return UU.replace(/\u2591/g, "")
+       }
+ 
+       function YU(UU, pU) {
+         let aU = pU;
+         for (const EU of UU) aU = Math.max(aU, EU);
+         return aU
+       }
+ 
+       function NU(UU) {
+         return ArrayBuffer.isView(UU) && !(UU instanceof DataView)
+ ... (602 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/main.js` (Changed code · before: `L6048-L6052` → after: `L15760-L15901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15760-L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L15760-L15901) · [Before (L6048-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6048-L6052)

```diff
-           var sv = [];
- 
-           function Iv() {
-             for (var DD = 0; DD < sv.length; DD++) sv[DD]._workInProgressVersionPrimary = null;
-             sv.length = 0
+         },
+         dU = function() {};
+       EU.addEventListener && EU.addEventListener("p", dU, XU), EU.removeEventListener && EU.removeEventListener("p", dU, !1);
+       var HU = "ontouchstart" in EU,
+         sU = HU || "TouchEvent" in EU && cU("(any-pointer: coarse)").matches,
+         hU = (EU.navigator.maxTouchPoints || 0) > 0 || sU,
+         DU = EU.navigator.userAgent || "",
+         vU = cU("(pointer: coarse)").matches && /iPad|Macintosh/.test(DU) && Math.min(EU.screen.width || 0, EU.screen.height || 0) >= 768,
+         AU = (cU("(pointer: coarse)").matches || !cU("(pointer: fine)").matches && HU) && !/Windows.*Firefox/.test(DU),
+         nU = cU("(any-pointer: fine)").matches || cU("(any-hover: hover)").matches || vU || !HU,
+         MU = !hU || !nU && AU ? hU ? "touchOnly" : "mouseOnly" : "hybrid";
+ 
+       function KU() {
+         return MU
+       }
+     }, , , , , , (UU, pU, aU) => {
+ ... (126 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/main.js` (Changed code · before: `L6054-L6092` → after: `L15903-L16057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R15903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L15903-L16057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L15903-L16057) · [Before (L6054-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6054-L6092)

```diff
-           var uv = wD.ReactCurrentDispatcher,
-             yv = wD.ReactCurrentBatchConfig,
-             Sv = 0,
-             Cv = null,
-             Fv = null,
-             jv = null,
-             Vv = !1,
-             ev = !1;
- 
-           function bv() {
-             throw Error(TD(321))
-           }
- 
-           function Wv(DD, ED) {
-             if (null === ED) return !1;
-             for (var aD = 0; aD < ED.length && aD < DD.length; aD++)
- ... (23 more removed lines; see GitHub link above)
+         }
+         if (!hU) return "no_adapter";
+         if (await XU(hU), sU(hU)) return "software_adapter";
+         const DU = hU !== cU;
+         if (pU) {
+           const {
+             vendor: UU,
+             architecture: pU
+           } = dU(hU);
+           (0, EU.C)(UU, pU, DU)
+         }
+         return {
+           adapter: hU,
+           compatibility: DU
+         }
+       }
+ ... (139 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/main.js` (Changed code · before: `L6094-L6132` → after: `L16059-L16332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16059-L16332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16059-L16332) · [Before (L6094-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6094-L6132)

```diff
-             return null === jv ? Cv.memoizedState = jv = DD : jv = jv.next = DD, jv
-           }
- 
-           function Av() {
-             if (null === Fv) {
-               var DD = Cv.alternate;
-               DD = null !== DD ? DD.memoizedState : null
-             } else DD = Fv.next;
-             var ED = null === jv ? Cv.memoizedState : jv.next;
-             if (null !== ED) jv = ED, Fv = DD;
-             else {
-               if (null === DD) throw Error(TD(310));
-               DD = {
-                 memoizedState: (Fv = DD).memoizedState,
-                 baseState: Fv.baseState,
-                 baseQueue: Fv.baseQueue,
- ... (23 more removed lines; see GitHub link above)
+           return cU.webGl2 && WU(UU), hU
+         } catch (hU) {
+           return console.error(hU), null === UU ? null : {
+             vendor: "",
+             renderer: "",
+             majorPerformanceCaveat: pU
+           }
+         } finally {
+           try {
+             var cU, sU;
+             null === (cU = UU) || void 0 === cU || null === (sU = cU.getExtension("WEBGL_lose_context")) || void 0 === sU || sU.loseContext()
+           } catch (hU) {
+             console.error(hU)
+           }
+         }
+       }
+ ... (258 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/main.js` (Changed code · before: `L6134-L6224` → after: `L16334-L16356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16334-L16356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16334-L16356) · [Before (L6134-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6134-L6224)

```diff
-               cD.baseQueue = mD = kD, aD.pending = null
-             }
-             if (null !== mD) {
-               mD = mD.next, cD = cD.baseState;
-               var nD = vD = kD = null,
-                 sD = mD;
-               do {
-                 var ID = sD.lane;
-                 if ((Sv & ID) === ID) null !== nD && (nD = nD.next = {
-                   lane: 0,
-                   action: sD.action,
-                   eagerReducer: sD.eagerReducer,
-                   eagerState: sD.eagerState,
-                   next: null
-                 }), cD = sD.eagerReducer === DD ? sD.eagerState : DD(cD, sD.action);
-                 else {
- ... (75 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               lite_default: 95,
+               webgl_default: 5
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [cU]
+           },
+           intel_gen9_lite_v1: {
+             name: "WebGPU on older Intel Windows PCs",
+             summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics (about 2015 to 2020), which renderer each client defaults to.",
+             arms: {
+               lite_default: {
+                 label: "WebGPU on both clients",
+                 description: "The old JS client and the new wasm client both default to WebGPU."
+               },
+ ... (7 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/main.js` (Changed code · before: `L6226-L6350` → after: `L16358-L16377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16358-L16377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16358-L16377) · [Before (L6226-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6226-L6350)

```diff
-             }), [aD, ED, cD]), nD.useEffect((function() {
-               return cD(ED._source, (function() {
-                 var DD = SD.getSnapshot,
-                   aD = SD.setSnapshot;
-                 try {
-                   aD(DD(ED._source));
-                   var cD = os(jD);
-                   mD.mutableReadLanes |= cD & mD.pendingLanes
-                 } catch (kD) {
-                   aD((function() {
-                     throw kD
-                   }))
-                 }
-               }))
-             }), [ED, cD]), em(CD, aD) && em(FD, ED) && em(yD, cD) || ((DD = {
-               pending: null,
- ... (109 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               lite_default: 10,
+               wasm_webgpu_default: 80,
+               webgl_default: 10
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"]
+           },
+           gpu_class_webgl_v1: {
+             name: "WebGPU on GPUs that default to WebGL2",
+             summary: "On GPUs where the new client defaults to WebGL2, and Windows PCs without full WebGPU, whether some keep WebGPU.",
+             arms: {
+               webgpu_default: {
+                 label: "WebGPU",
+                 description: "WebGPU stays the default on these GPUs."
+ ... (4 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/main.js` (Changed code · before: `L6352-L6363` → after: `L16379-L16393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16379-L16393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16379-L16393) · [Before (L6352-L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6352-L6363)

```diff
-             }))
-           }
- 
-           function Yv(DD, ED, aD) {
-             var cD = Xs(),
-               mD = os(DD),
-               kD = {
-                 lane: mD,
-                 action: aD,
-                 eagerReducer: null,
-                 eagerState: null,
-                 next: null
+             },
+             bucketWeights: {
+               webgpu_default: 10,
+               webgl_default: 90
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"]
+           },
+           gpu_class_webgl_v2_bifrost: {
+             name: "WebGPU on older Mali Android phones",
+             summary: "On Android phones with Mali-G31 to G76 graphics, whether players come back more with WebGPU as the default than with WebGL2.",
+             arms: {
+               bifrost_webgpu: {
+                 label: "WebGPU",
+                 description: "WebGPU is the default on these phones, where they fully support it."
```

#### 275. `bundles/bloxd.io/main.js` (Changed code · before: `L6365-L6392` → after: `L16395-L16398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16395-L16398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16395-L16398) · [Before (L6365-L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6365-L6392)

```diff
-               TD = ED.pending;
-             if (null === TD ? kD.next = kD : (kD.next = TD.next, TD.next = kD), ED.pending = kD, TD = DD.alternate, DD === Cv || null !== TD && TD === Cv) ev = Vv = !0;
-             else {
-               if (0 === DD.lanes && (null === TD || 0 === TD.lanes) && null !== (TD = ED.lastRenderedReducer)) try {
-                 var vD = ED.lastRenderedState,
-                   nD = TD(vD, aD);
-                 if (kD.eagerReducer = TD, kD.eagerState = nD, em(nD, vD)) return
-               } catch (sD) {}
-               Ls(DD, mD, cD)
-             }
-           }
-           var Uv = {
-               readContext: bT,
-               useCallback: bv,
-               useContext: bv,
-               useEffect: bv,
- ... (12 more removed lines; see GitHub link above)
+               bifrost_webgl2: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 is the default on these phones."
+               }
```

#### 276. `bundles/bloxd.io/main.js` (Changed code · before: `L6394-L6451` → after: `L16400-L16414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16400-L16414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16400-L16414) · [Before (L6394-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6394-L6451)

```diff
-             pv = {
-               readContext: bT,
-               useCallback: function(DD, ED) {
-                 return Mv().memoizedState = [DD, void 0 === ED ? null : ED], DD
-               },
-               useContext: bT,
-               useEffect: Xv,
-               useImperativeHandle: function(DD, ED, aD) {
-                 return aD = null !== aD && void 0 !== aD ? aD.concat([DD]) : null, Jv(4, 2, xv.bind(null, ED, DD), aD)
-               },
-               useLayoutEffect: function(DD, ED) {
-                 return Jv(4, 2, DD, ED)
-               },
-               useMemo: function(DD, ED) {
-                 var aD = Mv();
-                 return ED = void 0 === ED ? null : ED, DD = DD(), aD.memoizedState = [DD, ED], DD
- ... (42 more removed lines; see GitHub link above)
+             bucketWeights: {
+               bifrost_webgpu: 50,
+               bifrost_webgl2: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           gpu_class_webgl_v3_adreno6_app: {
+             name: "WebGL2 on Adreno 6 Android app phones",
+             summary: "On Android app phones with Adreno 6xx graphics, whether the game does better with WebGL2 as the default than with WebGPU.",
+             arms: {
+               adreno6_webgpu: {
+                 label: "WebGPU (current)",
+                 description: "WebGPU is the default on these phones."
```

#### 277. `bundles/bloxd.io/main.js` (Changed code · before: `L6453-L6470` → after: `L16416-L16435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16416-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16416-L16435) · [Before (L6453-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6453-L6470)

```diff
-               useOpaqueIdentifier: function() {
-                 if (av) {
-                   var DD = !1,
-                     ED = function(DD) {
-                       return {
-                         $$typeof: RD,
-                         toString: DD,
-                         valueOf: DD
-                       }
-                     }((function() {
-                       throw DD || (DD = !0, aD("r:" + (Tk++).toString(36))), Error(TD(355))
-                     })),
-                     aD = Qv(ED)[1];
-                   return 0 === (2 & Cv.mode) && (Cv.flags |= 516, rv(5, (function() {
-                     aD("r:" + (Tk++).toString(36))
-                   }), void 0, null)), ED
- ... (2 more removed lines; see GitHub link above)
+               adreno6_webgl2: {
+                 label: "WebGL2",
+                 description: "WebGL2 is the default on these phones."
+               }
+             },
+             bucketWeights: {
+               adreno6_webgpu: 50,
+               adreno6_webgl2: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           gpu_class_webgl_v4_gen11_low: {
+             name: "WebGPU on Jasper Lake and Elkhart Lake Windows PCs",
+             summary: "On Windows PCs with Intel Jasper Lake, Elkhart Lake or Lakefield graphics, whether the game defaults to WebGPU or WebGL2.",
+ ... (4 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/main.js` (Changed code · before: `L6472` → after: `L16437-L16440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16437-L16440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16437-L16440) · [Before (L6472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6472)

```diff
-               unstable_isNewReconciler: !1
+               gen11_low_webgl2: {
+                 label: "WebGL2",
+                 description: "WebGL2 stays the default on these PCs."
+               }
```

#### 279. `bundles/bloxd.io/main.js` (Changed code · before: `L6474-L6485` → after: `L16442-L16456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16442-L16456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16442-L16456) · [Before (L6474-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6474-L6485)

```diff
-             gv = {
-               readContext: bT,
-               useCallback: fv,
-               useContext: bT,
-               useEffect: ov,
-               useImperativeHandle: iv,
-               useLayoutEffect: Lv,
-               useMemo: lv,
-               useReducer: Nv,
-               useRef: Bv,
-               useState: function() {
-                 return Nv(Pv)
+             bucketWeights: {
+               gen11_low_webgpu: 100,
+               gen11_low_webgl2: 0
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           gpu_class_webgl_v5_n100: {
+             name: "WebGPU on Intel N100 Windows PCs",
+             summary: "Rolled back 12-13. On Windows PCs with Intel N100-class graphics (Alder Lake-N, Twin Lake), WebGPU or WebGL2 by default.",
+             arms: {
+               n100_webgpu: {
+                 label: "WebGPU",
+                 description: "WebGPU is the default on these PCs."
```

#### 280. `bundles/bloxd.io/main.js` (Changed code · before: `L6487-L6500` → after: `L16458-L16477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16458-L16477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16458-L16477) · [Before (L6487-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6487-L6500)

```diff
-               useDebugValue: zv,
-               useDeferredValue: function(DD) {
-                 var ED = Nv(Pv),
-                   aD = ED[0],
-                   cD = ED[1];
-                 return ov((function() {
-                   var ED = yv.transition;
-                   yv.transition = 1;
-                   try {
-                     cD(DD)
-                   } finally {
-                     yv.transition = ED
-                   }
-                 }), [DD]), aD
+               n100_webgl2: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 stays the default on these PCs."
+               }
+             },
+             bucketWeights: {
+               n100_webgpu: 0,
+               n100_webgl2: 100
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           gpu_class_webgl_v6_cros_intel: {
+             name: "WebGPU on Intel Chromebooks",
+             summary: "On Chromebooks with Intel graphics, whether the game defaults to WebGPU or WebGL2.",
+ ... (4 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/main.js` (Changed code · before: `L6502-L6504` → after: `L16479-L16498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16479-L16498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16479-L16498) · [Before (L6502-L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6502-L6504)

```diff
-               useTransition: function() {
-                 var DD = Nv(Pv)[0];
-                 return [Bv().current, DD]
+               cros_intel_webgl2: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 stays the default on these Chromebooks."
+               }
+             },
+             bucketWeights: {
+               cros_intel_webgpu: 50,
+               cros_intel_webgl2: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           vega_igpu_webgpu_v1: {
+             name: "WebGPU on AMD Ryzen integrated graphics",
+             summary: "On Windows PCs with AMD Ryzen 4000 or 5000 built-in graphics, whether the game uses WebGPU with one of two hang fixes, or WebGL2.",
+ ... (4 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/main.js` (Changed code · before: `L6506-L6508` → after: `L16500-L16502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16500-L16502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16500-L16502) · [Before (L6506-L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6506-L6508)

```diff
-               useMutableSource: Hv,
-               useOpaqueIdentifier: function() {
-                 return Nv(Pv)[0]
+               vega_webgpu_no_indirect: {
+                 label: "WebGPU, no indirect draws",
+                 description: "WebGPU is the default, drawing nothing indirectly."
```

#### 283. `bundles/bloxd.io/main.js` (Changed code · before: `L6510` → after: `L16504-L16507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16504-L16507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16504-L16507) · [Before (L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6510)

```diff
-               unstable_isNewReconciler: !1
+               vega_webgl2: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 stays the default on these PCs."
+               }
```

#### 284. `bundles/bloxd.io/main.js` (Changed code · before: `L6512-L6523` → after: `L16509-L16524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16509-L16524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16509-L16524) · [Before (L6512-L6523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6512-L6523)

```diff
-             Zv = {
-               readContext: bT,
-               useCallback: fv,
-               useContext: bT,
-               useEffect: ov,
-               useImperativeHandle: iv,
-               useLayoutEffect: Lv,
-               useMemo: lv,
-               useReducer: Gv,
-               useRef: Bv,
-               useState: function() {
-                 return Gv(Pv)
+             bucketWeights: {
+               vega_webgpu_pacing: 25,
+               vega_webgpu_no_indirect: 25,
+               vega_webgl2: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             primaryMetric: "visit_play_minutes"
+           },
+           vega_msaa_v1: {
+             name: "Antialiasing on AMD Ryzen integrated graphics",
+             summary: "On Windows PCs with AMD Ryzen 4000 or 5000 built-in graphics, whether WebGPU without antialiasing hangs less.",
+             arms: {
+               msaa_off: {
+                 label: "No antialiasing",
+                 description: "WebGPU draws without antialiasing where the player hasn't chosen it, so edges look rougher."
```

#### 285. `bundles/bloxd.io/main.js` (Changed code · before: `L6525-L6538` → after: `L16526-L16546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16526-L16546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16526-L16546) · [Before (L6525-L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6525-L6538)

```diff
-               useDebugValue: zv,
-               useDeferredValue: function(DD) {
-                 var ED = Gv(Pv),
-                   aD = ED[0],
-                   cD = ED[1];
-                 return ov((function() {
-                   var ED = yv.transition;
-                   yv.transition = 1;
-                   try {
-                     cD(DD)
-                   } finally {
-                     yv.transition = ED
-                   }
-                 }), [DD]), aD
+               control: {
+                 label: "As before (current)",
+                 description: "Antialiasing stays on by default."
+               }
+             },
+             bucketWeights: {
+               msaa_off: 0,
+               control: 100
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             extraLabelValues: [vU],
+             primaryMetric: "visit_play_minutes"
+           },
+           old_intel_webgpu_v1: {
+             name: "WebGPU on older Intel HD graphics drivers",
+ ... (5 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/main.js` (Changed code · before: `L6540-L6542` → after: `L16548-L16568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16548-L16568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16548-L16568) · [Before (L6540-L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6540-L6542)

```diff
-               useTransition: function() {
-                 var DD = Gv(Pv)[0];
-                 return [Bv().current, DD]
+               control: {
+                 label: "WebGL2 (current)",
+                 description: "WebGL2 stays the default on these PCs."
+               }
+             },
+             bucketWeights: {
+               old_intel_webgpu: 10,
+               control: 90
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             extraLabelValues: [sU],
+             primaryMetric: "visit_play_minutes"
+           },
+           win_old_chromium_webgl_v1: {
+             name: "WebGL2 on older Chrome and Edge on Windows",
+ ... (5 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/main.js` (Changed code · before: `L6544-L6546` → after: `L16570-L16590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16570-L16590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16570-L16590) · [Before (L6544-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6544-L6546)

```diff
-               useMutableSource: Hv,
-               useOpaqueIdentifier: function() {
-                 return Gv(Pv)[0]
+               control: {
+                 label: "WebGPU (old default)",
+                 description: "WebGPU stays the default in these browsers, kept to see a fix."
+               }
+             },
+             bucketWeights: {
+               old_chromium_webgl2: 95,
+               control: 5
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv", "Hv"],
+             extraLabelValues: [hU],
+             primaryMetric: "visit_play_minutes"
+           },
+           loss_light_start_v1: {
+             name: "Lighter start after GPU losses",
+ ... (5 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/main.js` (Changed code · before: `L6548` → after: `L16592-L16595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16592-L16595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16592-L16595) · [Before (L6548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6548)

```diff
-               unstable_isNewReconciler: !1
+               control: {
+                 label: "As before (current)",
+                 description: "Loads draw as they do today, crashes or not."
+               }
```

#### 289. `bundles/bloxd.io/main.js` (Changed code · before: `L6550-L6593` → after: `L16597-L16624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16597-L16624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16597-L16624) · [Before (L6550-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6550-L6593)

```diff
-             Ov = wD.ReactCurrentOwner,
-             dv = !1;
- 
-           function Dn(DD, ED, aD, cD) {
-             ED.child = null === DD ? iT(ED, null, aD, cD) : xT(ED, DD.child, aD, cD)
-           }
- 
-           function En(DD, ED, aD, cD, mD) {
-             aD = aD.render;
-             var kD = ED.ref;
-             return eT(ED, mD), cD = wv(DD, ED, aD, cD, kD, mD), null === DD || dv ? (ED.flags |= 1, Dn(DD, ED, cD, mD), ED.child) : (ED.updateQueue = DD.updateQueue, ED.flags &= -517, DD.lanes &= ~mD, Mn(DD, ED, mD))
-           }
- 
-           function an(DD, ED, aD, cD, mD, kD) {
-             if (null === DD) {
-               var TD = aD.type;
- ... (28 more removed lines; see GitHub link above)
+             bucketWeights: {
+               light: 50,
+               control: 50
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["nv"],
+             extraLabelValues: [DU],
+             primaryMetric: "visit_play_minutes"
+           },
+           hotbar_scale_kbm_v1: {
+             name: "Mouse and keyboard hotbar size for new players",
+             summary: "How big the hotbar and the bars over it are by default for new mouse and keyboard players.",
+             arms: {
+               scale_85: {
+                 label: "Smaller",
+                 description: "The hotbar and its bars are 85% of today's size by default."
+ ... (12 more added lines; see GitHub link above)
```

#### 290. `bundles/bloxd.io/main.js` (Changed code · before: `L6595-L6738` → after: `L16626-L16648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16626-L16648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16626-L16648) · [Before (L6595-L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6595-L6738)

```diff
-             else null !== kD ? (cD = kD.baseLanes | aD, ED.memoizedState = null) : cD = aD, ps(ED, cD);
-             return Dn(DD, ED, mD, aD), ED.child
-           }
- 
-           function kn(DD, ED) {
-             var aD = ED.ref;
-             (null === DD && null !== aD || null !== DD && DD.ref !== aD) && (ED.flags |= 128)
-           }
- 
-           function Tn(DD, ED, aD, cD, mD) {
-             var kD = tk(aD) ? Nk : Ak.current;
-             return kD = Gk(ED, kD), eT(ED, mD), aD = wv(DD, ED, aD, cD, kD, mD), null === DD || dv ? (ED.flags |= 1, Dn(DD, ED, aD, mD), ED.child) : (ED.updateQueue = DD.updateQueue, ED.flags &= -517, DD.lanes &= ~mD, Mn(DD, ED, mD))
-           }
- 
-           function vn(DD, ED, aD, cD, mD) {
-             if (tk(aD)) {
- ... (128 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               scale_85: 0,
+               scale_115: 0,
+               scale_130: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Xv"],
+             extraLabelValues: [dU],
+             primaryMetric: "return_day_1"
+           },
+           ios_icon_worker_v1: {
+             name: "Block icon drawing and iOS crashes",
+             summary: "Stopped 12-18: on Safari and iOS, whether drawing block icons in a background worker made pages crash more; it didn't, so worker.",
+             arms: {
+ ... (7 more added lines; see GitHub link above)
```

#### 291. `bundles/bloxd.io/main.js` (Changed code · before: `L6740-L6772` → after: `L16650-L16668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16650-L16668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16650-L16668) · [Before (L6740-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6740-L6772)

```diff
-               cD &= 1
-             }
-             if (wk(OT, cD), 0 === (2 & ED.mode)) ED.memoizedState = null;
-             else switch (mD) {
-               case "forwards":
-                 for (aD = ED.child, mD = null; null !== aD;) null !== (DD = aD.alternate) && null === dT(DD) && (mD = aD), aD = aD.sibling;
-                 null === (aD = mD) ? (mD = ED.child, ED.child = null) : (mD = aD.sibling, aD.sibling = null), Wn(ED, !1, mD, aD, kD, ED.lastEffect);
-                 break;
-               case "backwards":
-                 for (aD = null, mD = ED.child, ED.child = null; null !== mD;) {
-                   if (null !== (DD = mD.alternate) && null === dT(DD)) {
-                     ED.child = mD;
-                     break
-                   }
-                   DD = mD.sibling, mD.sibling = aD, aD = mD, mD = DD
-                 }
- ... (17 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               worker: 1,
+               page: 0
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["hv"]
+           },
+           first_world_setup_v1: {
+             name: "First My World setup (round 1)",
+             summary: "Stopped 11-16: whether a player's first My World starts with picking its gamemode and map; too many left before Play.",
+             arms: {
+               setup: {
+                 label: "Setup first",
+                 description: "Players pick their world's gamemode and map before it opens."
+               },
+ ... (3 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/main.js` (Changed code · before: `L6774-L7053` → after: `L16670-L16689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16670-L16689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16670-L16689) · [Before (L6774-L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L6774-L7053)

```diff
-               return ED.child
-             }
-             return null
-           }
- 
-           function An(DD, ED) {
-             if (!av) switch (DD.tailMode) {
-               case "hidden":
-                 ED = DD.tail;
-                 for (var aD = null; null !== ED;) null !== ED.alternate && (aD = ED), ED = ED.sibling;
-                 null === aD ? DD.tail = null : aD.sibling = null;
-                 break;
-               case "collapsed":
-                 aD = DD.tail;
-                 for (var cD = null; null !== aD;) null !== aD.alternate && (cD = aD), aD = aD.sibling;
-                 null === cD ? ED || null === DD.tail ? DD.tail = null : DD.tail.sibling = null : cD.sibling = null
- ... (264 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               setup: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["vv", "site_used"],
+             primaryMetric: "return_day_1"
+           },
+           first_world_setup_v2: {
+             name: "First My World setup (round 2)",
+             summary: "Stopped: whether a player's first My World starts with picking its gamemode, map and basic rules.",
+             arms: {
+               setup: {
+                 label: "Setup first",
+                 description: "Players pick gamemode, map, day and night, fall damage and guns before the world opens."
+ ... (4 more added lines; see GitHub link above)
```

#### 293. `bundles/bloxd.io/main.js` (Changed code · before: `L7055-L7058` → after: `L16691-L16710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16691-L16710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16691-L16710) · [Before (L7055-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7055-L7058)

```diff
-               if (aD === ED) break;
-               for (; null === aD.sibling;) {
-                 if (null === aD.return || aD.return === ED) return;
-                 aD = aD.return
+             },
+             bucketWeights: {
+               setup: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["vv", "site_used"],
+             primaryMetric: "return_days_1_to_7"
+           },
+           loading_bar_v1: {
+             name: "Loading screen progress",
+             summary: "Ended 12-07: how the loading screen shows progress; every player's screen now shows the bar.",
+             arms: {
+               ring: {
+                 label: "Logo ring",
+                 description: "A ring around the logo fills as the game loads."
+ ... (4 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/main.js` (Changed code · before: `L7060-L7085` → after: `L16712-L16731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16712-L16731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16712-L16731) · [Before (L7060-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7060-L7085)

```diff
-               aD.sibling.return = aD.return, aD = aD.sibling
-             }
-           }, un = function() {}, yn = function(DD, ED, aD, cD) {
-             var kD = DD.memoizedProps;
-             if (kD !== cD) {
-               DD = ED.stateNode, YT(fT.current);
-               var TD, vD = null;
-               switch (aD) {
-                 case "input":
-                   kD = EE(DD, kD), cD = EE(DD, cD), vD = [];
-                   break;
-                 case "option":
-                   kD = vE(DD, kD), cD = vE(DD, cD), vD = [];
-                   break;
-                 case "select":
-                   kD = mD({}, kD, {
- ... (10 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               ring: 0,
+               bar: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["site_used"],
+             primaryMetric: "visit_play_minutes"
+           },
+           intel_gen78_wasm_v1: {
+             name: "New client on old Intel GPUs",
+             summary: "On Intel gen 7-8 graphics (about 2012 to 2015): new wasm client vs old JS client; all now get the new one.",
+             arms: {
+               wasm_webgl: {
+                 label: "New client",
+                 description: "The game runs on the new wasm client with WebGL2."
+ ... (4 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/main.js` (Changed code · before: `L7087-L7128` → after: `L16733-L16859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16733-L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16733-L16859) · [Before (L7087-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7087-L7128)

```diff
-               for (uD in GE(aD, cD), aD = null, kD)
-                 if (!cD.hasOwnProperty(uD) && kD.hasOwnProperty(uD) && null != kD[uD])
-                   if ("style" === uD) {
-                     var sD = kD[uD];
-                     for (TD in sD) sD.hasOwnProperty(TD) && (aD || (aD = {}), aD[TD] = "")
-                   } else "dangerouslySetInnerHTML" !== uD && "children" !== uD && "suppressContentEditableWarning" !== uD && "suppressHydrationWarning" !== uD && "autoFocus" !== uD && (nD.hasOwnProperty(uD) ? vD || (vD = []) : (vD = vD || []).push(uD, null));
-               for (uD in cD) {
-                 var ID = cD[uD];
-                 if (sD = null != kD ? kD[uD] : void 0, cD.hasOwnProperty(uD) && ID !== sD && (null != ID || null != sD))
-                   if ("style" === uD)
-                     if (sD) {
-                       for (TD in sD) !sD.hasOwnProperty(TD) || ID && ID.hasOwnProperty(TD) || (aD || (aD = {}), aD[TD] = "");
-                       for (TD in ID) ID.hasOwnProperty(TD) && sD[TD] !== ID[TD] && (aD || (aD = {}), aD[TD] = ID[TD])
-                     } else aD || (vD || (vD = []), vD.push(uD, aD)), aD = ID;
-                 else "dangerouslySetInnerHTML" === uD ? (ID = ID ? ID.__html : void 0, sD = sD ? sD.__html : void 0, null != ID && sD !== ID && (vD = vD || []).push(uD, ID)) : "children" === uD ? "string" !== typeof ID && "number" !== typeof ID || (vD = vD || []).push(uD, "" + ID … [truncated]
-               }
- ... (26 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               wasm_webgl: 100,
+               js_client: 0
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [jU],
+             primaryMetric: "visit_play_minutes"
+           },
+           daily_drop_ingame_v1: {
+             name: "Daily chest ready, in the game",
+             summary: "Players are told in the game when their Lucky Skin Block is ready.",
+             arms: {
+               toast: {
+                 label: "Card in the game",
+                 description: "A card at 3 minutes of play, once per chest, opening the Store over the game."
+ ... (111 more added lines; see GitHub link above)
```

#### 296. `bundles/bloxd.io/main.js` (Changed code · before: `L7131-L7243` → after: `L16862-L16873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16862-L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16862-L16873) · [Before (L7131-L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7131-L7243)

```diff
-             var kD = DD.stateNode;
-             return null !== kD && "function" === typeof kD.componentDidCatch && (aD.callback = function() {
-               "function" !== typeof cD && (null === ws ? ws = new Set([this]) : ws.add(this), tn(0, ED));
-               var DD = ED.stack;
-               this.componentDidCatch(ED.value, {
-                 componentStack: null !== DD ? DD : ""
-               })
-             }), aD
-           }
-           var rn = "function" === typeof WeakSet ? WeakSet : Set;
- 
-           function qn(DD) {
-             var ED = DD.ref;
-             if (null !== ED)
-               if ("function" === typeof ED) try {
-                 ED(null)
- ... (97 more removed lines; see GitHub link above)
+           },
+           new_player_games_v1: {
+             name: "Great First Games row for new players",
+             summary: "New players on bloxd.io and the apps: does a first-week row of the player-made games new players return to bring more back?",
+             arms: {
+               row: {
+                 label: "Great First Games row",
+                 description: "A row below Top Games of player-made games new players come back from most."
+               },
+               control: {
+                 label: "No row (current)",
+                 description: "The homepage stays as it is."
```

#### 297. `bundles/bloxd.io/main.js` (Changed code · before: `L7245-L7248` → after: `L16875-L16904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16875-L16904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16875-L16904) · [Before (L7245-L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7245-L7248)

```diff
-               if (aD === DD) break;
-               for (; null === aD.sibling;) {
-                 if (null === aD.return || aD.return === DD) return;
-                 aD = aD.return
+             },
+             bucketWeights: {
+               row: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["site_used", "Xv"],
+             ccuFromExposure: !0,
+             primaryMetric: "return_days_1_to_7"
+           },
+           smp2_first_goal_v1: {
+             name: "SMP first goal",
+             summary: "For players new to the Bloxd SMP: today's one-step tutorial, a five-step Starter Path card, or the portal first.",
+             bucketWeights: {
+               starter_path: 0,
+               portal_first: 0,
+ ... (14 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/main.js` (Changed code · before: `L7250-L7309` → after: `L16906-L16925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16906-L16925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16906-L16925) · [Before (L7250-L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7250-L7309)

```diff
-               aD.sibling.return = aD.return, aD = aD.sibling
-             }
-           }
- 
-           function Xn(DD, ED) {
-             if (Jk && "function" === typeof Jk.onCommitFiberUnmount) try {
-               Jk.onCommitFiberUnmount(Bk, ED)
-             } catch (kD) {}
-             switch (ED.tag) {
-               case 0:
-               case 11:
-               case 14:
-               case 15:
-               case 22:
-                 if (null !== (DD = ED.updateQueue) && null !== (DD = DD.lastEffect)) {
-                   var aD = DD = DD.next;
- ... (44 more removed lines; see GitHub link above)
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_day_1"
+           },
+           smp2_landing_v1: {
+             name: "SMP safe first landings",
+             summary: "For players new to the Bloxd SMP: where the portal drops them on their first three trips.",
+             bucketWeights: {
+               safe: 0,
+               control: 1
+             },
+             arms: {
+               safe: {
+                 label: "Safe landings",
+                 description: "The first three portal trips land in a forest at least 150 blocks from any protected base."
+ ... (4 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/main.js` (Changed code · before: `L7311-L7331` → after: `L16927-L16946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16927-L16946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16927-L16946) · [Before (L7311-L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7311-L7331)

```diff
-               throw Error(TD(160))
-             }
-             var aD = ED;
-             switch (ED = aD.stateNode, aD.tag) {
-               case 5:
-                 var cD = !1;
-                 break;
-               case 3:
-               case 4:
-                 ED = ED.containerInfo, cD = !0;
-                 break;
-               default:
-                 throw Error(TD(161))
-             }
-             16 & aD.flags && (WE(ED, ""), aD.flags &= -17);DD: ED: for (aD = DD;;) {
-               for (; null === aD.sibling;) {
- ... (5 more removed lines; see GitHub link above)
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_day_1"
+           },
+           smp2_starter_kit_v1: {
+             name: "SMP starter kit",
+             summary: "For players new to the Bloxd SMP: tools and food on their first portal landing.",
+             bucketWeights: {
+               kit: 0,
+               control: 1
+             },
+             arms: {
+               kit: {
+                 label: "Starter kit",
+                 description: "A wood pickaxe, a wood axe and 3 bread on the first landing."
+ ... (4 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/main.js` (Changed code · before: `L7333-L7336` → after: `L16948-L16967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16948-L16967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16948-L16967) · [Before (L7333-L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7333-L7336)

```diff
-               for (aD.sibling.return = aD.return, aD = aD.sibling; 5 !== aD.tag && 6 !== aD.tag && 18 !== aD.tag;) {
-                 if (2 & aD.flags) continue ED;
-                 if (null === aD.child || 4 === aD.tag) continue ED;
-                 aD.child.return = aD, aD = aD.child
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_day_1"
+           },
+           smp2_return_gift_v1: {
+             name: "SMP come-back gift",
+             summary: "For players new to the Bloxd SMP: an Iron Pickaxe promised for coming back the next day.",
+             bucketWeights: {
+               tomorrow_gift: 0,
+               control: 1
+             },
+             arms: {
+               tomorrow_gift: {
+                 label: "Come-back gift",
+                 description: "A minute in, a card promises an Iron Pickaxe; a visit at least 12 hours later gives it."
+ ... (4 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/main.js` (Changed code · before: `L7338-L7340` → after: `L16969-L16984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16969-L16984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16969-L16984) · [Before (L7338-L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7338-L7340)

```diff
-               if (!(2 & aD.flags)) {
-                 aD = aD.stateNode;
-                 break DD
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             primaryMetric: "return_days_1_to_7"
+           },
+           ios_model_workers_v1: {
+             name: "One model worker on the iPad app",
+             summary: "Stopped 12-16: whether one 3D model worker, not two, cuts crashes on A-chip iPads in the iOS app; it read more, so two.",
+             arms: {
+               one: {
+                 label: "One model worker",
+                 description: "3D models build on one background worker, to save memory."
+               },
+               control: {
+                 label: "Two model workers (current)",
+                 description: "3D models build on two background workers, as before."
```

#### 302. `bundles/bloxd.io/main.js` (Changed code · before: `L7342-L7379` → after: `L16986-L17006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R16986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L16986-L17006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L16986-L17006) · [Before (L7342-L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7342-L7379)

```diff
-             }
-             cD ? fn(DD, aD, ED) : hn(DD, aD, ED)
-           }
- 
-           function fn(DD, ED, aD) {
-             var cD = DD.tag,
-               mD = 5 === cD || 6 === cD;
-             if (mD) DD = mD ? DD.stateNode : DD.stateNode.instance, ED ? 8 === aD.nodeType ? aD.parentNode.insertBefore(DD, ED) : aD.insertBefore(DD, ED) : (8 === aD.nodeType ? (ED = aD.parentNode).insertBefore(DD, aD) : (ED = aD).appendChild(DD), null !== (aD = aD._reactRootCont … [truncated]
-             else if (4 !== cD && null !== (DD = DD.child))
-               for (fn(DD, ED, aD), DD = DD.sibling; null !== DD;) fn(DD, ED, aD), DD = DD.sibling
-           }
- 
-           function hn(DD, ED, aD) {
-             var cD = DD.tag,
-               mD = 5 === cD || 6 === cD;
-             if (mD) DD = mD ? DD.stateNode : DD.stateNode.instance, ED ? aD.insertBefore(DD, ED) : aD.appendChild(DD);
- ... (22 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               one: 0,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Lv"],
+             extraLabelValues: [rU],
+             primaryMetric: "visit_play_minutes"
+           },
+           ios_oldramp_v1: {
+             name: "First-play ramp on old small iOS",
+             summary: "Stopped 12-12: whether a first-play ramp on 2-3 GB iOS 16 and older devices cuts crashes; it didn't, so no ramp.",
+             arms: {
+               ramp: {
+                 label: "First-play ramp",
+ ... (5 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/main.js` (Changed code · before: `L7381-L7391` → after: `L17008-L17028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17008-L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17008-L17028) · [Before (L7381-L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7381-L7391)

```diff
-               if (5 === mD.tag || 6 === mD.tag) {
-                 DD: for (var vD = DD, nD = mD, sD = nD;;)
-                   if (Xn(vD, sD), null !== sD.child && 4 !== sD.tag) sD.child.return = sD, sD = sD.child;
-                   else {
-                     if (sD === nD) break DD;
-                     for (; null === sD.sibling;) {
-                       if (null === sD.return || sD.return === nD) break DD;
-                       sD = sD.return
-                     }
-                     sD.sibling.return = sD.return, sD = sD.sibling
-                   }cD ? (vD = aD, nD = mD.stateNode, 8 === vD.nodeType ? vD.parentNode.removeChild(nD) : vD.removeChild(nD)) : aD.removeChild(mD.stateNode)
+             },
+             bucketWeights: {
+               ramp: 0,
+               control: 100
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Lv"],
+             extraLabelValues: [TU],
+             primaryMetric: "visit_play_minutes"
+           },
+           gifting_system_v1: {
+             name: "Gifting system",
+             summary: "Gift senders: wraps, messages and gift openings, against today's gifts (accounts, split by the server).",
+             arms: {
+               gifting: {
+                 label: "Wraps and messages",
+ ... (5 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/main.js` (Changed code · before: `L7393-L7400` → after: `L17030-L17050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17030-L17050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17030-L17050) · [Before (L7393-L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7393-L7400)

```diff
-               else if (4 === mD.tag) {
-                 if (null !== mD.child) {
-                   aD = mD.stateNode.containerInfo, cD = !0, mD.child.return = mD, mD = mD.child;
-                   continue
-                 }
-               } else if (Xn(DD, mD), null !== mD.child) {
-                 mD.child.return = mD, mD = mD.child;
-                 continue
+             },
+             bucketWeights: {
+               gifting: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [GU],
+             ccuFromExposure: !0,
+             primaryMetric: "visit_play_minutes"
+           },
+           nps_ask_v1: {
+             name: "Monthly recommend question",
+             summary: "Whether asking players once a month how likely they are to recommend Bloxd costs any play (accounts, split by the server).",
+             arms: {
+               ask: {
+                 label: "Asked",
+ ... (5 more added lines; see GitHub link above)
```

#### 305. `bundles/bloxd.io/main.js` (Changed code · before: `L7402-L7405` → after: `L17052-L17071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17052-L17071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17052-L17071) · [Before (L7402-L7405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7402-L7405)

```diff
-               if (mD === ED) break;
-               for (; null === mD.sibling;) {
-                 if (null === mD.return || mD.return === ED) return;
-                 4 === (mD = mD.return).tag && (kD = !1)
+             },
+             bucketWeights: {
+               ask: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !0,
+             extraLabelValues: [SU],
+             primaryMetric: "visit_play_minutes"
+           },
+           post_match_screen_v1: {
+             name: "Match results screen",
+             summary: "After a session-mode match, whether players see a results screen or today's text line.",
+             arms: {
+               results: {
+                 label: "Results screen",
+                 description: "Victory or Defeat, the winners, every player's stats with Advanced stats, MVP and SVPs, and Play Again."
+ ... (4 more added lines; see GitHub link above)
```

#### 306. `bundles/bloxd.io/main.js` (Changed code · before: `L7407-L7550` → after: `L17073-L17100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17073-L17100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17073-L17100) · [Before (L7407-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7407-L7550)

```diff
-               mD.sibling.return = mD.return, mD = mD.sibling
-             }
-           }
- 
-           function Un(DD, ED) {
-             switch (ED.tag) {
-               case 0:
-               case 11:
-               case 14:
-               case 15:
-               case 22:
-                 var aD = ED.updateQueue;
-                 if (null !== (aD = null !== aD ? aD.lastEffect : null)) {
-                   var cD = aD = aD.next;
-                   do {
-                     3 === (3 & cD.tag) && (DD = cD.destroy, cD.destroy = void 0, void 0 !== DD && DD()), cD = cD.next
- ... (128 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               results: 1,
+               control: 1
+             },
+             recordCcuAnalytics: !1,
+             ccuFromExposure: !0,
+             primaryMetric: "visit_play_minutes"
+           },
+           cg_first_screen_v1: {
+             name: "CrazyGames first screen",
+             summary: "What a new CrazyGames player's first home page shows.",
+             arms: {
+               control: {
+                 label: "Current page",
+                 description: "Today's home page."
+ ... (12 more added lines; see GitHub link above)
```

#### 307. `bundles/bloxd.io/main.js` (Changed code · before: `L7552-L7588` → after: `L17102-L17124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17102-L17124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17102-L17124) · [Before (L7552-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7552-L7588)

```diff
-             }(DD), rs), DD
-           }
- 
-           function Ls(DD, ED, aD) {
-             if (50 < Ks) throw Ks = 0, Hs = null, Error(TD(185));
-             if (null === (DD = xs(DD, ED))) return null;
-             pa(DD, ED, aD), DD === Es && (Is |= ED, 4 === Ts && ls(DD, cs));
-             var cD = cT();
-             1 === ED ? 0 !== (8 & Ds) && 0 === (48 & Ds) ? hs(DD) : (zs(DD, aD), 0 === Ds && (Fs(), vT())) : (0 === (4 & Ds) || 98 !== cD && 99 !== cD || (null === ts ? ts = new Set([DD]) : ts.add(DD)), zs(DD, aD)), ys = DD
-           }
- 
-           function xs(DD, ED) {
-             DD.lanes |= ED;
-             var aD = DD.alternate;
-             for (null !== aD && (aD.lanes |= ED), aD = DD, DD = DD.return; null !== DD;) DD.childLanes |= ED, null !== (aD = DD.alternate) && (aD.childLanes |= ED), aD = DD, DD = DD.return;
-             return 3 === aD.tag ? aD.stateNode : null
- ... (21 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               control: 1,
+               hero_bedwars: 0,
+               hero_factory: 0,
+               eight_tiles: 0
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["Xv"],
+             ccuFromExposure: !0,
+             primaryMetric: "return_days_1_to_7"
+           },
+           classic_home_v1: {
+             name: "Old home page for new players",
+             summary: "Whether new players do better on the home page from before September's redesign.",
+             arms: {
+ ... (7 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/main.js` (Changed code · before: `L7590-L7672` → after: `L17126-L17162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R17126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L17126-L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/main.js#L17126-L17162) · [Before (L7590-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/main.js#L7590-L7672)

```diff
-               15 === ED ? (aD = hs.bind(null, DD), null === Ok ? (Ok = [aD], dk = Xk(lk, nT)) : Ok.push(aD), aD = gk) : 14 === ED ? aD = TT(99, hs.bind(null, DD)) : (aD = function(DD) {
-                 switch (DD) {
-                   case 15:
-                   case 14:
-                     return 99;
-                   case 13:
-                   case 12:
-                   case 11:
-                   case 10:
-                     return 98;
-                   case 9:
-                   case 8:
-                   case 7:
-                   case 6:
-                   case 4:
-                   case 5:
- ... (67 more removed lines; see GitHub link above)
+             },
+             bucketWeights: {
+               control: 1,
+               classic: 0
+             },
+             recordCcuAnalytics: !0,
+             ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+             ccuFromExposure: !0,
+             primaryMetric: "return_days_1_to_7"
+           },
+           interest_picker_v1: {
+             name: "Ask new players what they like to play",
+             summary: "New players on bloxd.io and the apps: does asking what they like to play, and showing those games first, bring more back?",
+             arms: {
+               strip_reorder: {
+                 label: "Strip, picks first",
+ ... (21 more added lines; see GitHub link above)
```
